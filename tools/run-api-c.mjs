import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const newman = require('newman');
const backendRequire = createRequire(path.join(root, '.local/sut/backend/package.json'));
const jwt = backendRequire('jsonwebtoken');

const args = process.argv.slice(2);
const selected = args.includes('--ids') ? args[args.indexOf('--ids') + 1].split(',') : null;
const suite = JSON.parse(await fs.readFile('api-tests/API-C/test-cases.json', 'utf8'));
const cases = selected
  ? selected.map((id) => {
      const c = suite.find((x) => x.id === id);
      if (!c) throw new Error('Unknown case ' + id);
      return c;
    })
  : suite;

const runId = Date.now() + '-' + randomUUID().slice(0, 8);
const baseUrl = 'http://127.0.0.1:3000';
const studentId = '23120355';
const output = path.join(root, 'evidence/api-c/runs', runId);
const privateOutput = path.join(root, '.local/api-c-reports', runId);
await fs.mkdir(output, { recursive: true });
await fs.mkdir(privateOutput, { recursive: true });

const secrets = new Set();
const result = [];

const signingSource = await fs.readFile('.local/sut/backend/server.js', 'utf8');
if (signingSource !== (await fs.readFile('eshop-sut/backend/server.js', 'utf8'))) {
  throw new Error('Runtime source differs from pinned original SUT');
}
const signingKey = signingSource.match(/const\s+SECRET_KEY\s*=\s*(['"])([^'"\r\n\\]+)\1\s*;/)?.[2];
if (!signingKey) throw new Error('Unsupported fixture key configuration');
secrets.add(signingKey);

function redact(value) {
  let text = typeof value === 'string' ? value : JSON.stringify(value);
  for (const secret of secrets) if (secret) text = text.split(secret).join('[REDACTED]');
  text = text.replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*/g, '[REDACTED_JWT]');
  return text;
}

function cleanBody(raw) {
  try {
    const b = JSON.parse(raw);
    const clean = (x) => {
      if (!x || typeof x !== 'object') return x;
      if (Array.isArray(x)) return x.map(clean);
      const copy = {};
      for (const k of Object.keys(x)) {
        if (/password|token|secret/i.test(k) && x[k] !== null) copy[k] = '[REDACTED]';
        else copy[k] = clean(x[k]);
      }
      return copy;
    };
    return JSON.stringify(clean(b));
  } catch {
    return redact(raw);
  }
}

async function api(method, url, body, token, trace, allowError = false) {
  const headers = { 'X-Student-Id': studentId };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(baseUrl + url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const raw = await response.text();
  trace.push({ phase: 'fixture', method, url: baseUrl + url, studentId, status: response.status, body: cleanBody(raw) });
  let data = null;
  try { data = JSON.parse(raw); } catch { data = raw; }
  if (!allowError && !response.ok) throw new Error(`Fixture failed ${method} ${url} status ${response.status}`);
  return { status: response.status, data };
}

const pre = [
  "pm.request.headers.upsert({key:'X-Student-Id',value:pm.environment.get('studentId')});",
  "console.log('X-Student-Id:',pm.request.headers.get('X-Student-Id'));",
];

function makeReq(name, method, url, authKey, body, tests = []) {
  const header = [{ key: 'X-Student-Id', value: '{{studentId}}' }];
  if (body !== undefined) header.push({ key: 'Content-Type', value: 'application/json' });
  if (authKey === 'MALFORMED') header.push({ key: 'Authorization', value: 'Bearer ' });
  else if (authKey && authKey !== 'NONE') header.push({ key: 'Authorization', value: `Bearer {{${authKey}}}` });
  return {
    name,
    request: {
      method,
      header,
      url: '{{baseUrl}}' + url,
      ...(body === undefined ? {} : { body: { mode: 'raw', raw: JSON.stringify(body), options: { raw: { language: 'json' } } } }),
    },
    event: tests.length ? [{ listen: 'test', script: { type: 'text/javascript', exec: tests } }] : [],
  };
}

// Helpers for Postman test scripts
const assert2xx = (label) => `
  pm.test(${JSON.stringify(label)}, () => {
    pm.expect(pm.response.code, 'HTTP 2xx').to.be.at.least(200);
    pm.expect(pm.response.code, 'HTTP <300').to.be.below(300);
  });
`;
const assert4xxErr = (label) => `
  pm.test(${JSON.stringify(label)}, () => {
    pm.expect(pm.response.code, 'HTTP 4xx client rejection').to.be.at.least(400);
    pm.expect(pm.response.code, 'Must not be 5xx').to.be.below(500);
    pm.expect(pm.response.text().trim().length > 0, 'Non-empty error response').to.eql(true);
  });
`;
const assertProductMatches = (label, expectedObj) => `
  pm.test(${JSON.stringify(label)}, () => {
    const p = pm.response.json();
    const exp = ${JSON.stringify(expectedObj)};
    pm.expect(p.name, 'name').to.eql(exp.name);
    pm.expect(Number(p.price), 'numeric price').to.eql(Number(exp.price));
    pm.expect(p.description, 'description').to.eql(exp.description);
    pm.expect(p.imageUrl, 'imageUrl').to.eql(exp.imageUrl);
    pm.expect(Number(p.category_id), 'category_id').to.eql(Number(exp.category_id));
  });
`;
const assertMatchesEnvJson = (label, envKey) => `
  pm.test(${JSON.stringify(label)}, () => {
    const p = pm.response.json();
    const exp = JSON.parse(pm.environment.get(${JSON.stringify(envKey)}));
    pm.expect(p.name, 'name').to.eql(exp.name);
    pm.expect(Number(p.price), 'numeric price').to.eql(Number(exp.price));
    pm.expect(p.description, 'description').to.eql(exp.description);
    pm.expect(p.imageUrl, 'imageUrl').to.eql(exp.imageUrl);
    pm.expect(Number(p.category_id), 'category_id').to.eql(Number(exp.category_id));
  });
`;

function buildItemsForCase(c, ctx) {
  const items = [];
  const nominal = {
    name: 'Điện thoại HW06 C-Updated',
    price: 150000,
    description: 'Mô tả cập nhật hợp lệ',
    imageUrl: 'https://example.test/img-updated.png',
    category_id: ctx.cat2,
  };
  const v1 = { name: 'SP Sequence V1', price: 110000, description: 'Bản 1', imageUrl: 'https://example.test/v1.png', category_id: ctx.cat1 };
  const v2 = { name: 'SP Sequence V2', price: 220000, description: 'Bản 2', imageUrl: 'https://example.test/v2.png', category_id: ctx.cat2 };

  const validBodyMap = {
    'C-001': nominal,
    'C-002': { ...nominal, name: 'A' },
    'C-003': { ...nominal, name: 'N'.repeat(255) },
    'C-014': { ...nominal, price: 1 },
  };
  if (validBodyMap[c.id]) {
    const b = validBodyMap[c.id];
    items.push(
      makeReq(`${c.id}-put`, 'PUT', '/api/products/{{targetId}}', 'adminToken', b, [assert2xx(`${c.id} ${c.id}-AS1 PUT 2xx`)]),
      makeReq(`${c.id}-get-target`, 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches(`${c.id} ${c.id}-AS2 target updated accurately`, b)]),
      makeReq(`${c.id}-get-control`, 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS3 control unchanged`, 'baselineControl')])
    );
  } else if (['C-004', 'C-005', 'C-007', 'C-008', 'C-011', 'C-012', 'C-013', 'C-016', 'C-017', 'C-018', 'C-020', 'C-021', 'C-022', 'C-023', 'C-045', 'C-046', 'C-047'].includes(c.id)) {
    const invMap = {
      'C-004': { ...nominal, name: 'N'.repeat(256) },
      'C-005': { ...nominal, name: '' },
      'C-007': { price: 150000, description: 'Mô tả', imageUrl: 'https://example.test/a.png', category_id: ctx.cat2 },
      'C-008': { ...nominal, name: null },
      'C-011': { ...nominal, price: 0 },
      'C-012': { ...nominal, price: -1 },
      'C-013': { ...nominal, price: -100000 },
      'C-016': { name: 'SP thiếu giá', description: 'Mô tả', imageUrl: 'https://example.test/a.png', category_id: ctx.cat2 },
      'C-017': { ...nominal, price: null },
      'C-018': { ...nominal, price: 'abc' },
      'C-020': { ...nominal, category_id: ctx.invalidCatId },
      'C-021': { ...nominal, category_id: 0 },
      'C-022': { name: 'SP thiếu DM', price: 150000, description: 'Mô tả', imageUrl: 'https://example.test/a.png' },
      'C-023': { ...nominal, category_id: null },
      'C-045': { ...nominal, category_id: -1 },
      'C-046': { ...nominal, category_id: 'abc' },
      'C-047': {},
    };
    items.push(
      makeReq(`${c.id}-put`, 'PUT', '/api/products/{{targetId}}', 'adminToken', invMap[c.id], [assert4xxErr(`${c.id} ${c.id}-AS1 reject FR-15 violation 4xx`)]),
      makeReq(`${c.id}-get-target`, 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS2 target unchanged`, 'baselineTarget')]),
      makeReq(`${c.id}-get-control`, 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS3 control unchanged`, 'baselineControl')])
    );
  } else if (c.id === 'C-006' || c.id === 'C-009' || c.id === 'C-024' || c.id === 'C-024B' || c.id === 'C-026' || c.id === 'C-037') {
    const probeMap = {
      'C-006': { ...nominal, name: '   ' },
      'C-009': { ...nominal, name: 12345 },
      'C-024': { ...nominal, description: '' },
      'C-024B': { ...nominal, imageUrl: '' },
      'C-026': { ...nominal, imageUrl: 'not-a-valid-url' },
      'C-037': { ...nominal, name: '<script>alert("hw06")</script>', description: '<img src=x onerror=alert(1)>' },
    };
    items.push(
      makeReq(`${c.id}-put`, 'PUT', '/api/products/{{targetId}}', 'adminToken', probeMap[c.id]),
      makeReq(`${c.id}-get-target`, 'GET', '/api/products/{{targetId}}', 'NONE'),
      makeReq(`${c.id}-get-control`, 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS2 control unchanged`, 'baselineControl')])
    );
  } else if (c.id === 'C-010') {
    const uName = 'Sản phẩm tiếng Việt '.repeat(12) + 'Á'.repeat(15);
    items.push(
      makeReq('C-010-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', { ...nominal, name: uName }),
      makeReq('C-010-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [
        `pm.test('C-010 C-010-AS3 accepts and stores 255 Unicode chars', () => { pm.expect(pm.response.json().name).to.eql(${JSON.stringify(uName)}); });`,
      ]),
      makeReq('C-010-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-010 C-010-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-015') {
    items.push(
      makeReq('C-015-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', { ...nominal, price: 0.01 }, [
        `pm.environment.set('putCode', String(pm.response.code));`,
      ]),
      makeReq('C-015-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [
        `pm.test('C-015 C-015-AS3 positive decimal 0.01 stored accurately if accepted', () => {
          const code = Number(pm.environment.get('putCode'));
          if (code >= 200 && code < 300) pm.expect(Number(pm.response.json().price)).to.eql(0.01);
        });`,
      ]),
      makeReq('C-015-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-015 C-015-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-019') {
    items.push(
      makeReq('C-019-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', { ...nominal, price: '150000' }, [
        `pm.environment.set('putCode', String(pm.response.code));`,
      ]),
      makeReq('C-019-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [
        `pm.test('C-019 C-019-AS3 numeric string stored accurately if accepted', () => {
          const code = Number(pm.environment.get('putCode'));
          if (code >= 200 && code < 300) pm.expect(Number(pm.response.json().price)).to.eql(150000);
        });`,
      ]),
      makeReq('C-019-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-019 C-019-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-025') {
    items.push(
      makeReq('C-025-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', { name: 'SP Partial', price: 150000, category_id: ctx.cat2 }, [
        `pm.environment.set('putCode', String(pm.response.code));`,
      ]),
      makeReq('C-025-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [
        `pm.test('C-025 C-025-AS3 required fields updated if partial accepted', () => {
          const code = Number(pm.environment.get('putCode'));
          if (code >= 200 && code < 300) {
            const p = pm.response.json();
            pm.expect(p.name).to.eql('SP Partial');
            pm.expect(Number(p.price)).to.eql(150000);
            pm.expect(Number(p.category_id)).to.eql(${JSON.stringify(ctx.cat2)});
          }
        });`,
      ]),
      makeReq('C-025-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-025 C-025-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-027' || c.id === 'C-028') {
    const badPath = c.id === 'C-027' ? '999999' : 'abc';
    items.push(
      makeReq(`${c.id}-list-before`, 'GET', '/api/products', 'NONE', undefined, [
        `pm.environment.set('productsBeforeCount', String(pm.response.json().length));`,
      ]),
      makeReq(`${c.id}-put`, 'PUT', `/api/products/${badPath}`, 'adminToken', nominal),
      makeReq(`${c.id}-get-target`, 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS2 target unchanged`, 'baselineTarget')]),
      makeReq(`${c.id}-get-control`, 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS3 control unchanged`, 'baselineControl')]),
      makeReq(`${c.id}-list-after`, 'GET', '/api/products', 'NONE', undefined, [
        `pm.test('${c.id} ${c.id}-AS4 no unintended product created', () => {
          pm.expect(pm.response.json().length).to.eql(Number(pm.environment.get('productsBeforeCount')));
        });`,
      ])
    );
  } else if (['C-029', 'C-030', 'C-031', 'C-032', 'C-033', 'C-034', 'C-049'].includes(c.id)) {
    const authMap = {
      'C-029': 'NONE',
      'C-030': 'MALFORMED',
      'C-031': 'adminBadSig',
      'C-032': 'userTamperedRole',
      'C-033': 'adminExpired',
      'C-034': 'userToken',
      'C-049': 'userToken',
    };
    const body = c.id === 'C-049' ? { ...nominal, role: 'admin' } : nominal;
    items.push(
      makeReq(`${c.id}-put`, 'PUT', '/api/products/{{targetId}}', authMap[c.id], body, [assert4xxErr(`${c.id} ${c.id}-AS1 auth/role denied 4xx`)]),
      makeReq(`${c.id}-get-target`, 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS2 target unchanged`, 'baselineTarget')]),
      makeReq(`${c.id}-get-control`, 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson(`${c.id} ${c.id}-AS3 control unchanged`, 'baselineControl')])
    );
  } else if (c.id === 'C-035') {
    const body = { ...nominal, id: ctx.controlId };
    items.push(
      makeReq('C-035-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', body, [`pm.environment.set('putCode', String(pm.response.code));`]),
      makeReq('C-035-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [
        `pm.test('C-035 C-035-AS2 target id unchanged and updated if 2xx', () => {
          const p = pm.response.json();
          pm.expect(Number(p.id)).to.eql(Number(pm.environment.get('targetId')));
          if (Number(pm.environment.get('putCode')) >= 200 && Number(pm.environment.get('putCode')) < 300) {
            pm.expect(p.name).to.eql(${JSON.stringify(nominal.name)});
          }
        });`,
      ]),
      makeReq('C-035-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-035 C-035-AS1 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-036') {
    const body = { ...nominal, name: "SP' OR '1'='1 --", description: "Desc'; --" };
    items.push(
      makeReq('C-036-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', body, [
        `pm.test('C-036 C-036-AS1 no SQL syntax error or 5xx', () => {
          pm.expect(pm.response.code).to.be.below(500);
          pm.expect(pm.response.text()).to.not.match(/SQLITE_ERROR|syntax error/i);
        });`,
      ]),
      makeReq('C-036-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-036 C-036-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-038') {
    items.push(
      makeReq('C-038-put1', 'PUT', '/api/products/{{targetId}}', 'adminToken', v1),
      makeReq('C-038-g1', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-038 C-038-AS1 target equals v1', v1)]),
      makeReq('C-038-put2', 'PUT', '/api/products/{{targetId}}', 'adminToken', v2),
      makeReq('C-038-g2', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-038 C-038-AS2 target equals v2', v2)]),
      makeReq('C-038-ctrl', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-038 C-038-AS3 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-039') {
    items.push(
      makeReq('C-039-inv', 'PUT', '/api/products/{{targetId}}', 'adminToken', { ...nominal, price: -1 }, [assert4xxErr('C-039 C-039-AS1 invalid price rejected 4xx')]),
      makeReq('C-039-g1', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertMatchesEnvJson('C-039 C-039-AS2 target unchanged after invalid', 'baselineTarget')]),
      makeReq('C-039-val', 'PUT', '/api/products/{{targetId}}', 'adminToken', v1),
      makeReq('C-039-g2', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-039 C-039-AS3 recovery update v1 succeeds', v1)]),
      makeReq('C-039-ctrl', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-039 C-039-AS4 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-040') {
    items.push(
      makeReq('C-040-put1', 'PUT', '/api/products/{{targetId}}', 'adminToken', v1),
      makeReq('C-040-g1', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-040 C-040-AS0 after PUT 1 equals v1', v1)]),
      makeReq('C-040-put2', 'PUT', '/api/products/{{targetId}}', 'adminToken', v1),
      makeReq('C-040-g', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-040 C-040-AS1 after PUT 2 equals v1', v1)]),
      makeReq('C-040-ctrl', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-040 C-040-AS2 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-041') {
    items.push(
      makeReq('C-041-verify-deleted', 'GET', '/api/products', 'NONE', undefined, [
        `pm.test('C-041 C-041-AS0 deleted target absent before PUT', () => {
          const ids = pm.response.json().map(p => Number(p.id));
          pm.expect(ids).to.not.include(Number(pm.environment.get('targetId')));
        });`,
      ]),
      makeReq('C-041-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', nominal),
      makeReq('C-041-list', 'GET', '/api/products', 'NONE', undefined, [
        `pm.test('C-041 C-041-AS2 deleted target not resurrected after PUT', () => {
          const ids = pm.response.json().map(p => Number(p.id));
          pm.expect(ids).to.not.include(Number(pm.environment.get('targetId')));
        });`,
      ]),
      makeReq('C-041-ctrl', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-041 C-041-AS3 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-042') {
    items.push(makeReq('C-042-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', nominal));
  } else if (c.id === 'C-043') {
    items.push(makeReq('C-043-put', 'PUT', '/api/products/{{targetId}}', 'NONE', nominal, [assert4xxErr('C-043 C-043-AS2 missing JWT rejected 4xx per SEC-02')]));
  } else if (c.id === 'C-044') {
    items.push(
      makeReq('C-044-get-odd', 'GET', '/api/products/{{oddId}}', 'NONE', undefined, [
        `const p = pm.response.json(); pm.environment.set('oddPriceType', typeof p.price); pm.environment.set('oddPriceNum', String(Number(p.price)));`,
      ]),
      makeReq('C-044-get-even', 'GET', '/api/products/{{evenId}}', 'NONE', undefined, [
        `pm.test('C-044 C-044-AS2 price typeof consistent between odd and even IDs and numeric value == 150000', () => {
          const p = pm.response.json();
          pm.expect(Number(pm.environment.get('oddPriceNum')), 'odd numeric price').to.eql(150000);
          pm.expect(Number(p.price), 'even numeric price').to.eql(150000);
          pm.expect(typeof p.price, 'typeof even price vs odd price').to.eql(pm.environment.get('oddPriceType'));
        });`,
      ])
    );
  } else if (c.id === 'C-048') {
    items.push(
      makeReq('C-048-verify-cat-deleted', 'GET', '/api/categories', 'NONE', undefined, [
        `pm.test('C-048 C-048-AS0 deleted category absent before PUT', () => {
          const ids = pm.response.json().map(x => Number(x.id));
          pm.expect(ids).to.not.include(Number(pm.environment.get('deletedCatId')));
        });`,
      ]),
      makeReq('C-048-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', { ...nominal, category_id: ctx.deletedCatId }, [
        assert4xxErr('C-048 C-048-AS1 reject deleted category_id 4xx'),
      ]),
      makeReq('C-048-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertMatchesEnvJson('C-048 C-048-AS2 target unchanged', 'baselineTarget')]),
      makeReq('C-048-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-048 C-048-AS3 control unchanged', 'baselineControl')])
    );
  } else if (c.id === 'C-050') {
    const body = { ...ctx.baselineTargetObj, price: 275000 };
    items.push(
      makeReq('C-050-put', 'PUT', '/api/products/{{targetId}}', 'adminToken', body, [assert2xx('C-050 C-050-AS1 PUT 2xx')]),
      makeReq('C-050-get-target', 'GET', '/api/products/{{targetId}}', 'NONE', undefined, [assertProductMatches('C-050 C-050-AS2 only price changed, other 4 fields unchanged', body)]),
      makeReq('C-050-get-control', 'GET', '/api/products/{{controlId}}', 'NONE', undefined, [assertMatchesEnvJson('C-050 C-050-AS3 control unchanged', 'baselineControl')])
    );
  } else {
    throw new Error('Unhandled case ' + c.id);
  }

  return {
    info: { name: `HW06 API-C ${c.id}`, schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json' },
    event: [{ listen: 'prerequest', script: { type: 'text/javascript', exec: pre } }],
    item: items,
  };
}

// Export canonical Postman v2.1 collection template for all 51 cases
const tplCtx = {
  cat1: 1,
  cat2: 2,
  invalidCatId: 99999,
  controlId: '{{controlId}}',
  deletedCatId: '{{deletedCatId}}',
  baselineTargetObj: { name: 'Target Baseline', price: 100000, description: 'Baseline desc', imageUrl: 'https://example.test/base.png', category_id: 1 },
};
const fullTemplate = {
  info: { name: 'HW06 API-C — isolated folder execution (51 cases)', schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json' },
  event: [{ listen: 'prerequest', script: { type: 'text/javascript', exec: pre } }],
  item: suite.map((c) => ({ name: c.id, item: buildItemsForCase(c, tplCtx).item })),
};
await fs.mkdir('postman', { recursive: true });
await fs.writeFile('postman/API-C.postman_collection.json', JSON.stringify(fullTemplate, null, 2) + '\n');

// Setup global admin + categories (with auto-restart helper if a SUT bug crashes the server!)
let adminToken, adminExpired, adminBadSig, cat1, cat2, invalidCatId;

async function ensureBackendAlive() {
  try {
    const res = await fetch(baseUrl + '/api/products', { headers: { 'X-Student-Id': studentId }, signal: AbortSignal.timeout(2000) });
    if (res.ok && adminToken) return false;
  } catch { /* server crashed or stopped — restart isolated runtime */ }
  execFileSync(process.execPath, [path.join(root, 'tools/api-environment.mjs'), 'start'], { cwd: root, stdio: 'ignore' });
  const globalTrace = [];
  const adminLogin = await api('POST', '/api/login', { email: 'admin@eshop.com', password: 'Admin123!' }, null, globalTrace);
  adminToken = adminLogin.data.token;
  secrets.add(adminToken);
  const catsResp = await api('GET', '/api/categories', undefined, null, globalTrace);
  const cats = catsResp.data;
  if (cats.length < 2) throw new Error('Need at least 2 categories');
  cat1 = Number(cats[0].id);
  cat2 = Number(cats[1].id);
  invalidCatId = Math.max(...cats.map((x) => Number(x.id))) + 9999;
  const adminPayload = jwt.verify(adminToken, signingKey, { ignoreExpiration: true });
  adminExpired = jwt.sign(
    { ...adminPayload, iat: Math.floor(Date.now() / 1000) - 3600, exp: Math.floor(Date.now() / 1000) - 60 },
    signingKey
  );
  const aParts = adminToken.split('.');
  adminBadSig = aParts[0] + '.' + aParts[1] + '.' + (aParts[2][0] === 'a' ? 'b' : 'a') + aParts[2].slice(1);
  secrets.add(adminExpired);
  secrets.add(adminBadSig);
  return true;
}

await ensureBackendAlive();

for (const c of cases) {
  const trace = [];
  const consoleLines = [];
  const startedAt = new Date().toISOString();
  const createdProductIds = [];
  try {
    await ensureBackendAlive();
    // Disposable User A (role=user)
    const password = 'T!' + randomUUID() + 'c1';
    secrets.add(password);
    const email = `${runId}-${c.id.toLowerCase()}-user@example.test`;
    await api('POST', '/api/register', { name: `HW06 ${c.id} User`, email, password }, null, trace);
    const uLogin = await api('POST', '/api/login', { email, password }, null, trace);
    const userToken = uLogin.data.token;
    secrets.add(userToken);
    const uPayload = jwt.verify(userToken, signingKey, { ignoreExpiration: true });
    const uParts = userToken.split('.');
    const userTamperedRole = uParts[0] + '.' + Buffer.from(JSON.stringify({ ...uPayload, role: 'admin' })).toString('base64url') + '.' + uParts[2];
    secrets.add(userTamperedRole);

    // Create disposable target and control products
    const baselineTargetObj = {
      name: `HW06 ${c.id} Target Baseline`,
      price: 100000,
      description: `Target baseline ${c.id}`,
      imageUrl: 'https://example.test/target-base.png',
      category_id: cat1,
    };
    const baselineControlObj = {
      name: `HW06 ${c.id} Control Baseline`,
      price: 200000,
      description: `Control baseline ${c.id}`,
      imageUrl: 'https://example.test/control-base.png',
      category_id: cat1,
    };

    const pTarget = await api('POST', '/api/products', baselineTargetObj, adminToken, trace);
    const pControl = await api('POST', '/api/products', baselineControlObj, adminToken, trace);
    const targetId = Number(pTarget.data.id);
    const controlId = Number(pControl.data.id);
    createdProductIds.push(targetId, controlId);

    let oddId = targetId % 2 !== 0 ? targetId : controlId;
    let evenId = targetId % 2 === 0 ? targetId : controlId;

    if (c.id === 'C-044') {
      // Ensure both odd and even updated to exact 150000
      if (oddId === evenId) {
        const extra = await api('POST', '/api/products', baselineTargetObj, adminToken, trace);
        const exId = Number(extra.data.id);
        createdProductIds.push(exId);
        if (exId % 2 === 0) evenId = exId;
        else oddId = exId;
      }
      await api('PUT', `/api/products/${oddId}`, { ...baselineTargetObj, price: 150000 }, adminToken, trace);
      await api('PUT', `/api/products/${evenId}`, { ...baselineTargetObj, price: 150000 }, adminToken, trace);
    }

    if (c.id === 'C-041') {
      await api('DELETE', `/api/products/${targetId}`, undefined, adminToken, trace);
    }

    let deletedCatId = 0;
    if (c.id === 'C-048') {
      const catCreate = await api('POST', '/api/categories', { name: `TempCat ${runId}` }, adminToken, trace);
      deletedCatId = Number(catCreate.data.id);
      await api('DELETE', `/api/categories/${deletedCatId}`, undefined, adminToken, trace);
    }

    const ctx = { cat1, cat2, invalidCatId, controlId, deletedCatId, baselineTargetObj };
    const collection = buildItemsForCase(c, ctx);

    const envValues = {
      baseUrl,
      studentId,
      adminToken,
      userToken,
      adminBadSig,
      adminExpired,
      userTamperedRole,
      targetId: String(targetId),
      controlId: String(controlId),
      oddId: String(oddId),
      evenId: String(evenId),
      deletedCatId: String(deletedCatId),
      baselineTarget: JSON.stringify(baselineTargetObj),
      baselineControl: JSON.stringify(baselineControlObj),
    };

    const privatePostman = path.join(root, '.local/api-c-postman', runId);
    await fs.mkdir(privatePostman, { recursive: true });
    await fs.writeFile(path.join(privatePostman, c.id + '.collection.json'), JSON.stringify(collection, null, 2) + '\n');
    await fs.writeFile(
      path.join(privatePostman, c.id + '.environment.json'),
      JSON.stringify({ name: 'HW06 private ' + c.id, values: Object.entries(envValues).map(([key, value]) => ({ key, value, enabled: true })) }, null, 2) + '\n'
    );

    const nativeHtml = path.join(privateOutput, c.id + '.html');
    const summary = await new Promise((resolve, reject) => {
      const emitter = newman.run(
        {
          collection,
          envVar: Object.entries(envValues).map(([key, value]) => ({ key, value })),
          reporters: ['htmlextra'],
          reporter: { htmlextra: { export: nativeHtml, skipSensitiveData: true, title: `HW06 ${c.id} — credential-redacted native Newman report` } },
          timeoutRequest: 10000,
        },
        (err, res) => (err ? reject(err) : resolve(res))
      );
      emitter.on('console', (_, a) => {
        consoleLines.push(a.messages.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
      });
    });

    // Cleanup disposable products so DB stays tidy (ignore if SUT crashed during the test!)
    let serverCrashedDuringCase = false;
    for (const pid of createdProductIds) {
      try {
        await api('DELETE', `/api/products/${pid}`, undefined, adminToken, trace, true);
      } catch {
        serverCrashedDuringCase = true;
      }
    }

    const failures = summary.run.failures.map((f) => ({ source: f.source?.name, test: f.error?.test || f.error?.name, message: f.error?.message }));
    const setupFailed = failures.some((f) => (f.test || '').startsWith('SETUP'));
    const assertions = summary.run.executions.flatMap((x) => (x.assertions || []).map((a) => ({ request: x.item.name, name: a.assertion, passed: !a.error, error: a.error?.message })));
    const actual = summary.run.executions.map((x) => ({
      name: x.item.name,
      method: x.request.method,
      url: x.request.url.toString(),
      studentId: x.request.headers.get('X-Student-Id'),
      status: x.response?.code ?? null,
      responseTime: x.response?.responseTime ?? null,
      body: cleanBody(x.response?.stream?.toString() || ''),
      assertions: (x.assertions || []).map((a) => ({ name: a.assertion, passed: !a.error, error: a.error?.message })),
    }));

    const noOracle = c.assertions.every((a) => a.expected === null);
    const status = setupFailed ? 'Blocked' : (failures.length || serverCrashedDuringCase) ? 'Fail' : noOracle || c.readiness === 'NEEDS_CLARIFICATION' ? 'Inconclusive' : 'Pass';

    const record = {
      id: c.id,
      origin: c.origin,
      humanVerdict: c.human_review.verdict,
      readiness: c.readiness,
      status,
      serverCrashedDuringCase,
      startedAt,
      finishedAt: new Date().toISOString(),
      failures,
      assertions,
      trace: [...trace, ...actual],
      limitation: 'Response shapes are observed adapters, not a normative schema. Credentials redacted. Human verdict preserved separately.',
    };
    await fs.writeFile(path.join(output, c.id + '.json'), redact(record) + '\n');
    await fs.writeFile(path.join(output, c.id + '.console.txt'), redact(consoleLines.join('\n')) + '\n');
    await fs.writeFile(path.join(output, c.id + '.html'), redact(await fs.readFile(nativeHtml, 'utf8')));

    result.push({ id: c.id, status, origin: c.origin, humanVerdict: c.human_review.verdict, assertions: assertions.length, failedAssertions: failures.length });
    console.log(c.id, status, 'assertions=' + assertions.length, 'failures=' + failures.length);
  } catch (error) {
    const record = { id: c.id, status: 'Blocked', reason: redact(error.message), trace };
    await fs.writeFile(path.join(output, c.id + '.json'), redact(record) + '\n');
    result.push({ id: c.id, status: 'Blocked', origin: c.origin, humanVerdict: c.human_review.verdict, reason: redact(error.message) });
    console.log(c.id, 'Blocked', redact(error.message));
  }
}

const counts = Object.fromEntries(['Pass', 'Fail', 'Inconclusive', 'Blocked'].map((s) => [s, result.filter((r) => r.status === s).length]));
const report = {
  runId,
  baseUrl,
  studentId,
  scope: cases.map((c) => c.id),
  counts,
  cases: result,
  sourceRevision: '85af3ba875c88283615e22cb108f13e2fccaf0e9',
  caseCounting: 'One canonical case ID, not request or assertion count.',
  isolation: 'Fresh disposable target/control products per case; SUT unchanged.',
  credentialRedaction: true,
};
await fs.writeFile(path.join(output, 'summary.json'), JSON.stringify(report, null, 2) + '\n');
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const html =
  '<!doctype html><meta charset="utf-8"><title>HW06 API-C Newman results</title>' +
  '<style>body{font:16px system-ui;max-width:1100px;margin:40px auto}td,th{padding:8px;border:1px solid #ccc}table{border-collapse:collapse}</style>' +
  '<h1>API-C — actual Newman results</h1><p>' + esc(JSON.stringify(counts)) + '</p>' +
  '<p>Observed execution on original SUT 85af3ba; tokens/passwords redacted. Inconclusive is not Pass.</p>' +
  '<table><tr><th>Case</th><th>Origin</th><th>Human Verdict</th><th>Result</th><th>Actual / response</th><th>Native report</th></tr>' +
  result.map((r) => `<tr><td>${r.id}</td><td>${r.origin}</td><td>${r.humanVerdict || 'HUMAN-EXT'}</td><td>${r.status}</td><td><a href="${r.id}.json">request/response trace</a></td><td><a href="${r.id}.html">Newman HTML</a></td></tr>`).join('') +
  '</table>';
await fs.writeFile(path.join(output, 'index.html'), html);
await fs.mkdir('evidence/api-c', { recursive: true });
await fs.writeFile('evidence/api-c/latest-run.json', JSON.stringify({ runId, path: path.relative(root, output).replaceAll('\\', '/'), counts, scope: report.scope }, null, 2) + '\n');
if (process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT, 'report_path=' + path.relative(root, output).replaceAll('\\', '/') + '\n');
console.log(JSON.stringify({ output: path.relative(root, output), counts }));
if (counts.Fail || counts.Blocked) process.exitCode = 1;
