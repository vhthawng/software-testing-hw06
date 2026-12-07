import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reportDir = path.join(root, 'evidence/environment');
await fs.mkdir(reportDir, { recursive: true });
const commands = [];
const options = { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 60000 };
function capture(program, args) {
  const stdout = execFileSync(program, args, options);
  commands.push({ program: path.basename(program), args, stdout, exitCode: 0 });
  return stdout.trim();
}
function runAction(action) { return JSON.parse(capture(process.execPath, ['tools/api-environment.mjs', action])); }
const before = runAction('status');
if (!before.running || !before.ready) throw new Error('Owned backend must be ready');
const first = runAction('fixtures');
const second = runAction('fixtures');
if (!first.reused || !second.reused || first.instanceId !== second.instanceId) throw new Error('Fixtures were not reused as expected');
let prepareRefused = false;
try { execFileSync(process.execPath, ['tools/api-environment.mjs', 'prepare'], { ...options, stdio: ['ignore', 'pipe', 'pipe'] }); }
catch (error) { prepareRefused = error.status === 1 && String(error.stderr).includes('Stop the owned runtime'); }
if (!prepareRefused) throw new Error('Prepare did not protect the running server');

const repo = JSON.parse(capture('gh', ['repo', 'view', 'vhthawng/software-testing-hw06', '--json', 'nameWithOwner,visibility,url,defaultBranchRef']));
const localHead = capture('git', ['rev-parse', 'HEAD']);
const remote = capture('git', ['ls-remote', 'origin', 'HEAD', 'refs/heads/main']);
const ignoredCandidates = ['.local/fixtures.private.json', '.local/postman-environment.private.json', '.local/sut/backend/database.sqlite', 'node_modules/newman/package.json', 'audit-evidence/backups/test.md'];
const ignored = capture('git', ['check-ignore', '--', ...ignoredCandidates]).split(/\r?\n/);
if (ignoredCandidates.some(file => !ignored.includes(file))) throw new Error('A private/runtime path is not ignored');

const require = createRequire(path.join(root, 'package.json'));
const backendRequire = createRequire(path.join(root, '.local/sut/backend/package.json'));
const npmVersion = process.platform === 'win32' ? capture(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), '--version']) : capture('npm', ['--version']);
const versions = { node: process.version, npm: npmVersion, postmanCli: capture('postman', ['--version']), newman: require('newman/package.json').version, htmlReporter: require('newman-reporter-htmlextra/package.json').version, sqlite3: backendRequire('sqlite3/package.json').version, sqliteLibrary: backendRequire('sqlite3').VERSION };
const smoke = capture(process.execPath, ['tools/api-environment.mjs', 'smoke']);
await fs.writeFile(path.join(reportDir, 'newman-smoke-console.txt'), smoke);
const smokeSummary = JSON.parse(await fs.readFile(path.join(reportDir, 'smoke-summary.json'), 'utf8'));
const rawNewman = JSON.parse(await fs.readFile(path.join(reportDir, 'newman-smoke.json'), 'utf8'));
if (!rawNewman.run.executions[0].request.header.some(h => h.key.toLowerCase() === 'x-student-id' && h.value === '23120355')) throw new Error('Student header missing from actual Newman execution');

const listed = (capture('git', ['ls-files', '--cached', '-z']) + capture('git', ['ls-files', '--others', '--exclude-standard', '-z'])).split('\0').filter(Boolean);
const expanded = [];
for (const relative of listed) {
  if ((await fs.stat(path.join(root, relative))).isDirectory()) {
    if (relative.replaceAll('\\', '/').replace(/\/$/, '') !== 'eshop-sut') throw new Error(`Unexpected nested directory candidate: ${relative}`);
    for (const file of capture('git', ['-C', 'eshop-sut', 'ls-files', '-z']).split('\0').filter(Boolean)) expanded.push('eshop-sut/' + file);
  } else expanded.push(relative);
}
const candidates = [...new Set(expanded)];
const privateData = JSON.parse(await fs.readFile(path.join(root, '.local/fixtures.private.json'), 'utf8'));
for (const relative of candidates) {
  const raw = await fs.readFile(path.join(root, relative));
  for (const actor of ['admin', 'userA', 'userB']) {
    if (raw.includes(Buffer.from(privateData[actor].token))) throw new Error(`A live fixture token appears in a public candidate: ${relative}`);
  }
}
const result = { recordedAt: new Date().toISOString(), purpose: 'Phase 1 environment verification; not assignment test execution', baseUrl: before.baseUrl, studentId: smokeSummary.studentId, versions, repository: repo, git: { localHead, originRefs: remote, phase0PresentOnOrigin: remote.includes(localHead) }, source: before.source, runtime: { running: true, ready: true, instanceId: first.instanceId, resetOnStart: true, fixturesReused: true, prepareRunningServerRefused: true }, publicFixture: first.public, ignoreVerified: ignoredCandidates, publicCandidatesScannedForLiveFixtureTokens: candidates.length, formalHw06TestCases: 0, infrastructureSmoke: smokeSummary, manualChecks: { postmanWorkspaceImport: 'PENDING_STUDENT', screenshotStudentHeader: 'PENDING_STUDENT_IN_TEST_EXECUTION_PHASE' } };
await fs.writeFile(path.join(reportDir, 'phase-01-verification.json'), JSON.stringify(result, null, 2) + '\n');
await fs.writeFile(path.join(reportDir, 'phase-01-command-results.json'), JSON.stringify(commands, null, 2) + '\n');
console.log(JSON.stringify({ repository: repo, source: before.source, infrastructureSmoke: { requests: smokeSummary.requests, assertions: smokeSummary.assertions, failures: smokeSummary.failures }, fixturesReused: true, publicCandidatesScanned: candidates.length, formalHw06TestCases: 0 }, null, 2));
