import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const manifestArgIndex = process.argv.indexOf('--manifest');
const manifestRelPath =
  manifestArgIndex !== -1 && process.argv[manifestArgIndex + 1]
    ? process.argv[manifestArgIndex + 1]
    : 'audit-evidence/antigravity-sync-manifest.json';
const manifestPath = path.resolve(projectRoot, manifestRelPath);

function sha256(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function formatLocalTimestamp(isoUtc, offsetMinutes) {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) return isoUtc;
  const shifted = new Date(date.getTime() + offsetMinutes * 60 * 1000);
  const pad = (n, len = 2) => String(n).padStart(len, '0');
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMinutes);
  const hh = pad(Math.floor(abs / 60));
  const mm = pad(abs % 60);
  return (
    `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}` +
    `T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}` +
    `${sign}${hh}:${mm}`
  );
}

function extractUserRequest(rawContent) {
  const match = rawContent.match(/<USER_REQUEST>\r?\n?([\s\S]*?)\r?\n?<\/USER_REQUEST>/);
  if (match) return match[1];
  return rawContent;
}

function loadJsonl(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8').trim();
  if (!raw) return [];
  return raw.split(/\r?\n/).map((line, idx) => {
    try {
      return JSON.parse(line);
    } catch (err) {
      throw new Error(`Invalid JSON on line ${idx + 1} of ${filePath}: ${err.message}`);
    }
  });
}

