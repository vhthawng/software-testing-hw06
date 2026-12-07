# Artifact A10 — Điều chỉnh và áp dụng ai-audit-log

Snapshot sau cập nhật. legacy_format.py giữ nguyên script do SV cung cấp; wrapper/adapter/tests và hướng dẫn được AI tạo hoặc chỉnh sửa. AGENTS.md bổ sung quy tắc áp dụng audit. Phiên bản trước được giữ trong backups. A10 chờ SV review.

## .agents/skills/ai-audit-log/SKILL.md

````markdown
---
name: ai-audit-log
description: Ghi nguyên văn chat Codex vào nhật ký AI liên tục, đồng bộ bằng chứng theo phạm vi đã chọn và cập nhật thống kê audit mà giữ nguyên verdict, lý do và bản sửa của sinh viên.
---

# Ghi AI Audit liên tục

Áp dụng khi project đã cho phép lưu chat. Chỉ đọc chat được chọn; dùng source log làm căn cứ, không tạo trước câu trả lời final. Workflow hỗ trợ báo cáo artifact với phụ lục tách riêng và format inline cũ.

## Cấu hình

Đọc manifest trước khi sync. Format `external-evidence-v1` dùng `audit-evidence/sync-manifest.json` mặc định; có thể chọn manifest khác bằng `--manifest`. Các đường dẫn report, transcript JSONL, appendix và attachments do `paths` cấu hình, nằm trong project. Format inline cũ tiếp tục dùng `ai-audit/manifest.json` với đường dẫn cũ.

Đọc [format.md](references/format.md) khi khởi tạo hoặc chuyển format. Không tự đổi template hoặc ghi đè phụ lục lịch sử. Dùng `thread_id` thật từ session metadata, không suy đoán từ project. Nếu chưa có manifest/markers, chuẩn bị mapping từ báo cáo hiện có trước khi bật watcher.

Khi sửa script, chạy `python scripts/test_sync_audit.py`: kiểm tra sync lặp, giữ review, phạm vi loại trừ, ảnh, prefix/thread, phục hồi journal và watcher thu final trong môi trường tạm.

## Mỗi lượt

1. Đầu lượt, chạy `scripts/sync_audit.py --project <root> --start-watch` bằng Python thật. Script tìm source theo thread ID trong `$CODEX_HOME/sessions`, hoặc dùng `--source`. Kiểm tra watch-status.json cạnh manifest và PID còn sống **sau khi lệnh trả về**, trong cùng ngữ cảnh quyền đã chạy. Không coi PID trả về là bằng chứng watcher sống.
2. Làm yêu cầu chính. Watcher chạy ẩn cho turn hiện tại, tối đa 30 phút mặc định; không tạo lại mỗi tool call. Nếu quá 25 phút, kiểm tra timeout và khởi động lại khi cần. Chỉ đồng bộ các message/ảnh thực sự đã xuất hiện trong log.
3. Trước final, chạy `scripts/sync_audit.py --project <root>` lần cuối và giữ watcher sống để thu final sau khi gửi. Turn kết thúc, bị ngắt hoặc bị thay thế thì watcher sync cuối rồi thoát. Đọc watcher.log/watch-status.json khi lỗi; không khẳng định đã lưu final chưa có trong source.
4. Nếu Windows sandbox dừng child khi tool trả về, khởi động lại bằng cơ chế phê duyệt quyền thực thi mở rộng rồi xác minh PID. Nếu không chạy được, fallback sync đầu/cuối lượt và bù final ở lượt tiếp theo; báo giới hạn ngắn gọn. Không yêu cầu lại ủy quyền ghi log đã có.

## Bất biến

- Giữ nguyên nội dung, lỗi gõ, xuống dòng và phản hồi sai trong message. Chỉ xuất user/assistant commentary/final và skill context đính kèm dưới dạng dữ liệu trích dẫn; không xuất reasoning, system/developer, tool arguments/results hoặc environment scaffolding.
- `selection` xác định mốc bắt đầu và turn IDs bị loại. Không đưa lại lượt đã loại, không mở rộng phạm vi ngầm. JSONL đã lưu phải là prefix chính xác của nguồn **sau selection**; sai prefix/thread thì dừng.
- Message, turn và artifact có IDs riêng. `turn_artifacts` hỗ trợ một prompt tạo nhiều artifacts; không tự đổi Artifact ID hoặc gán mỗi prompt là một artifact. Message chưa mapping vẫn được lưu với nhãn chưa ánh xạ.
- Khi có artifact mới, agent thêm hàng chờ SV đánh giá theo format bảng hiện có và cập nhật mapping; watcher không tự chấm hoặc tạo artifact từ mọi cuộc trao đổi. Khi SV sửa verdict, thống kê được tính lại kể cả không có message mới. Hỗ trợ verdict có Markdown như `**VALID**`.
- Giữ nguyên verdict, lý do, bản SV sửa, thông tin cá nhân và chữ ký. Chỉ sửa vùng có managed markers; không tự xác nhận review hoặc ký. Không sửa template gốc.
- Sync lặp không nhân đôi; ảnh dùng content hash và liên kết đúng với vị trí appendix. Không tải remote images để thay bản gốc. Unsupported block phải báo, không bỏ âm thầm.
- Backup theo hash trước cập nhật. Ghi atomic, manifest sau cùng; journal cho phép phục hồi lần ghi dang dở. Khi thấy chỉnh sửa đồng thời hoặc xung đột journal, dừng để đối chiếu, không ép ghi đè. Không tự xóa journal để vượt lỗi.

