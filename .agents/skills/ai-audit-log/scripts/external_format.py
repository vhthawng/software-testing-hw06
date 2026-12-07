"""Append scoped chat evidence beside an artifact-based audit report."""
import base64
import errno
from collections import Counter
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import time

from legacy_format import atomic, read_rows


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode('utf-8')


def inside(root, relative):
    p = (root / relative).resolve()
    if not p.is_relative_to(root.resolve()):
        raise ValueError('Audit path leaves project')
    return p


@contextmanager
def locked(path):
    with path.open('a+b') as file:
        file.seek(0, os.SEEK_END)
        if not file.tell():
            file.write(b'0')
            file.flush()
        file.seek(0)
        deadline = time.monotonic() + 5
        while True:
            try:
                if os.name == 'nt':
                    import msvcrt
                    msvcrt.locking(file.fileno(), msvcrt.LK_NBLCK, 1)
                else:
                    import fcntl
                    fcntl.flock(file.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except OSError as error:
                if error.errno not in (errno.EACCES, errno.EAGAIN, errno.EDEADLK) or time.monotonic() >= deadline:
                    raise
                time.sleep(.05)
                file.seek(0)
        yield


def extract(rows, cfg):
    session = next((r['payload'] for r in rows if r.get('type') == 'session_meta'), {})
    if session.get('id') != cfg['thread_id']:
        raise ValueError('Source thread does not match manifest')
    selection = cfg['selection']
    turn = None
    messages, images = [], {}
    for ordinal, row in enumerate(rows, 1):
        p = row.get('payload', {})
        if row.get('type') == 'event_msg' and p.get('type') == 'task_started':
            turn = p.get('turn_id')
        if ordinal < selection['start_source_ordinal'] or turn in selection.get('excluded_turn_ids', []):
            continue
        if row.get('type') != 'response_item' or p.get('type') != 'message':
            continue
        role, phase = p.get('role'), p.get('phase')
        if role not in ('user', 'assistant') or (role == 'assistant' and phase not in ('commentary', 'final_answer', 'final')):
            continue
        blocks = p.get('content', [])
        first = next((b.get('text', '') for b in blocks if b.get('type') in ('input_text', 'output_text')), '')
        if role == 'user' and first.startswith(('<environment_context>', '# AGENTS.md instructions')):
            continue
        if turn is None:
            raise ValueError('Selected message has no source turn ID')
        stamp = row['timestamp']
        local = datetime.fromisoformat(stamp.replace('Z', '+00:00')).astimezone(timezone(timedelta(minutes=cfg.get('timezone_offset_minutes', 420)))).isoformat()
        message = dict(message_id=f'M{ordinal:06d}', source_ordinal=ordinal, turn_id=turn,
                       timestamp_utc=stamp, timestamp_local=local, role=role, phase=phase,
                       kind='attached_skill_context' if role == 'user' and first.startswith('<skill>') else 'chat', content=[])
        for block in blocks:
            kind = block.get('type')
            if kind in ('input_text', 'output_text'):
                text = block['text']
                message['content'].append(dict(type=kind, text=text, sha256_utf8=digest(text.encode('utf-8'))))
            elif kind == 'input_image':
                value = block.get('image_url')
                match = re.fullmatch(r'data:image/(png|jpeg|webp|gif);base64,(.*)', value or '', re.S)
                if not match:
                    raise ValueError('Unsupported image URL; no remote download attempted')
                raw = base64.b64decode(match[2], validate=True)
                suffix = 'jpg' if match[1] == 'jpeg' else match[1]
                relative = cfg['paths']['attachments'].rstrip('/') + '/image-' + digest(raw) + '.' + suffix
                images[relative] = raw
                message['content'].append(dict(type=kind, path=relative, sha256=digest(raw), detail=block.get('detail')))
            else:
                raise ValueError(f'Unsupported chat content: {kind}')
        messages.append(message)
    return messages, images


def render(messages, cfg, root):
    text = '# Nhật ký AI liên tục — nguyên văn theo phạm vi đã chọn\n\n'
    text += 'Nhật ký trích chọn; phạm vi và các lượt loại trừ được giữ trong sync-manifest.json. Các phụ lục lịch sử và bảng artifact được giữ riêng. Message/turn không tự trở thành artifact đã audit.\n\n'
    for m in messages:
        ids = cfg.get('turn_artifacts', {}).get(m['turn_id'], [])
        text += f'<a id="{m["message_id"].lower()}"></a>\n\n## {m["message_id"]} — {m["role"]} — {m["phase"] or m["kind"]}\n\n'
        text += f'Thời gian: {m["timestamp_local"]}; turn: `{m["turn_id"]}`; artifacts: {", ".join(ids) or "chưa ánh xạ"}.\n\n'
        for block in m['content']:
            if 'text' in block:
                value = block['text']
                fence = '`' * max(4, max(map(len, re.findall(r'`+', value)), default=0) + 1)
                text += fence + 'text\n' + value + '\n' + fence + '\n\n'
            else:
                path = os.path.relpath(inside(root, block['path']), inside(root, cfg['paths']['appendix']).parent).replace(os.sep, '/')
                text += f'![Ảnh nguyên gốc]({path})\n\nSHA-256: `{block["sha256"]}`\n\n'
    return text.encode('utf-8')


def artifacts(text):
    result = {}
    for line in text.splitlines():
        if not line.startswith('|'):
            continue
        cells = [c.strip() for c in re.split(r'(?<!\\)\|', line)[1:-1]]
        if len(cells) == 5:
            match = re.match(r'^(A\d+)\s*[—–-]', cells[1])
            verdict = cells[2]
        elif len(cells) == 6:
            match = re.fullmatch(r'(A\d+)', cells[0])
            verdict = cells[3]
        else:
            continue
        if match:
            key = match[1]
            if key in result:
                raise ValueError('Duplicate artifact ID in audit table')
            result[key] = verdict.strip('*_ `')
    if not result:
        raise ValueError('No supported artifact table found')
    return result


def replace_region(text, name, body):
    begin, end = f'<!-- BEGIN {name} -->', f'<!-- END {name} -->'
    if text.count(begin) != 1 or text.count(end) != 1:
        raise ValueError(f'Missing or duplicate managed markers: {name}')
    left, rest = text.split(begin)
    _, right = rest.split(end)
    return left + begin + '\n' + body + '\n' + end + right


def update_report(text, messages, cfg):
    entries = artifacts(text)
    for ids in cfg.get('turn_artifacts', {}).values():
        if set(ids) - entries.keys():
            raise ValueError('Artifact mapping references absent audit rows')
    counts = Counter(entries.values())
    reviewed = sum(counts[v] for v in ('VALID', 'INVALID', 'INCOMPLETE'))
    pending = len(entries) - reviewed
    percentage = lambda n, d: (f'{100*n/d:.2f}%'.replace('.', ',') if d else 'N/A')
    summary = '| Chỉ số | Số lượng | Tỉ lệ |\n|---|---|---|\n'
    summary += f'| Artifact đưa vào audit | {len(entries)} | 100% danh sách |\n'
    summary += f'| Artifact đã được SV gắn verdict | {reviewed} | {percentage(reviewed, len(entries))} danh sách |\n'
    for label in ('VALID', 'INVALID', 'INCOMPLETE'):
        summary += f'| {label} | {counts[label]} | {percentage(counts[label], reviewed)} artifact đã review |\n'
    summary += f'| Artifact chờ verdict | {pending} | {percentage(pending, len(entries))} danh sách |'
    text = replace_region(text, 'AUDIT SUMMARY', summary)
    text = replace_region(text, 'AUDIT STATUS', f'**Trạng thái:** {reviewed}/{len(entries)} artifact có verdict; VALID: {counts["VALID"]}, INVALID: {counts["INVALID"]}, INCOMPLETE: {counts["INCOMPLETE"]}, chờ đánh giá: {pending}. Verdict là review artifact, không xác nhận đã thực thi workflow/API.')
    roles = Counter(m['role'] for m in messages)
    turns = set(m['turn_id'] for m in messages)
    unmapped = turns - cfg.get('turn_artifacts', {}).keys()
    appendix = cfg['paths']['appendix']
    report = cfg['paths']['report']
    relative = os.path.relpath(appendix, Path(report).parent or Path('.')).replace(os.sep, '/')
    text = replace_region(text, 'AUDIT LIVE LOG', f'[Nhật ký liên tục nguyên văn]({relative}): {len(messages)} message ({roles["user"]} từ người dùng, {roles["assistant"]} từ AI), {len(turns)} lượt; {len(unmapped)} lượt chưa ánh xạ artifact. Message count không phải artifact count.')
    return text.encode('utf-8'), dict(artifact_count=len(entries), reviewed=reviewed, pending=pending)


def recover(root, journal):
    if not journal.exists():
        return
    entries = json.loads(journal.read_bytes())['files']
    for item in entries:
        path = inside(root, item['path'])
        current = path.read_bytes() if path.exists() else None
        current_hash = digest(current) if current is not None else None
        if current_hash not in (item['before'], item['after']):
            raise ValueError('Concurrent edit conflicts with pending audit transaction; manual reconciliation required')
    for item in entries:
        path = inside(root, item['path'])
        if not path.exists() or digest(path.read_bytes()) != item['after']:
            path.parent.mkdir(parents=True, exist_ok=True)
            atomic(path, base64.b64decode(item['data'], validate=True))
    journal.unlink()


def commit(root, evidence, plans):
    # All preconditions checked before any target is replaced; manifest is last.
    (evidence / 'backups').mkdir(exist_ok=True)
    entries = []
    for path, before, after in plans:
        current = path.read_bytes() if path.exists() else None
        if current != before:
            raise ValueError('Audit edited concurrently; refusing overwrite')
        if before == after:
            continue
        if before is not None:
            backup = evidence / 'backups' / (path.name + '.' + digest(before) + '.bak')
            if not backup.exists():
                backup.write_bytes(before)
        entries.append(dict(path=path.relative_to(root).as_posix(), before=digest(before) if before is not None else None,
                            after=digest(after), data=base64.b64encode(after).decode('ascii')))
    if entries:
        journal = evidence / 'pending-transaction.json'
        atomic(journal, encoded(dict(files=entries)))
        recover(root, journal)


def sync(root, source, manifest_path):
    root, manifest_path = root.resolve(), manifest_path.resolve()
    evidence = manifest_path.parent
    with locked(evidence / '.sync.lock'):
        recover(root, evidence / 'pending-transaction.json')
        manifest_raw = manifest_path.read_bytes()
        cfg = json.loads(manifest_raw)
        if cfg.get('format') != 'external-evidence-v1':
            raise ValueError('Unsupported audit format')
        offset = cfg.get('timezone_offset_minutes', 420)
        if not isinstance(offset, int) or not -840 <= offset <= 840:
            raise ValueError('Invalid timezone offset')
        report_path = inside(root, cfg['paths']['report'])
        transcript = inside(root, cfg['paths']['transcript'])
        appendix = inside(root, cfg['paths']['appendix'])
        if len({report_path, transcript, appendix, manifest_path}) != 4:
            raise ValueError('Audit output paths must be distinct')
        old_raw = transcript.read_bytes() if transcript.exists() else None
        old = [json.loads(line) for line in (old_raw or b'').splitlines() if line.strip()]
        messages, images = extract(read_rows(source), cfg)
        if messages[:len(old)] != old:
            raise ValueError('Saved transcript is not an exact prefix of scoped source')
        original = report_path.read_bytes()
        report, stats = update_report(original.decode('utf-8'), messages, cfg)
        new_raw = b''.join((json.dumps(m, ensure_ascii=False) + '\n').encode('utf-8') for m in messages)
        rendered = render(messages, cfg, root)
        old_appendix = appendix.read_bytes() if appendix.exists() else None
        known_hash = cfg.get('state', {}).get('appendix_sha256')
        if known_hash and (old_appendix is None or digest(old_appendix) != known_hash):
            raise ValueError('Machine transcript appendix edited; refusing overwrite')
        image_plans = []
        for relative, raw in images.items():
            path = inside(root, relative)
            before = path.read_bytes() if path.exists() else None
            if before is not None and before != raw:
                raise ValueError('Original attachment changed')
            image_plans.append((path, before, raw))
        cfg['state'] = dict(stats, message_count=len(messages), image_count=len(images),
                            report_sha256=digest(report), transcript_sha256=digest(new_raw), appendix_sha256=digest(rendered),
                            last_message_utc=messages[-1]['timestamp_utc'] if messages else None)
        plans = image_plans + [(report_path, original, report), (transcript, old_raw, new_raw),
                              (appendix, old_appendix, rendered), (manifest_path, manifest_raw, encoded(cfg))]
        changed = any(before != after for _, before, after in plans)
        commit(root, evidence, plans)
        return dict(changed=changed, messages=len(messages), added=len(messages)-len(old), **stats)