function chooseFence(text) {
  let maxTicks = 3;
  const matches = text.match(/`+/g) || [];
  for (const m of matches) {
    if (m.length >= maxTicks) maxTicks = m.length + 1;
  }
  return '`'.repeat(Math.max(4, maxTicks));
}

function formatPercent(part, total) {
  if (!total) return '0,00%';
  return `${((part / total) * 100).toFixed(2).replace('.', ',')}%`;
}

function replaceManagedBlock(content, markerName, newBody) {
  const begin = `<!-- BEGIN ${markerName} -->`;
  const end = `<!-- END ${markerName} -->`;
  const startIdx = content.indexOf(begin);
  const endIdx = content.indexOf(end);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing managed markers for ${markerName}`);
  }
  return `${content.slice(0, startIdx + begin.length)}\n${newBody}\n${content.slice(endIdx)}`;
}

function countVerdictsFromReport(reportText) {
  const lines = reportText.split(/\r?\n/);
  const rows = [];
  for (const line of lines) {
    if (!line.startsWith('|')) continue;
    const cols = line
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (cols.length < 5) continue;
    if (!/^A\d+\s+[—-]/.test(cols[1])) continue;
    rows.push({ artifact: cols[1], verdictRaw: cols[2] });
  }
  let valid = 0;
  let invalid = 0;
  let incomplete = 0;
  let pending = 0;
  for (const row of rows) {
    const clean = row.verdictRaw.replace(/[*_`]/g, '').trim().toUpperCase();
    if (clean === 'VALID') valid += 1;
    else if (clean === 'INVALID') invalid += 1;
    else if (clean === 'INCOMPLETE') incomplete += 1;
    else pending += 1;
  }
  const total = rows.length;
  const reviewed = valid + invalid + incomplete;
  return { total, reviewed, valid, invalid, incomplete, pending };
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const offset = manifest.timezone_offset_minutes ?? 420;
  const compactEntries = loadJsonl(manifest.source_transcript);
  const fullEntries = loadJsonl(manifest.source_transcript_full);

  // Deduplicate by step_index keeping the latest occurrence (handles edited/resent user prompts)
  const fullByStep = new Map();
  for (const entry of fullEntries) {
    fullByStep.set(entry.step_index, entry);
  }
  const compactByStep = new Map();
  for (const entry of compactEntries) {
    compactByStep.set(entry.step_index, entry);
  }

  const orderedSteps = [...compactByStep.keys()].sort((a, b) => a - b);
  const rawMessages = [];

  for (const stepIndex of orderedSteps) {
    const compact = compactByStep.get(stepIndex);
    const full = fullByStep.get(stepIndex) || compact;
    if (compact.type === 'USER_INPUT' && compact.content) {
      const text = extractUserRequest(full.content || compact.content);
      rawMessages.push({
        step_index: stepIndex,
        timestamp_utc: compact.created_at,
        role: 'user',
        kind: 'chat',
        text,
      });
    } else if (compact.type === 'PLANNER_RESPONSE' && (compact.content || full.content)) {
      const text =
        compact.truncated_fields && compact.truncated_fields.includes('content')
          ? full.content
          : compact.content;
      if (!text) continue;
      rawMessages.push({
        step_index: stepIndex,
        timestamp_utc: compact.created_at,
        role: 'assistant',
        kind: 'chat',
        text,
      });
    }
  }

  // Group into turns (each user message starts a new turn AG-T01, AG-T02, ...)
  let turnNum = 0;
  const records = rawMessages.map((msg, idx) => {
    if (msg.role === 'user') turnNum += 1;
    const turnId = `AG-T${String(Math.max(1, turnNum)).padStart(2, '0')}`;
    const nextMsg = rawMessages[idx + 1];
    let phase = null;
    if (msg.role === 'assistant') {
      phase = !nextMsg || nextMsg.role === 'user' ? 'final_answer' : 'commentary';
    }
    const messageId = `AG${String(msg.step_index).padStart(4, '0')}`;
    return {
      message_id: messageId,
      source_step_index: msg.step_index,
      turn_id: turnId,
      timestamp_utc: msg.timestamp_utc,
      timestamp_local: formatLocalTimestamp(msg.timestamp_utc, offset),
      role: msg.role,
      phase,
      kind: msg.kind,
      content: [
        {
          type: msg.role === 'user' ? 'input_text' : 'output_text',
          text: msg.text,
          sha256_utf8: sha256(msg.text),
        },
      ],
    };
  });

  const turnArtifacts = manifest.turn_artifacts || {};
  const distinctTurns = [...new Set(records.map((r) => r.turn_id))];
  const unmappedTurns = distinctTurns.filter((t) => !(turnArtifacts[t] && turnArtifacts[t].length));
  const userCount = records.filter((r) => r.role === 'user').length;
  const assistantCount = records.filter((r) => r.role === 'assistant').length;

  // Write JSONL
  const jsonlPath = path.resolve(projectRoot, manifest.paths.transcript);
  const jsonlContent = `${records.map((r) => JSON.stringify(r)).join('\n')}\n`;
  fs.writeFileSync(jsonlPath, jsonlContent, 'utf8');

  // Write Markdown appendix
  const mdLines = [
    '# Nhật ký AI liên tục (Antigravity) — nguyên văn',
    '',
    `Phiên Antigravity (\`${manifest.conversation_id}\`) nối tiếp sau nhật ký Codex lịch sử (\`audit-evidence/live-conversation.md\`). Chỉ trích xuất nguyên văn prompt người dùng (\`USER_REQUEST\`) và phản hồi hiển thị của AI (\`PLANNER_RESPONSE.content\`); không xuất reasoning hay tool scaffolding. Message/turn không tự trở thành artifact đã audit.`,
    '',
  ];

  for (const rec of records) {
    const anchor = rec.message_id.toLowerCase();
    const label = rec.role === 'user' ? 'user — chat' : `assistant — ${rec.phase}`;
    const mapped = turnArtifacts[rec.turn_id];
    const artifactLabel = mapped && mapped.length ? mapped.join(', ') : 'chưa ánh xạ';
    const text = rec.content[0].text;
    const fence = chooseFence(text);

    mdLines.push(`<a id="${anchor}"></a>`);
    mdLines.push('');
    mdLines.push(`## ${rec.message_id} — ${label}`);
    mdLines.push('');
    mdLines.push(
      `Thời gian: ${rec.timestamp_local}; turn: \`${rec.turn_id}\`; artifacts: ${artifactLabel}.`
    );
    mdLines.push('');
    mdLines.push(`${fence}text`);
    mdLines.push(text);
    mdLines.push(fence);
    mdLines.push('');
  }

  const appendixPath = path.resolve(projectRoot, manifest.paths.appendix);
  const appendixContent = `${mdLines.join('\n')}`;
  fs.writeFileSync(appendixPath, appendixContent, 'utf8');

  // Update AI-Audit-Report.md managed blocks
  const reportPath = path.resolve(projectRoot, manifest.paths.report);
  let reportText = fs.readFileSync(reportPath, 'utf8');
  const stats = countVerdictsFromReport(reportText);

  const statusLine = `**Trạng thái:** ${stats.reviewed}/${stats.total} artifact có verdict; VALID: ${stats.valid}, INVALID: ${stats.invalid}, INCOMPLETE: ${stats.incomplete}, chờ đánh giá: ${stats.pending}. Verdict là review artifact, không xác nhận đã thực thi workflow/API.`;
  reportText = replaceManagedBlock(reportText, 'AUDIT STATUS', statusLine);

  const agLiveLine = `[Nhật ký liên tục nguyên văn (Antigravity)](${manifest.paths.appendix}): ${records.length} message (${userCount} từ người dùng, ${assistantCount} từ AI), ${distinctTurns.length} lượt; ${unmappedTurns.length} lượt chưa ánh xạ artifact. Message count không phải artifact count.`;
  reportText = replaceManagedBlock(reportText, 'ANTIGRAVITY LIVE LOG', agLiveLine);

  const summaryTable = [
    '| Chỉ số | Số lượng | Tỉ lệ |',
    '|---|---|---|',
    `| Artifact đưa vào audit | ${stats.total} | 100% danh sách |`,
    `| Artifact đã được SV gắn verdict | ${stats.reviewed} | ${formatPercent(stats.reviewed, stats.total)} danh sách |`,
    `| VALID | ${stats.valid} | ${formatPercent(stats.valid, stats.reviewed)} artifact đã review |`,
    `| INVALID | ${stats.invalid} | ${formatPercent(stats.invalid, stats.reviewed)} artifact đã review |`,
    `| INCOMPLETE | ${stats.incomplete} | ${formatPercent(stats.incomplete, stats.reviewed)} artifact đã review |`,
    `| Artifact chờ verdict | ${stats.pending} | ${formatPercent(stats.pending, stats.total)} danh sách |`,
  ].join('\n');
  reportText = replaceManagedBlock(reportText, 'AUDIT SUMMARY', summaryTable);

  fs.writeFileSync(reportPath, reportText, 'utf8');

  // Update manifest state
  manifest.state = {
    artifact_count: stats.total,
    reviewed: stats.reviewed,
    pending: stats.pending,
    message_count: records.length,
    user_message_count: userCount,
    assistant_message_count: assistantCount,
    turn_count: distinctTurns.length,
    unmapped_turn_count: unmappedTurns.length,
    report_sha256: sha256(reportText),
    transcript_sha256: sha256(jsonlContent),
    appendix_sha256: sha256(appendixContent),
    last_message_utc: records.length ? records[records.length - 1].timestamp_utc : null,
  };
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  console.log(
    JSON.stringify(
      {
        ok: true,
        messages: records.length,
        turns: distinctTurns.length,
        artifacts: stats,
        appendix: manifest.paths.appendix,
        transcript: manifest.paths.transcript,
      },
      null,
      2
    )
  );
}

main();