Đây là workflow agent với watcher hữu hạn, không là hook ứng dụng hay dịch vụ vĩnh viễn. Để áp dụng các lượt sau, project AGENTS.md cần yêu cầu chạy skill mỗi lượt. Giữ source registry/mapping và bản review lịch sử khi chuyển format.

````

## .agents/skills/ai-audit-log/references/format.md

````markdown
# Audit storage formats

## External evidence

Manifest có `format: external-evidence-v1`, `thread_id`, `timezone_offset_minutes` (ví dụ 420 cho UTC+07:00), `paths`, `selection`, `turn_artifacts` và `state` do máy quản lý.

`paths` gồm `report`, `transcript`, `appendix`, `attachments`, là đường dẫn tương đối trong project; không dùng chung file cho report/transcript/appendix/manifest.

`selection.start_source_ordinal` là số record 1-based trong source JSONL gốc. `selection.excluded_turn_ids` là các turn đã chủ động loại. Ghi lý do phạm vi trong manifest/báo cáo, không sửa hoặc giả vờ source log không có các lượt đó.

`turn_artifacts` map source turn IDs sang mảng Artifact IDs đã có trong bảng. Một turn có thể map nhiều IDs; turn chưa mapping vẫn nằm trong log. IDs của message dùng ordinal nguồn ổn định, không lệ thuộc số artifact. Link bảng artifact cũ tiếp tục dẫn đến snapshot/output cũ, không bị thay bởi link commentary mới.

Report có ba vùng máy quản lý, mỗi vùng đúng một cặp markers:

```html
<!-- BEGIN AUDIT STATUS -->
<!-- END AUDIT STATUS -->
<!-- BEGIN AUDIT SUMMARY -->
<!-- END AUDIT SUMMARY -->
<!-- BEGIN AUDIT LIVE LOG -->
<!-- END AUDIT LIVE LOG -->
```

STATUS chứa số verdict, SUMMARY chứa bảng số lượng/tỉ lệ, LIVE LOG chứa liên kết transcript và counts. Đặt markers bên ngoài phần sinh viên tự viết. Ngoài ba vùng này không được script thay đổi.

Bảng artifact có thể dùng năm cột với `A01 — ...` trong Output, hoặc sáu cột có Artifact ID riêng. Verdict chỉ tính VALID/INVALID/INCOMPLETE sau bỏ Markdown; các giá trị khác là pending. Tỷ lệ verdict lấy mẫu số artifact đã đánh giá, pending lấy tổng artifact; không dùng số message làm mẫu số.

Transcript JSONL là nguồn dữ liệu cho appendix được render lại; không chỉnh tay appendix do máy quản lý. Các phụ lục/snapshot lịch sử khác độc lập và được giữ nguyên. Manifest lưu hashes của output; journal/backups cạnh manifest phục vụ phục hồi.

## Khởi tạo từ báo cáo trích chọn

1. Backup report và cấu hình cũ. Xác định session ID, mốc bắt đầu, excluded turns từ source gốc và ủy quyền trong chat.
2. Giữ file bằng chứng cũ, verdict và Artifact IDs. Tạo manifest external với mapping tới IDs hiện tại; đặt ba markers vào phần thống kê do máy quản lý.
3. Sync để tạo JSONL và live appendix mới. Đối chiếu text/ảnh, hashes và lượt loại trừ, thử sync lần hai phải không nhân đôi.
4. Thử sửa verdict trong workspace cô lập rồi sync, kiểm tra lý do/bản sửa không đổi. Kiểm tra wrong-thread, prefix mismatch và ghi dang dở không gây mất dữ liệu.
5. Chỉ bật watcher sau khi sync đúng; xác minh sống sau tool trả về. Không coi việc khởi tạo log mới là thay thế hoặc xóa lịch sử nguồn.

## Legacy inline

`ai-audit/manifest.json` không có external format dùng adapter cũ trong legacy_format.py: báo cáo `ai-audit.md`, transcript `ai-audit/conversation.jsonl`, appendix inline và marker nguyên văn cũ. Adapter này giữ bố cục cũ; muốn dùng paths/selection/Artifact mapping mới thì chuyển sang external evidence theo các bước trên.

````

## .agents/skills/ai-audit-log/scripts/external_format.py

````python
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

````

## .agents/skills/ai-audit-log/scripts/legacy_format.py

````python
#!/usr/bin/env python3
"""Append recorded Codex chat to an existing audit; preserve human review cells."""
import argparse
import base64
from collections import Counter
from datetime import datetime, timezone, timedelta
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time


def sha(data):
    return hashlib.sha256(data).hexdigest()


