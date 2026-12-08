import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const newman = require('newman');
const baseUrl = 'http://127.0.0.1:3000';
const studentId = '23120355';

const login = await (
  await fetch(baseUrl + '/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Student-Id': studentId },
    body: JSON.stringify({ email: 'admin@eshop.com', password: 'Admin123!' }),
  })
).json();

const created = await (
  await fetch(baseUrl + '/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Student-Id': studentId, Authorization: 'Bearer ' + login.token },
    body: JSON.stringify({ name: 'DD Target', price: 100000, description: 'Init', imageUrl: 'https://example.test/init.png', category_id: 1 }),
  })
).json();

const outDir = path.join(root, 'evidence/full-suite/data-driven');
const privHtml = path.join(root, '.local/data-driven-price-bva.html');
await fs.mkdir(outDir, { recursive: true });

const consoleLines = [];
const summary = await new Promise((resolve, reject) => {
  const emitter = newman.run(
    {
      collection: path.join(root, 'postman/API-C-DataDriven-PriceBVA.postman_collection.json'),
      iterationData: path.join(root, 'postman/data/api-c-price-bva.json'),
      envVar: [
        { key: 'baseUrl', value: baseUrl },
        { key: 'studentId', value: studentId },
        { key: 'adminToken', value: login.token },
        { key: 'targetId', value: String(created.id) },
      ],
      reporters: ['htmlextra'],
      reporter: {
        htmlextra: {
          export: privHtml,
          skipSensitiveData: true,
          title: 'HW06 Data-Driven Demo — API-C Price BVA (C-011..C-014)',
        },
      },
    },
    (err, res) => (err ? reject(err) : resolve(res))
  );
  emitter.on('console', (_, a) => {
    consoleLines.push(a.messages.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
  });
});

// Cleanup
await fetch(baseUrl + '/api/products/' + created.id, {
  method: 'DELETE',
  headers: { 'X-Student-Id': studentId, Authorization: 'Bearer ' + login.token },
});

const redact = (t) =>
  String(t)
    .split(login.token)
    .join('[REDACTED]')
    .replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*/g, '[REDACTED_JWT]');

await fs.writeFile(path.join(outDir, 'price-bva-report.html'), redact(await fs.readFile(privHtml, 'utf8')));
await fs.writeFile(path.join(outDir, 'console.txt'), redact(consoleLines.join('\n')) + '\n');

const report = {
  purpose: 'Data-driven Newman iterationData demonstration reusing canonical cases C-011..C-014 (not counted as extra cases beyond 151).',
  dataFile: 'postman/data/api-c-price-bva.json',
  collection: 'postman/API-C-DataDriven-PriceBVA.postman_collection.json',
  iterations: summary.run.stats.iterations.total,
  requests: summary.run.stats.requests.total,
  assertions: summary.run.stats.assertions.total,
  failedAssertions: summary.run.stats.assertions.failed,
  failures: summary.run.failures.map((f) => ({ test: f.error?.test, message: f.error?.message })),
};
await fs.writeFile(path.join(outDir, 'summary.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
