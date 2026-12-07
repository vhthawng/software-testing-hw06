import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function renderResponse(relativeRun) {
  const directory = path.resolve(root, relativeRun);
  const allowed = path.join(root, 'evidence/environment/postman-cli-smoke') + path.sep;
  if (!directory.startsWith(allowed)) throw new Error('Response source must be an existing Postman smoke run');
  const execution = JSON.parse(await fs.readFile(path.join(directory, 'execution.json'), 'utf8'));
  if (execution.exitCode !== 0) throw new Error('Cannot render a failed CLI run as successful');
  const raw = await fs.readFile(path.join(directory, 'console.stdout.txt'));
  const lines = raw.toString('utf8').split(/\r?\n/);
  const request = lines.find(line => /^\s+GET http/.test(line));
  const status = lines.find(line => /^\s+\d{3} [A-Za-z]/.test(line));
  const bodyStart = lines.findIndex(line => /^  \| [\[{]/.test(line));
  if (!request || !status || bodyStart < 0) throw new Error('Expected a verbose JSON response in CLI stdout');
  const chunks = [];
  for (let i = bodyStart; i < lines.length && lines[i].startsWith('  | '); i++) chunks.push(lines[i].slice(4));
  const joined = chunks.join('');
  const body = JSON.parse(joined);
  const formatted = JSON.stringify(body, null, 2) + '\n';
  const statusMatch = status.match(/(\d{3}) ([A-Za-z ]+) \* (\d+) ms/);
  if (!statusMatch) throw new Error('Cannot read HTTP status/timing from source log');
  const contentLine = lines[bodyStart - 1];
  const mediaMatch = contentLine.match(/- v ([^ ]+)/);
  const capture = { source: 'Existing Postman CLI verbose stdout; no new API call', sourceStdout: path.relative(root, path.join(directory, 'console.stdout.txt')).replaceAll('\\', '/'), sourceStdoutSha256: createHash('sha256').update(raw).digest('hex'), cliStartedAt: execution.startedAt, cliFinishedAt: execution.finishedAt, request: request.trim(), statusCode: Number(statusMatch[1]), statusText: statusMatch[2].trim(), responseTimeMs: Number(statusMatch[3]), contentTypeObserved: mediaMatch?.[1] ?? null, responseItems: Array.isArray(body) ? body.length : null, bodyDisplay: 'JSON decoded from CLI body-panel lines and reformatted; not a byte-for-byte HTTP packet capture', originalHeadersFullyAvailable: false };
  await fs.writeFile(path.join(directory, 'response.body.json'), formatted);
  await fs.writeFile(path.join(directory, 'response.capture.json'), JSON.stringify(capture, null, 2) + '\n');
  const markdown = `# Response API từ lần chạy Postman CLI\n\nĐây là response của lần chạy đã lưu, không phải response giả lập hoặc lần gọi mới.\n\n- Request: \`${capture.request}\`\n- HTTP status: **${capture.statusCode} ${capture.statusText}**\n- Content-Type in trong CLI: \`${capture.contentTypeObserved}\`\n- Response time: **${capture.responseTimeMs} ms**\n- Thời điểm kết thúc (UTC): ${capture.cliFinishedAt}\n- Body: ${capture.responseItems} phần tử\n\n[Console gốc](console.stdout.txt) · [Body JSON](response.body.json) · [Nguồn và hash](response.capture.json)\n\nCLI hiển thị body thành các dòng có tiền tố. Bản dưới bỏ tiền tố, ghép các đoạn rồi định dạng JSON; dữ liệu được giữ nguyên. CLI không in đầy đủ giá trị của mọi response header nên bản này không tự bổ sung headers.\n\n## Response body\n\n\`\`\`json\n${formatted}\`\`\`\n`;
  await fs.writeFile(path.join(directory, 'response.md'), markdown);
  return capture;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const latest = JSON.parse(await fs.readFile(path.join(root, 'evidence/environment/postman-cli-smoke/latest-execution.json'), 'utf8'));
  console.log(JSON.stringify(await renderResponse(process.argv[2] || latest.evidenceDirectory), null, 2));
}