def atomic(path, data):
    tmp = path.with_name(path.name + f'.{os.getpid()}.tmp')
    try:
        tmp.write_bytes(data)
        os.replace(tmp, path)
    finally:
        if tmp.exists():
            tmp.unlink()


def read_rows(source):
    raw = source.read_bytes()
    rows = []
    lines = raw.splitlines(keepends=True)
    for index, line in enumerate(lines):
        if not line.strip():
            continue
        try:
            rows.append(json.loads(line))
        except json.JSONDecodeError:
            if index == len(lines)-1 and not line.endswith(b'\n'):
                break  # A writer has not finished its final record yet.
            raise
    return rows


def extract(rows, root):
    messages, images = [], {}
    artifact, current_turn = 0, None
    for ordinal, row in enumerate(rows, 1):
        p = row.get('payload', {})
        if row.get('type') != 'response_item' or p.get('type') != 'message':
            continue
        role = p.get('role')
        if role not in ('user', 'assistant'):
            continue
        blocks = p.get('content', [])
        first = next((b.get('text', '') for b in blocks if b.get('type') in ('input_text', 'output_text')), '')
        if role == 'user' and (first.startswith('<environment_context>') or first.startswith('# AGENTS.md instructions')):
            continue
        context = role == 'user' and first.startswith('<skill>')
        if role == 'user' and not context:
            artifact += 1
        if not artifact:
            raise ValueError('Message without a user request')
        msg = dict(message_id=f'M{len(messages)+1:03d}', source_ordinal=ordinal,
                   source_message_id=p.get('id'), timestamp_utc=row['timestamp'],
                   timestamp_local=datetime.fromisoformat(row['timestamp'].replace('Z', '+00:00')).astimezone(timezone(timedelta(hours=7))).isoformat(),
                   role=role, phase=p.get('phase'), kind='attached_skill_context' if context else 'chat',
                   content=[], artifact_id=f'A{artifact:02d}')
        for b in blocks:
            kind = b.get('type')
            if kind in ('input_text', 'output_text'):
                msg['content'].append(dict(type=kind, text=b['text'], sha256_utf8=sha(b['text'].encode('utf-8'))))
            elif kind == 'input_image':
                match = re.fullmatch(r'data:image/(png|jpeg|webp|gif);base64,(.*)', b['image_url'], re.S)
                if not match:
                    raise ValueError('Unsupported image; preserve the original manually')
                data = base64.b64decode(match[2], validate=True)
                number = len(images)+1
                suffix = 'jpg' if match[1] == 'jpeg' else match[1]
                rel = f'ai-audit/attachments/workflow-image-{number:02d}.{suffix}'
                images[rel] = data
                msg['content'].append(dict(type=kind, path=rel, sha256=sha(data), detail=b.get('detail')))
            else:
                raise ValueError(f'Unsupported chat block: {kind}')
        messages.append(msg)
    return messages, images


def render_message(m):
    mid = m['message_id']
    label = 'Người dùng' if m['role'] == 'user' else 'Codex'
    if m['kind'] == 'attached_skill_context':
        label += ' — ngữ cảnh skill đính kèm'
    elif m['role'] == 'assistant':
        label += ' — ' + ('phản hồi cuối' if m['phase'] == 'final_answer' else 'cập nhật tiến độ')
    out = f'<a id="{mid.lower()}"></a>\n\n### {mid} — {m["artifact_id"]} — {label}\n\n'
    out += f'Thời gian: `{m["timestamp_local"]}` · timestamp gốc: `{m["timestamp_utc"]}`.\n\n'
    for i, block in enumerate(m['content'], 1):
        if 'text' in block:
            text = block['text']
            fence = '`' * max(4, max(map(len, re.findall(r'`+', text)), default=0)+1)
            out += f'<!-- BEGIN VERBATIM {mid} BLOCK {i} -->\n{fence}text\n' + text + f'\n{fence}\n<!-- END VERBATIM {mid} BLOCK {i} -->\n\n'
        else:
            out += f'![Ảnh đính kèm nguyên gốc — {mid}]({block["path"]})\n\nSHA256 ảnh: `{block["sha256"]}`.\n\n'
    return out


