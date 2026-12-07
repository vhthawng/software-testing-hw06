import fs from 'node:fs/promises';
import { openSync, closeSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import net from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const local = path.join(root, '.local');
const runtime = path.join(local, 'sut', 'backend');
const source = path.join(root, 'eshop-sut', 'backend');
const stateFile = path.join(local, 'runtime-state.json');
const privateFile = path.join(local, 'fixtures.private.json');
const fixtureMarker = path.join(local, 'fixtures-in-progress.json');
const baseUrl = 'http://127.0.0.1:3000';
const publicFiles = ['server.js', 'database.js', 'package.json', 'package-lock.json'];
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const writeJson = async (file, value) => {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
};
const studentId = String(process.env.STUDENT_ID || (await readJson(path.join(root, 'docs/progress.json'))).student.student_id || '');
if (!studentId) throw new Error('Student ID must be configured');

async function safeLocal() {
  for (const folder of [local, path.join(local, 'sut'), runtime]) {
    try { if ((await fs.lstat(folder)).isSymbolicLink()) throw new Error('Runtime folders must not be symlinks'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await fs.mkdir(runtime, { recursive: true });
  const actual = await fs.realpath(runtime);
  if (actual.toLowerCase() !== runtime.toLowerCase()) throw new Error('Runtime path resolves outside the expected workspace');
}

async function verifySource() {
  const baseline = await readJson(path.join(root, 'docs/sut-baseline.json'));
  const revision = await readJson(path.join(root, 'docs/sut-revision.json'));
  const byPath = new Map(revision.files.map(item => [item.path, item.git_blob_sha256]));
  const head = execFileSync('git', ['-C', path.join(root, 'eshop-sut'), 'rev-parse', 'HEAD'], { encoding: 'utf8', windowsHide: true }).trim();
  if (head !== revision.commit) throw new Error('SUT revision differs from the pinned baseline');
  for (const item of baseline.files) {
    const actual = hash(await fs.readFile(path.join(root, item.path)));
    if (actual !== item.sha256 && actual !== byPath.get(item.path)) throw new Error(`SUT source changed: ${item.path}`);
  }
  return { checkedFiles: baseline.files.length, unchanged: true, revision: head, acceptedRepresentations: 'original audited worktree or exact upstream Git blob' };
}

function identity(pid) {
  if (!Number.isSafeInteger(pid) || pid < 1) return null;
  try {
    if (process.platform === 'win32') {
      const script = `$p=Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}'; if ($p) { $p | Select-Object ProcessId,CommandLine,CreationDate | ConvertTo-Json -Compress }`;
      const text = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { encoding: 'utf8', windowsHide: true, timeout: 10000 }).trim();
      return text ? JSON.parse(text) : null;
    }
    return { CommandLine: execFileSync('ps', ['-p', String(pid), '-o', 'args='], { encoding: 'utf8' }).trim() };
  } catch { return null; }
}

async function ownedState() {
  let state;
  try { state = await readJson(stateFile); } catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  const current = identity(state.pid);
  if (!current) return null;
  const expected = path.join(runtime, 'server.js').replaceAll('\\', '/').toLowerCase();
  const command = String(current.CommandLine || '').replaceAll('\\', '/').toLowerCase();
  if (state.server !== path.join(runtime, 'server.js') || !command.includes(expected)) throw new Error('PID is not the owned runtime server; refusing to control it');
  return state;
}

async function portFree() {
  return new Promise(resolve => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.listen(3000, '127.0.0.1', () => server.close(() => resolve(true)));
  });
}

async function request(method, route, body, token) {
  const headers = { 'X-Student-Id': studentId };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(baseUrl + route, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(5000) });
  const data = await response.json();
  if (!response.ok) throw new Error(`Environment support request failed: ${method} ${route}, HTTP ${response.status}`);
  return { status: response.status, data };
}

async function prepare() {
  await safeLocal();
  await verifySource();
  if (await ownedState()) throw new Error('Stop the owned runtime before prepare');
  for (const name of publicFiles) await fs.copyFile(path.join(source, name), path.join(runtime, name));
  return { runtime: path.relative(root, runtime), copiedSourceFiles: publicFiles, databaseCopiedFromSource: false };
}

async function start() {
  await safeLocal();
  const existing = await ownedState();
  if (existing) return { alreadyRunning: true, pid: existing.pid, baseUrl };
  await verifySource();
  if (!await portFree()) throw new Error('Port 3000 is occupied by another process; no process was stopped');
  for (const name of publicFiles) {
    if (hash(await fs.readFile(path.join(source, name))) !== hash(await fs.readFile(path.join(runtime, name)))) throw new Error(`Runtime source does not match original: ${name}`);
  }
  const logDir = path.join(local, 'logs');
  await fs.mkdir(logDir, { recursive: true });
  const stamp = Date.now();
  const stdout = openSync(path.join(logDir, `server-${stamp}.stdout.log`), 'a');
  const stderr = openSync(path.join(logDir, `server-${stamp}.stderr.log`), 'a');
  const child = spawn(process.execPath, [path.join(runtime, 'server.js')], { cwd: runtime, detached: true, windowsHide: true, stdio: ['ignore', stdout, stderr] });
  let exited = false;
  child.once('exit', () => { exited = true; });
  closeSync(stdout); closeSync(stderr);
  child.on('error', error => console.error('Runtime spawn failed:', error.message));
  await new Promise((resolve, reject) => { child.once('spawn', resolve); child.once('error', reject); });
  child.unref();
  const state = { pid: child.pid, server: path.join(runtime, 'server.js'), instanceId: randomUUID(), startedAt: new Date().toISOString(), baseUrl, resetOnEveryStart: true };
  await writeJson(stateFile, state);
  await fs.rm(privateFile, { force: true });
  await fs.rm(fixtureMarker, { force: true });
  for (let i = 0; i < 50; i++) {
    if (exited) throw new Error('Owned backend exited before readiness; inspect .local/logs');
    try {
      const products = await request('GET', '/api/products');
      const categories = await request('GET', '/api/categories');
      if (Array.isArray(products.data) && products.data.length >= 5 && categories.data.length >= 3) return { ...state, ready: true };
    } catch { /* database initialization may still be queued */ }
    await sleep(200);
  }
  await stop();
  throw new Error('Backend did not become ready; inspect .local/logs');
}

async function stop() {
  await safeLocal();
  const state = await ownedState();
  if (!state) return { stopped: false, reason: 'Owned server is not running' };
  process.kill(state.pid, 'SIGTERM');
  for (let i = 0; i < 10; i++) { if (!identity(state.pid)) break; await sleep(200); }
  if (identity(state.pid)) throw new Error('Owned server has not stopped');
  await fs.rm(stateFile, { force: true });
  await fs.rm(privateFile, { force: true });
  return { stopped: true, pid: state.pid };
}

async function fixtures() {
  const state = await ownedState();
  if (!state) throw new Error('Start the isolated server first');
  const password = 'Hw06User123!';
  async function login(email, pwd) {
    const { data } = await request('POST', '/api/login', { email, password: pwd });
    return { id: data.user.id, role: data.user.role, email, token: data.token };
  }
  try {
    const saved = await readJson(privateFile);
    if (saved.instanceId === state.instanceId) {
      await writePrivateEnvironment(saved);
      return { reused: true, instanceId: state.instanceId, public: saved.public };
    }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const admin = await login('admin@eshop.com', 'Admin123!');
  try {
    await fs.access(fixtureMarker);
    throw new Error('Previous fixture setup was incomplete; use env:reset');
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await writeJson(fixtureMarker, { instanceId: state.instanceId });
  for (const [name, email] of [['HW06 User A', 'hw06-a@example.test'], ['HW06 User B', 'hw06-b@example.test']]) await request('POST', '/api/register', { name, email, password });
  const userA = await login('hw06-a@example.test', password);
  const userB = await login('hw06-b@example.test', password);
  if (admin.role !== 'admin' || userA.role !== 'user' || userB.role !== 'user') throw new Error('Fixture roles do not match the required contexts');
  const { data: categories } = await request('GET', '/api/categories');
  const categoryId = categories[0].id;
  async function product(name) {
    const body = { name, price: 100000, description: 'Isolated HW06 fixture', imageUrl: '', category_id: categoryId };
    const { data } = await request('POST', '/api/products', body, admin.token);
    if (!data.id) throw new Error('Fixture creation returned no product ID');
    return { id: data.id, ...body };
  }
  const target = await product('HW06 C15 target');
  const control = await product('HW06 C15 control');
  await request('POST', '/api/cart', { id: target.id, name: target.name, price: target.price, quantity: 2 }, userA.token);
  await request('GET', '/api/users/me', undefined, userA.token);
  await request('GET', '/api/users/me', undefined, userB.token);
  const publicData = { users: { admin: { id: admin.id, role: admin.role }, userA: { id: userA.id, role: userA.role }, userB: { id: userB.id, role: userB.role } }, categoryId, targetProductId: target.id, controlProductId: control.id, cart: { owner: 'userA', productId: target.id, quantity: 2, nominalTotal: target.price * 2 }, ordersCreated: 0 };
  const saved = { instanceId: state.instanceId, admin, userA, userB, target, control, public: publicData };
  await writeJson(privateFile, saved);
  await writePrivateEnvironment(saved);
  await fs.rm(fixtureMarker, { force: true });
  return { instanceId: state.instanceId, public: publicData, privateSessionFile: '.local/fixtures.private.json' };
}

async function writePrivateEnvironment(saved) {
  const environment = await readJson(path.join(root, 'tools/postman-environment.template.json'));
  environment.name = `HW06 local private — ${saved.instanceId}`;
  const values = { baseUrl, studentId, adminToken: saved.admin.token, userAToken: saved.userA.token, userBToken: saved.userB.token, targetProductId: saved.target.id, controlProductId: saved.control.id, categoryId: saved.public.categoryId };
  for (const item of environment.values) item.value = String(values[item.key] ?? '');
  await writeJson(path.join(local, 'postman-environment.private.json'), environment);
}

async function status() {
  const state = await ownedState();
  let ready = false;
  if (state) { try { ready = Array.isArray((await request('GET', '/api/products')).data); } catch { /* report not ready */ } }
  return { running: Boolean(state), ready, pid: state?.pid ?? null, baseUrl, source: await verifySource() };
}

async function smoke() {
  if (!(await status()).ready) throw new Error('Backend is not ready');
  const { createRequire } = await import('node:module');
  const require = createRequire(path.join(root, 'package.json'));
  const newman = require('newman');
  const collection = await readJson(path.join(root, 'tools/environment-smoke.postman_collection.json'));
  const output = path.join(root, 'evidence', 'environment');
  await fs.mkdir(output, { recursive: true });
  const result = await new Promise((resolve, reject) => newman.run({ collection, envVar: [{ key: 'baseUrl', value: baseUrl }, { key: 'studentId', value: studentId }], reporters: ['cli', 'json', 'htmlextra'], reporter: { json: { export: path.join(output, 'newman-smoke.json') }, htmlextra: { export: path.join(output, 'newman-smoke.html'), title: 'HW06 phase 1 infrastructure smoke — not the final API suite' } } }, (error, summary) => error ? reject(error) : resolve(summary)));
  const failures = result.run.failures.length;
  await writeJson(path.join(output, 'smoke-summary.json'), { purpose: 'Phase 1 infrastructure only', formalHw06TestCases: 0, executedAt: new Date().toISOString(), baseUrl, studentId, requests: result.run.stats.requests.total, assertions: result.run.stats.assertions.total, failures, source: await verifySource() });
  if (failures) throw new Error(`Infrastructure smoke failed: ${failures}`);
  return { infrastructureRequests: result.run.stats.requests.total, assertions: result.run.stats.assertions.total, failures, reports: 'evidence/environment/' };
}

const actions = { prepare, start, stop, fixtures, status, smoke, 'verify-source': verifySource, reset: async () => { await stop(); await prepare(); await start(); return fixtures(); } };
const action = process.argv[2];
if (!actions[action]) { console.error('Use prepare|start|stop|fixtures|status|smoke|reset|verify-source'); process.exitCode = 2; }
else {
  try { console.log(JSON.stringify(await actions[action](), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
