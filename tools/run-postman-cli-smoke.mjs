import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { renderResponse } from './render-postman-cli-response.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'evidence/environment/postman-cli-smoke', 'run-' + Date.now());
await fs.mkdir(output, { recursive: true });
const args = ['collection', 'run', 'tools/environment-smoke.postman_collection.json', '-e', 'tools/postman-environment.template.json', '--no-report-events', '--timeout-request', '10000', '--verbose'];
const startedAt = new Date().toISOString();
const result = spawnSync('postman', args, { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 120000 });
await fs.writeFile(path.join(output, 'console.stdout.txt'), result.stdout || '');
await fs.writeFile(path.join(output, 'console.stderr.txt'), result.stderr || '');
const inputHash = async relative => createHash('sha256').update(await fs.readFile(path.join(root, relative))).digest('hex');
const record = { startedAt, finishedAt: new Date().toISOString(), executor: 'AI delegated by student', command: ['postman', ...args], exitCode: result.status, error: result.error?.message ?? null, collectionSha256: await inputHash('tools/environment-smoke.postman_collection.json'), environmentSha256: await inputHash('tools/postman-environment.template.json'), environmentContainsSessionTokens: false, replaces: 'Mandatory Postman Desktop workspace-import check', formalHw06TestCasesCounted: 0, studentPerformedDesktopActions: false };
await fs.writeFile(path.join(output, 'execution.json'), JSON.stringify(record, null, 2) + '\n');
if (result.status === 0) {
  await fs.writeFile(path.join(root, 'evidence/environment/postman-cli-smoke/latest-execution.json'), JSON.stringify({ ...record, evidenceDirectory: path.relative(root, output).replaceAll('\\', '/') }, null, 2) + '\n');
  await renderResponse(path.relative(root, output));
}
process.stdout.write(result.stdout || '');
process.stderr.write(result.stderr || '');
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