def sync(root, source):
    out = root / 'ai-audit'
    report = root / 'ai-audit.md'
    transcript = out / 'conversation.jsonl'
    manifest_path = out / 'manifest.json'
    # Lock released by the OS even if the process is interrupted.
    with (out / '.sync.lock').open('a+b') as lock:
        lock.seek(0); lock.write(b'0'); lock.flush(); lock.seek(0)
        if os.name == 'nt':
            import msvcrt
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(lock.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        rows = read_rows(source)
        manifest = json.loads(manifest_path.read_bytes())
        session = next((r['payload'] for r in rows if r.get('type') == 'session_meta'), {})
        if session.get('id') != manifest['thread_id']:
            raise ValueError('Source thread does not match audit manifest')
        old_raw = transcript.read_bytes()
        old = [json.loads(line) for line in old_raw.splitlines() if line.strip()]
        messages, images = extract(rows, root)
        if messages[:len(old)] != old:
            raise ValueError('Saved transcript is not an exact prefix of source; refusing overwrite')
        if len(old) == len(messages):
            return dict(changed=False, messages=len(messages))
        original = report.read_bytes()
        text = original.decode('utf-8')
        for m in old:
            mid = m['message_id']
            for i, b in enumerate(m['content'], 1):
                if 'text' in b:
                    fence = '`' * max(4, max(map(len, re.findall(r'`+', b['text'])), default=0)+1)
                    exact = f'<!-- BEGIN VERBATIM {mid} BLOCK {i} -->\n{fence}text\n' + b['text'] + f'\n{fence}\n<!-- END VERBATIM {mid} BLOCK {i} -->'
                    if exact not in text:
                        raise ValueError(f'Original verbatim block changed: {mid}/{i}; reconcile manually')
        head, appendix = text.split('## Phụ lục A — Lịch sử chat nguyên văn', 1)
        table_start = head.index('| Artifact | (1) Prompt + Công cụ |')
        table_end = head.index('\n## 4.', table_start)
        table = head[table_start:table_end]
        existing = {line.split('|')[1].strip(): line for line in table.splitlines() if re.match(r'^\| A\d+ \|', line)}
        groups = {}
        for m in messages:
            groups.setdefault(m['artifact_id'], []).append(m)
        new_table = table
        for aid, group in groups.items():
            responses = [m for m in group if m['role'] == 'assistant']
            outputs = '<br>'.join(f'[{m["message_id"]} — {"phản hồi cuối" if m["phase"] == "final_answer" else "tiến độ"}](#{m["message_id"].lower()})' for m in responses) or 'Chưa có phản hồi được ghi nhận.'
            if aid in existing:
                cells = existing[aid].split('|')
                if len(cells) != 8:
                    raise ValueError('Audit table structure changed; preserve edits and reconcile manually')
                cells[3] = ' ' + outputs + ' '
                new_table = new_table.replace(existing[aid], '|'.join(cells), 1)
            else:
                p = group[0]
                prompt = f'Codex<br>{p["timestamp_local"]}<br>[Prompt nguyên văn {p["message_id"]}](#{p["message_id"].lower()})'
                for c in group:
                    if c['kind'] == 'attached_skill_context':
                        prompt += f'<br>[Ngữ cảnh đính kèm {c["message_id"]}](#{c["message_id"].lower()})'
                new_table = new_table.rstrip() + f'\n| {aid} | {prompt} | {outputs} | Chờ SV đánh giá | Chờ SV dẫn chiếu và giải thích | Chờ SV điền; chưa xác nhận chỉnh sửa |\n\n'
        head = head[:table_start] + new_table + head[table_end:]
        head = re.sub(r'(- Mốc chốt dữ liệu: \*\*)[^*]+(\*\*)', lambda m: m[1]+messages[-1]['timestamp_local']+m[2], head, count=1)
        head = re.sub(r'(\| Tổng lượt yêu cầu/artifact được ghi nhận \| )\d+', lambda m:m[1]+str(len(groups)), head, count=1)
        pending = sum(1 for line in new_table.splitlines() if re.match(r'^\| A\d+ \|', line) and line.split('|')[4].strip() not in ('VALID','INVALID','INCOMPLETE'))
        head = re.sub(r'(\| Đang chờ SV đánh giá / hoàn tất lượt tương tác \| )\d+', lambda m:m[1]+str(pending), head, count=1)
        # Keep original transcript bytes; only the machine-generated count paragraph changes.
        counts = Counter(m['role'] for m in messages)
        contexts = sum(m['kind'] == 'attached_skill_context' for m in messages)
        count_text = f'Tổng: **{len(messages)} tin nhắn**, gồm **{counts["user"]-contexts} prompt**, **{counts["assistant"]} phản hồi/cập nhật AI**, **{contexts} ngữ cảnh skill đính kèm**.'
        appendix = re.sub(r'Tổng: \*\*\d+ tin nhắn\*\*[^\n]*', lambda _:count_text, appendix, count=1)
        updated = head + '## Phụ lục A — Lịch sử chat nguyên văn' + appendix
        updated += ''.join(render_message(m) for m in messages[len(old):])
        payload = updated.encode('utf-8')
        new_jsonl = b''.join((json.dumps(m, ensure_ascii=False)+'\n').encode('utf-8') for m in messages)
        backup = out / 'backups'
        backup.mkdir(exist_ok=True)
        backup_file = backup / (sha(original)+'.md')
        if not backup_file.exists():
            backup_file.write_bytes(original)
        for rel, data in images.items():
            p = root / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            if p.exists() and p.read_bytes() != data:
                raise ValueError('Attachment changed; refusing overwrite')
            if not p.exists():
                atomic(p, data)
        if report.read_bytes() != original or transcript.read_bytes() != old_raw:
            raise ValueError('Audit edited concurrently; retry after edits finish')
        atomic(report, payload)
        atomic(transcript, new_jsonl)
        manifest.update(report_sha256=sha(payload), transcript_sha256=sha(new_jsonl),
                        conversation_last_message_utc=messages[-1]['timestamp_utc'],
                        artifact_count=len(groups), message_count=len(messages),
                        text_blocks_verified=sum('text' in b for m in messages for b in m['content']),
                        image_count=len(images), role_counts=dict(counts),
                        phase_counts=dict(Counter(m['phase'] for m in messages if m['role']=='assistant')))
        manifest.pop('source_snapshot_sha256', None)
        manifest['snapshot_last_source_record_utc'] = rows[-1].get('timestamp')
        atomic(manifest_path, (json.dumps(manifest, ensure_ascii=False, indent=2)+'\n').encode('utf-8'))
        return dict(changed=True, messages=len(messages), added=len(messages)-len(old))


def latest_turn(rows):
    return next((r['payload'].get('turn_id') for r in reversed(rows) if r.get('type')=='event_msg' and r.get('payload',{}).get('type')=='task_started'), None)


def watch(root, source, turn, timeout):
    deadline = time.monotonic()+timeout
    status = root / 'ai-audit/watch-status.json'
    state = dict(pid=os.getpid(), turn_id=turn, state='running')
    atomic(status, json.dumps(state).encode())
    while time.monotonic() < deadline:
        sync(root, source)
        rows = read_rows(source)
        ended = any(r.get('type')=='event_msg' and r.get('payload',{}).get('turn_id')==turn and r['payload'].get('type') in ('task_complete','turn_aborted') for r in rows)
        if ended or latest_turn(rows) != turn:
            sync(root, source)
            state['state'] = 'completed' if ended else 'superseded'
            atomic(status, json.dumps(state).encode())
            return
        time.sleep(.75)
    state['state'] = 'timeout'
    atomic(status, json.dumps(state).encode())


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--project', type=Path, default=Path.cwd())
    p.add_argument('--source', type=Path)
    p.add_argument('--start-watch', action='store_true')
    p.add_argument('--watch-turn')
    p.add_argument('--timeout', type=float, default=1800)
    args = p.parse_args()
    root = args.project.resolve()
    try:
        if args.timeout <= 0 or args.timeout > 7200:
            raise ValueError('timeout must be between 0 and 7200 seconds')
        manifest = json.loads((root/'ai-audit/manifest.json').read_bytes())
        source = args.source
        if source is None:
            home = Path(os.environ.get('CODEX_HOME', str(Path.home()/'.codex')))
            candidates = list((home/'sessions').rglob('*'+manifest['thread_id']+'*.jsonl'))
            if len(candidates) != 1:
                raise ValueError('Cannot locate unique source log; pass --source explicitly')
            source = candidates[0]
        source = source.resolve()
        if args.watch_turn:
            watch(root, source, args.watch_turn, args.timeout)
        else:
            result = sync(root, source)
            if args.start_watch:
                turn = latest_turn(read_rows(source))
                if not turn:
                    raise ValueError('No active turn in source log')
                status = root/'ai-audit/watch-status.json'
                previous = json.loads(status.read_bytes()) if status.exists() else {}
                active = False
                if previous.get('turn_id')==turn and previous.get('state')=='running':
                    try:
                        os.kill(previous['pid'], 0)
                        active = True
                    except OSError:
                        pass
                if not active:
                    command = [sys.executable, '-B', '-X', 'utf8', str(Path(__file__).resolve()), '--project', str(root), '--source', str(source), '--watch-turn', turn, '--timeout', str(args.timeout)]
                    with (root/'ai-audit/watcher.log').open('ab') as log:
                        child = subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                            creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0,
                            start_new_session=os.name!='nt')
                    result['watcher_pid'] = child.pid
                else:
                    result['watcher_pid'] = previous['pid']
            print(json.dumps(result))
    except (OSError, ValueError, KeyError) as error:
        if args.watch_turn:
            atomic(root/'ai-audit/watch-status.json', json.dumps(dict(pid=os.getpid(), turn_id=args.watch_turn, state='error', error=str(error))).encode())
        print(f'Audit sync failed: {error}', file=sys.stderr)
        return 2
    return 0


