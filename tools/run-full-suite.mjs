import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';

const root = process.cwd();
const args = process.argv.slice(2);
const outArgIdx = args.indexOf('--out');
const runId = Date.now() + '-' + randomUUID().slice(0, 8);
const output = outArgIdx !== -1 && args[outArgIdx + 1]
  ? path.resolve(root, args[outArgIdx + 1])
  : path.join(root, 'evidence/full-suite/runs', runId);

await fs.mkdir(output, { recursive: true });

// 1. Build unified Postman v2.1 collection merging API-A, API-B, API-C folders
const colA = JSON.parse(await fs.readFile(path.join(root, 'postman/API-A.postman_collection.json'), 'utf8'));
const colB = JSON.parse(await fs.readFile(path.join(root, 'postman/API-B.postman_collection.json'), 'utf8'));
const colC = JSON.parse(await fs.readFile(path.join(root, 'postman/API-C.postman_collection.json'), 'utf8'));

const unifiedCollection = {
  info: {
    name: 'HW06 Full Regression Suite — API-A + API-B + API-C (151 cases)',
    description: 'Unified Postman v2.1 collection combining all audited AI and HUMAN test cases for PUT /api/users/me (48), POST /api/checkout (52), and PUT /api/products/:id (51). Execute via tools/run-full-suite.mjs for per-case fixture isolation.',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  },
  event: colA.event,
  item: [
    { name: 'API-A — PUT /api/users/me (48 cases)', item: colA.item },
    { name: 'API-B — POST /api/checkout (52 cases)', item: colB.item },
    { name: 'API-C — PUT /api/products/:id (51 cases)', item: colC.item },
  ],
};
await fs.writeFile(
  path.join(root, 'postman/HW06-Full-Regression.postman_collection.json'),
  JSON.stringify(unifiedCollection, null, 2) + '\n'
);

// 2. Execute each API suite sequentially against clean isolated backend
const suites = [
  { id: 'API-A', script: 'tools/run-api-a.mjs', latestFile: 'evidence/api-a/latest-run.json' },
  { id: 'API-B', script: 'tools/run-api-b.mjs', latestFile: 'evidence/api-b/latest-run.json' },
  { id: 'API-C', script: 'tools/run-api-c.mjs', latestFile: 'evidence/api-c/latest-run.json' },
];

const perApi = [];
const totalCounts = { Pass: 0, Fail: 0, Inconclusive: 0, Blocked: 0 };
const startedAt = new Date().toISOString();

for (const s of suites) {
  console.log(`\n=== Running ${s.id} (${s.script}) ===`);
  // Ensure fresh clean backend before each API suite so state never leaks across APIs
  try {
    execFileSync(process.execPath, [path.join(root, 'tools/api-environment.mjs'), 'stop'], { cwd: root, stdio: 'ignore' });
  } catch { /* ok if already stopped */ }
  execFileSync(process.execPath, [path.join(root, 'tools/api-environment.mjs'), 'start'], { cwd: root, stdio: 'inherit' });

  let exitCode = 0;
  try {
    execFileSync(process.execPath, [path.join(root, s.script)], { cwd: root, stdio: 'inherit' });
  } catch (err) {
    exitCode = err.status ?? 1;
  }

  const latest = JSON.parse(await fs.readFile(path.join(root, s.latestFile), 'utf8'));
  const apiSummary = JSON.parse(await fs.readFile(path.join(root, latest.path, 'summary.json'), 'utf8'));
  for (const k of ['Pass', 'Fail', 'Inconclusive', 'Blocked']) {
    totalCounts[k] += apiSummary.counts[k] || 0;
  }
  perApi.push({
    api: s.id,
    runId: latest.runId,
    reportPath: latest.path,
    exitCode,
    totalCases: apiSummary.scope.length,
    counts: apiSummary.counts,
  });
}

const finishedAt = new Date().toISOString();
const totalCases = perApi.reduce((acc, x) => acc + x.totalCases, 0);

const summary = {
  runId,
  startedAt,
  finishedAt,
  baseUrl: 'http://127.0.0.1:3000',
  studentId: '23120355',
  sourceRevision: '85af3ba875c88283615e22cb108f13e2fccaf0e9',
  totalCases,
  counts: totalCounts,
  apis: perApi,
  caseCounting: 'One canonical case ID per test case across API-A (48) + API-B (52) + API-C (51) = 151.',
  isolation: 'Fresh backend restart between APIs and fresh disposable fixtures per case; SUT unchanged.',
  credentialRedaction: true,
};

await fs.writeFile(path.join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const html =
  '<!doctype html><meta charset="utf-8"><title>HW06 Full Regression Suite — 151 Cases</title>' +
  '<style>body{font:16px system-ui;max-width:1100px;margin:40px auto}td,th{padding:8px 12px;border:1px solid #ccc;text-align:left}table{border-collapse:collapse;width:100%}</style>' +
  '<h1>HW06 Full Regression Suite (API-A + API-B + API-C)</h1>' +
  `<p><strong>Run ID:</strong> ${esc(runId)} | <strong>Total Cases:</strong> ${totalCases} | <strong>Counts:</strong> ${esc(JSON.stringify(totalCounts))}</p>` +
  '<p>Executed on original SUT <code>85af3ba</code> with fresh fixtures and redacted credentials. Real SUT bugs are preserved as Fail.</p>' +
  '<table><tr><th>API</th><th>Cases</th><th>Pass</th><th>Fail</th><th>Inconclusive</th><th>Blocked</th><th>Run ID</th></tr>' +
  perApi
    .map(
      (a) =>
        `<tr><td>${a.api}</td><td>${a.totalCases}</td><td>${a.counts.Pass}</td><td>${a.counts.Fail}</td><td>${a.counts.Inconclusive}</td><td>${a.counts.Blocked}</td><td>${esc(a.runId)}</td></tr>`
    )
    .join('') +
  `<tr><th>TOTAL</th><th>${totalCases}</th><th>${totalCounts.Pass}</th><th>${totalCounts.Fail}</th><th>${totalCounts.Inconclusive}</th><th>${totalCounts.Blocked}</th><th>—</th></tr>` +
  '</table>';
await fs.writeFile(path.join(output, 'index.html'), html);

await fs.mkdir(path.join(root, 'evidence/full-suite'), { recursive: true });
await fs.writeFile(
  path.join(root, 'evidence/full-suite/latest-run.json'),
  JSON.stringify(
    {
      runId,
      path: path.relative(root, output).replaceAll('\\', '/'),
      totalCases,
      counts: totalCounts,
      apis: perApi.map((a) => ({ api: a.api, runId: a.runId, reportPath: a.reportPath, counts: a.counts })),
    },
    null,
    2
  ) + '\n'
);

if (process.env.GITHUB_OUTPUT) {
  await fs.appendFile(process.env.GITHUB_OUTPUT, `report_path=${path.relative(root, output).replaceAll('\\', '/')}\n`);
  await fs.appendFile(process.env.GITHUB_OUTPUT, `api_a_path=${perApi[0].reportPath}\n`);
  await fs.appendFile(process.env.GITHUB_OUTPUT, `api_b_path=${perApi[1].reportPath}\n`);
  await fs.appendFile(process.env.GITHUB_OUTPUT, `api_c_path=${perApi[2].reportPath}\n`);
}

console.log('\n=== FULL REGRESSION SUITE SUMMARY ===');
console.log(JSON.stringify({ runId, totalCases, counts: totalCounts }, null, 2));
if (totalCounts.Fail || totalCounts.Blocked) process.exitCode = 1;