if __name__ == '__main__':
    sys.exit(main())

````

## .agents/skills/ai-audit-log/scripts/sync_audit.py

````python
#!/usr/bin/env python3
"""Synchronize an existing artifact audit and a scoped verbatim chat log."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import time

from legacy_format import atomic, latest_turn, read_rows, sync as legacy_sync
from external_format import sync as external_sync


def manifest_for(root, override=None):
    if override:
        return (root / override).resolve()
    candidates = [root/'audit-evidence/sync-manifest.json', root/'ai-audit/manifest.json']
    return next((p for p in candidates if p.exists()), candidates[0])


def sync(root, source, manifest):
    cfg = json.loads(manifest.read_bytes())
    if cfg.get('format') == 'external-evidence-v1':
        return external_sync(root, source, manifest)
    if manifest != root/'ai-audit/manifest.json':
        raise ValueError('Legacy format requires its original paths')
    return legacy_sync(root, source)


def alive(pid):
    try:
        if os.name == 'nt':
            import ctypes
            from ctypes import wintypes
            kernel = ctypes.WinDLL('kernel32', use_last_error=True)
            kernel.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
            kernel.OpenProcess.restype = wintypes.HANDLE
            kernel.GetExitCodeProcess.argtypes = [wintypes.HANDLE, ctypes.POINTER(wintypes.DWORD)]
            kernel.CloseHandle.argtypes = [wintypes.HANDLE]
            handle = kernel.OpenProcess(0x1000, False, int(pid))
            if not handle:
                return False
            try:
                code = wintypes.DWORD()
                return bool(kernel.GetExitCodeProcess(handle, ctypes.byref(code))) and code.value == 259
            finally:
                kernel.CloseHandle(handle)
        os.kill(int(pid), 0)
        return True
    except (OSError, ValueError, TypeError):
        return False


def watch(root, source, manifest, turn, timeout):
    status = manifest.parent/'watch-status.json'
    state = dict(pid=os.getpid(), turn_id=turn, state='running')
    atomic(status, json.dumps(state).encode())
    deadline = time.monotonic() + timeout
    try:
        while time.monotonic() < deadline:
            sync(root, source, manifest)
            rows = read_rows(source)
            ended = any(r.get('type') == 'event_msg' and r.get('payload', {}).get('turn_id') == turn and r['payload'].get('type') in ('task_complete', 'turn_aborted') for r in rows)
            if ended or latest_turn(rows) != turn:
                sync(root, source, manifest)
                state['state'] = 'completed' if ended else 'superseded'
                atomic(status, json.dumps(state).encode())
                return
            time.sleep(.75)
        state['state'] = 'timeout'
        atomic(status, json.dumps(state).encode())
    except Exception as error:
        state.update(state='error', error=str(error))
        atomic(status, json.dumps(state).encode())
        raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, default=Path.cwd())
    parser.add_argument('--manifest', type=Path)
    parser.add_argument('--source', type=Path)
    parser.add_argument('--start-watch', action='store_true')
    parser.add_argument('--watch-turn')
    parser.add_argument('--timeout', type=float, default=1800)
    args = parser.parse_args()
    root = args.project.resolve()
    try:
        if not 0 < args.timeout <= 7200:
            raise ValueError('timeout must be between 0 and 7200 seconds')
        manifest = manifest_for(root, args.manifest)
        if not manifest.is_relative_to(root):
            raise ValueError('Manifest outside project')
        cfg = json.loads(manifest.read_bytes())
        source = args.source
        if source is None:
            home = Path(os.environ.get('CODEX_HOME', str(Path.home()/'.codex')))
            candidates = list((home/'sessions').rglob('*'+cfg['thread_id']+'*.jsonl'))
            if len(candidates) != 1:
                raise ValueError('Cannot locate unique source; pass --source')
            source = candidates[0]
        source = source.resolve()
        if args.watch_turn:
            watch(root, source, manifest, args.watch_turn, args.timeout)
            return 0
        result = sync(root, source, manifest)
        if args.start_watch:
            rows = read_rows(source)
            turn = latest_turn(rows)
            if not turn:
                raise ValueError('No turn found in source')
            ended = any(r.get('type') == 'event_msg' and r.get('payload', {}).get('turn_id') == turn and r['payload'].get('type') in ('task_complete', 'turn_aborted') for r in rows)
            if ended:
                result['watcher_state'] = 'turn_already_ended'
            else:
                status = manifest.parent/'watch-status.json'
                previous = json.loads(status.read_bytes()) if status.exists() else {}
                if previous.get('turn_id') == turn and previous.get('state') == 'running' and alive(previous.get('pid')):
                    result['watcher_pid'] = previous['pid']
                else:
                    command = [sys.executable, '-B', '-X', 'utf8', str(Path(__file__).resolve()), '--project', str(root), '--manifest', str(manifest), '--source', str(source), '--watch-turn', turn, '--timeout', str(args.timeout)]
                    with (manifest.parent/'watcher.log').open('ab') as log:
                        child = subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                            creationflags=subprocess.CREATE_NO_WINDOW if os.name == 'nt' else 0,
                            start_new_session=os.name != 'nt')
                    result['watcher_pid'] = child.pid
        print(json.dumps(result))
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f'Audit sync failed: {error}', file=sys.stderr)
        return 2
    return 0


if __name__ == '__main__':
    sys.exit(main())

````

## .agents/skills/ai-audit-log/scripts/test_sync_audit.py

````python
import base64
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import unittest

SCRIPTS = Path(__file__).parent
sys.path.insert(0, str(SCRIPTS))
import external_format as audit
import sync_audit as cli


class SyncTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='ai-audit-test-')
        self.root = Path(self.tmp.name).resolve()
        self.evidence = self.root / 'audit-evidence'
        self.evidence.mkdir()
        self.manifest = self.evidence/'sync-manifest.json'
        self.source = self.root/'source.jsonl'
        self.rows = [dict(type='session_meta', payload={'id':'thread'}), self.event('task_started','t1')]
        png = base64.b64encode(b'original-image-bytes').decode()
        self.rows += [self.msg('user','Generate five artifacts', extra=[dict(type='input_image',image_url='data:image/png;base64,'+png)]),
                      self.msg('assistant','Progress',phase='commentary'),
                      dict(type='response_item',payload=dict(type='message',role='assistant',phase='analysis',content=[dict(type='output_text',text='PRIVATE REASONING')])),
                      dict(type='response_item',payload=dict(type='message',role='developer',content=[dict(type='input_text',text='PRIVATE INSTRUCTION')])),
                      self.event('task_started','excluded'),self.msg('user','EXCLUDED REQUEST'),self.msg('assistant','EXCLUDED RESPONSE',phase='final_answer'),
                      self.event('task_started','t2'),self.msg('user','New request')]
        self.save_source()
        report = '# Audit\n<!-- BEGIN AUDIT STATUS -->\nold\n<!-- END AUDIT STATUS -->\n\n'
        report += '| (1) Prompt | (2) Output | (3) Verdict | (4) Reason | (5) Correction |\n|---|---|---|---|---|\n'
        for n in range(1,6):
            report += f'| Prompt | A{n:02d} — Skill | **VALID** | Student reason {n} | Student edit {n} |\n'
        report += '\n## 4. Summary\n<!-- BEGIN AUDIT SUMMARY -->\nold\n<!-- END AUDIT SUMMARY -->\n'
        report += '\n<!-- BEGIN AUDIT LIVE LOG -->\nold\n<!-- END AUDIT LIVE LOG -->\n\nName: STUDENT\nSignature: HUMAN SIGNATURE\n'
        (self.root/'AI-Audit-Report.md').write_text(report,encoding='utf-8',newline='')
        cfg = dict(format='external-evidence-v1',thread_id='thread',timezone_offset_minutes=420,
                   paths=dict(report='AI-Audit-Report.md', transcript='audit-evidence/conversation.jsonl', appendix='audit-evidence/live-conversation.md',attachments='audit-evidence/attachments'),
                   selection=dict(start_source_ordinal=3,excluded_turn_ids=['excluded']),turn_artifacts={'t1':['A01','A02','A03','A04','A05']})
        self.manifest.write_bytes(audit.encoded(cfg))

    def tearDown(self):
        self.tmp.cleanup()

    def event(self,kind,turn):
        return dict(type='event_msg',payload=dict(type=kind,turn_id=turn))

    def msg(self,role,text,phase=None,extra=None):
        return dict(type='response_item',timestamp='2026-12-07T10:00:00Z',payload=dict(type='message',role=role,phase=phase,content=[dict(type='input_text' if role=='user' else 'output_text',text=text)]+(extra or [])))

    def save_source(self):
        self.source.write_bytes(b''.join(audit.encoded(r).replace(b'\n',b'')+b'\n' for r in self.rows))

    def run_sync(self):
        return audit.sync(self.root,self.source,self.manifest)

    def test_idempotence_and_final_append(self):
        first=self.run_sync()
        self.assertEqual(first['artifact_count'],5)
        self.assertEqual(first['reviewed'],5)
        before={p:p.read_bytes() for p in [self.manifest,self.root/'AI-Audit-Report.md',self.evidence/'conversation.jsonl',self.evidence/'live-conversation.md']}
        self.assertFalse(self.run_sync()['changed'])
        self.assertTrue(all(p.read_bytes()==data for p,data in before.items()))
        self.rows.append(self.msg('assistant','Final response',phase='final_answer')); self.save_source()
        self.assertEqual(self.run_sync()['added'],1)
        self.assertFalse(self.run_sync()['changed'])
        text=(self.evidence/'live-conversation.md').read_text(encoding='utf-8')
        self.assertIn('Final response',text)
        for private in ['EXCLUDED REQUEST','EXCLUDED RESPONSE','PRIVATE REASONING','PRIVATE INSTRUCTION']:
            self.assertNotIn(private,text)
        self.assertIn('artifacts: A01, A02, A03, A04, A05',text)
        self.assertEqual(len(list((self.evidence/'attachments').glob('*'))),1)
        self.assertIn('](attachments/',text)

    def test_student_edits_and_stats_without_new_message(self):
        self.run_sync()
        path=self.root/'AI-Audit-Report.md'
        text=path.read_text(encoding='utf-8').replace('| **VALID** | Student reason 1','| **INCOMPLETE** | My revised reason')
        path.write_text(text,encoding='utf-8',newline='')
        result=self.run_sync()
        self.assertEqual(result['added'],0)
        out=path.read_text(encoding='utf-8')
        self.assertIn('| INCOMPLETE | 1 | 20,00%',out)
        self.assertIn('| VALID | 4 | 80,00%',out)
        for value in ['My revised reason','Student edit 1','HUMAN SIGNATURE','Name: STUDENT']:
            self.assertIn(value,out)

    def test_wrong_thread_and_changed_source_are_rejected(self):
        self.run_sync(); before=(self.evidence/'conversation.jsonl').read_bytes()
        self.rows[0]['payload']['id']='other'; self.save_source()
        with self.assertRaisesRegex(ValueError,'thread'): self.run_sync()
        self.rows[0]['payload']['id']='thread'; self.rows[2]['payload']['content'][0]['text']='Changed history'; self.save_source()
        with self.assertRaisesRegex(ValueError,'prefix'): self.run_sync()
        self.assertEqual((self.evidence/'conversation.jsonl').read_bytes(),before)

    def test_appendix_and_attachment_tampering(self):
        self.run_sync()
        path=self.evidence/'live-conversation.md'; path.write_bytes(path.read_bytes()+b'edited')
        with self.assertRaisesRegex(ValueError,'appendix edited'): self.run_sync()

    def test_incomplete_source_line(self):
        self.run_sync()
        with self.source.open('ab') as f: f.write(b'{"type":')
        self.assertFalse(self.run_sync()['changed'])

    def test_recovery_and_concurrent_edit(self):
        a=self.root/'a'; b=self.root/'b'; a.write_bytes(b'old-a'); b.write_bytes(b'old-b')
        entries=[dict(path=p.name,before=audit.digest(old),after=audit.digest(new),data=base64.b64encode(new).decode()) for p,old,new in [(a,b'old-a',b'new-a'),(b,b'old-b',b'new-b')]]
        journal=self.evidence/'pending-transaction.json'; journal.write_bytes(audit.encoded({'files':entries}))
        a.write_bytes(b'new-a')
        audit.recover(self.root,journal)
        self.assertEqual(b.read_bytes(),b'new-b'); self.assertFalse(journal.exists())
        a.write_bytes(b'old-a'); b.write_bytes(b'HUMAN EDIT'); journal.write_bytes(audit.encoded({'files':entries}))
        with self.assertRaisesRegex(ValueError,'Concurrent edit'): audit.recover(self.root,journal)
        self.assertEqual(a.read_bytes(),b'old-a'); self.assertEqual(b.read_bytes(),b'HUMAN EDIT')

    def test_concurrent_edit_before_commit(self):
        a=self.root/'a'; a.write_bytes(b'human')
        with self.assertRaisesRegex(ValueError,'concurrently'):
            audit.commit(self.root,self.evidence,[(a,b'old',b'new')])
        self.assertEqual(a.read_bytes(),b'human')

    def test_watcher_captures_actual_final_and_stops(self):
        command=[sys.executable,'-B',str(SCRIPTS/'sync_audit.py'),'--project',str(self.root),'--source',str(self.source),'--watch-turn','t2','--timeout','10']
        child=subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0)
        try:
            deadline=time.monotonic()+6
            while not (self.evidence/'watch-status.json').exists() and time.monotonic()<deadline: time.sleep(.05)
            self.assertTrue(cli.alive(child.pid))
            self.rows += [self.msg('assistant','Actual final written after watch started',phase='final_answer'),self.event('task_complete','t2')]
            self.save_source()
            stdout,stderr=child.communicate(timeout=10)
            self.assertEqual(child.returncode,0,stderr)
            self.assertEqual(json.loads((self.evidence/'watch-status.json').read_bytes())['state'],'completed')
            self.assertIn('Actual final written after watch started',(self.evidence/'live-conversation.md').read_text(encoding='utf-8'))
        finally:
            if child.poll() is None: child.terminate(); child.wait()

    def test_simultaneous_syncs_preserve_transcript(self):
        command=[sys.executable,'-B',str(SCRIPTS/'sync_audit.py'),'--project',str(self.root),'--source',str(self.source)]
        children=[subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0) for _ in range(2)]
        try:
            for child in children:
                out,err=child.communicate(timeout=10)
                self.assertEqual(child.returncode,0,err)
            self.assertFalse(self.run_sync()['changed'])
            lines=(self.evidence/'conversation.jsonl').read_bytes().splitlines()
            ids=[json.loads(line)['message_id'] for line in lines]
            self.assertEqual(len(ids),len(set(ids)))
            self.assertEqual((self.evidence/'.sync.lock').stat().st_size,1)
        finally:
            for child in children:
                if child.poll() is None: child.terminate(); child.wait()


if __name__=='__main__':
    unittest.main(verbosity=2)

````

## AGENTS.md

````markdown
<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->

## AI audit liên tục

Khi làm việc trong chat đã liên kết với `audit-evidence/sync-manifest.json`, áp dụng `.agents/skills/ai-audit-log/SKILL.md` ở mỗi lượt. Dùng Python thật để chạy `.agents/skills/ai-audit-log/scripts/sync_audit.py --project . --start-watch` đầu lượt, xác minh watcher sống sau khi tool trả về; sync thêm một lần trước final và để watcher thu final từ source log.

Giữ nguyên phạm vi `selection`, các lượt đã loại, verdict/lý do/bản sửa của sinh viên và template gốc. Không tự chuyển sang chat khác khi thread ID không khớp. Artifact mới cần hàng riêng và mapping rõ; không coi mọi prompt là một artifact. Nếu watcher không chạy được, dùng fallback sync đầu/cuối và thông báo giới hạn theo skill.

````
