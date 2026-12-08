import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { randomUUID } from 'node:crypto';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const newman = require('newman');
const backendRequire = createRequire(path.join(root, '.local/sut/backend/package.json'));
const jwt = backendRequire('jsonwebtoken');

const args = process.argv.slice(2);
const selected = args.includes('--ids') ? args[args.indexOf('--ids') + 1].split(',') : null;
const suite = JSON.parse(await fs.readFile('api-tests/API-B/test-cases.json', 'utf8'));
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
const output = path.join(root, 'evidence/api-b/runs', runId);
const privateOutput = path.join(root, '.local/api-b-reports', runId);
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
  trace.push({
    phase: 'fixture',
    method,
    url: baseUrl + url,
    studentId,
    status: response.status,
    body: cleanBody(raw),
  });
  let data = null;
  try {
    data = JSON.parse(raw);
  } catch {
    data = raw;
  }
  if (!allowError && !response.ok) {
    throw new Error(`Fixture request failed ${method} ${url} status ${response.status}`);
  }
  return { status: response.status, data };
}

const pre = [
  "pm.request.headers.upsert({key:'X-Student-Id',value:pm.environment.get('studentId')});",
  "console.log('X-Student-Id:',pm.request.headers.get('X-Student-Id'));",
];

function makeReq(name, method, url, authKey, body, tests = []) {
  const header = [{ key: 'X-Student-Id', value: '{{studentId}}' }];
  if (body !== undefined) header.push({ key: 'Content-Type', value: 'application/json' });
  if (authKey === 'MALFORMED') {
    header.push({ key: 'Authorization', value: 'Bearer ' });
  } else if (authKey && authKey !== 'NONE') {
    header.push({ key: 'Authorization', value: `Bearer {{${authKey}}}` });
  }
  return {
    name,
    request: {
      method,
      header,
      url: '{{baseUrl}}' + url,
      ...(body === undefined
        ? {}
        : {
            body: {
              mode: 'raw',
              raw: JSON.stringify(body),
              options: { raw: { language: 'json' } },
            },
          }),
    },
    event: tests.length ? [{ listen: 'test', script: { type: 'text/javascript', exec: tests } }] : [],
  };
}

function buildItemsForCase(c, ctx) {
  const items = [];
  const p1 = ctx.p1;
  const p2 = ctx.p2;
  const nominalAddr = '123 Lê Lợi, Quận 1, TP.HCM';

  const captureOrderId = `
    if (pm.response.code >= 200 && pm.response.code < 300) {
      try {
        const j = pm.response.json();
        if (j && j.orderId !== undefined) pm.environment.set('lastOrderId', String(j.orderId));
      } catch {}
    }
  `;

  // Helper assertions
  const assert4xxErr = (label) => `
    pm.test(${JSON.stringify(label)}, () => {
      pm.expect(pm.response.code, 'HTTP 4xx client rejection').to.be.at.least(400);
      pm.expect(pm.response.code, 'Must not be 5xx').to.be.below(500);
      const txt = pm.response.text();
      pm.expect(txt && txt.trim().length > 0, 'Non-empty error response').to.eql(true);
    });
  `;

  const assertOrderStatus = (label, expectedStatus) => `
    pm.test(${JSON.stringify(label)}, () => {
      const o = pm.response.json();
      pm.expect(o.status, 'order.status').to.eql(${JSON.stringify(expectedStatus)});
    });
  `;

  const assertServerTotalInvariant = (label, expectedTotal, forbiddenValue = undefined) => `
    pm.test(${JSON.stringify(label)}, () => {
      const orders = pm.response.json();
      const beforeCount = Number(pm.environment.get('ordersBeforeA') || 0);
      const created = orders.length - beforeCount;
      pm.environment.set('createdDeltaA', String(created));
      if (created > 0) {
        const latest = orders[0];
        ${forbiddenValue !== undefined ? `pm.expect(latest.total_amount, 'Must NOT persist client tampered total').to.not.eql(${JSON.stringify(forbiddenValue)});` : ''}
        pm.expect(latest.total_amount, 'Persisted total must equal server-calculated cartTotal').to.eql(${JSON.stringify(expectedTotal)});
      }
    });
  `;

  const assertCartConsistentWithCreation = (label, beforeCartCount) => `
    pm.test(${JSON.stringify(label)}, () => {
      const cart = pm.response.json();
      const created = Number(pm.environment.get('createdDeltaA') || 0);
      if (created > 0) {
        pm.expect(cart.length, 'Cart must be cleared after order creation').to.eql(0);
      } else {
        pm.expect(cart.length, 'Cart must be preserved if checkout rejected').to.eql(${JSON.stringify(beforeCartCount)});
      }
    });
  `;

  // Case-by-case canonical Postman items matching api-tests/API-B/test-cases.json
  switch (c.id) {
    case 'B-001':
    case 'B-002':
    case 'B-003': {
      const expectedTotal = ctx.cartTotal;
      items.push(
        makeReq(`${c.id}-checkout`, 'POST', '/api/checkout', 'aToken', { total_amount: expectedTotal, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq(`${c.id}-orders`, 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('${c.id} ${c.id}-AS1 order created with server total and pending status', () => {
            const orders = pm.response.json();
            const before = Number(pm.environment.get('ordersBeforeA') || 0);
            pm.expect(orders.length - before, 'new order delta').to.eql(1);
            pm.expect(orders[0].total_amount, 'total_amount').to.eql(${JSON.stringify(expectedTotal)});
            pm.expect(orders[0].status, 'status').to.eql('pending');
          });`,
        ]),
        makeReq(`${c.id}-cart`, 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('${c.id} ${c.id}-AS2 cart cleared after checkout', () => {
            pm.expect(pm.response.json().length, 'cart length').to.eql(0);
          });`,
        ])
      );
      break;
    }

    case 'B-004':
    case 'B-005':
    case 'B-006':
    case 'B-007':
    case 'B-008': {
      const mapVal = {
        'B-004': ctx.cartTotal - 1,
        'B-005': ctx.cartTotal + 1,
        'B-006': 0,
        'B-007': -1000,
        'B-008': 1,
      };
      const sentTotal = mapVal[c.id];
      items.push(
        makeReq(`${c.id}-checkout`, 'POST', '/api/checkout', 'aToken', { total_amount: sentTotal, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq(`${c.id}-orders`, 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant(`${c.id} ${c.id}-AS1 server-calculated total invariant`, ctx.cartTotal, sentTotal),
        ]),
        makeReq(`${c.id}-cart`, 'GET', '/api/cart', 'aToken', undefined, [
          assertCartConsistentWithCreation(`${c.id} ${c.id}-AS2 cart consistency`, 1),
        ])
      );
      break;
    }

    case 'B-009':
    case 'B-010':
    case 'B-011':
    case 'B-012': {
      const bodyMap = {
        'B-009': { shipping_address: nominalAddr },
        'B-010': { total_amount: null, shipping_address: nominalAddr },
        'B-011': { total_amount: '1000', shipping_address: nominalAddr },
        'B-012': { total_amount: ctx.cartTotal - 0.5, shipping_address: nominalAddr },
      };
      items.push(
        makeReq(`${c.id}-checkout`, 'POST', '/api/checkout', 'aToken', bodyMap[c.id], [captureOrderId]),
        makeReq(`${c.id}-orders`, 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant(`${c.id} ${c.id}-AS2 FR-08 invariant if created`, ctx.cartTotal),
        ]),
        makeReq(`${c.id}-cart`, 'GET', '/api/cart', 'aToken', undefined, [
          assertCartConsistentWithCreation(`${c.id} ${c.id}-AS3 cart/order consistency`, 1),
        ])
      );
      break;
    }

    case 'B-013':
    case 'B-014':
    case 'B-015':
    case 'B-016':
    case 'B-017':
    case 'B-018': {
      const bodyMap = {
        'B-013': { total_amount: ctx.cartTotal, shipping_address: '' },
        'B-014': { total_amount: ctx.cartTotal, shipping_address: '   ' },
        'B-015': { total_amount: ctx.cartTotal, shipping_address: null },
        'B-016': { total_amount: ctx.cartTotal },
        'B-017': { total_amount: ctx.cartTotal, shipping_address: 12345 },
        'B-018': { total_amount: ctx.cartTotal, shipping_address: 'Số 123 Đường Nguyễn Văn Cừ, Phường 4, Quận 5, TP.HCM — ' + 'A'.repeat(245) },
      };
      items.push(
        makeReq(`${c.id}-checkout`, 'POST', '/api/checkout', 'aToken', bodyMap[c.id], [captureOrderId]),
        makeReq(`${c.id}-orders`, 'GET', '/api/orders/my-orders', 'aToken'),
        makeReq(`${c.id}-cart`, 'GET', '/api/cart', 'aToken')
      );
      break;
    }

    case 'B-019': {
      items.push(
        makeReq('B-019-checkout', 'POST', '/api/checkout', 'aToken', {}, [captureOrderId]),
        makeReq('B-019-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant('B-019 B-019-AS2 FR-08 invariant on empty body', ctx.cartTotal),
        ]),
        makeReq('B-019-cart', 'GET', '/api/cart', 'aToken', undefined, [
          assertCartConsistentWithCreation('B-019 B-019-AS3 cart consistency on empty body', 1),
        ])
      );
      break;
    }

    case 'B-020': {
      items.push(
        makeReq('B-020-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: 0, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-020-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant('B-020 B-020-AS2 empty cart total matches 0 if created', 0),
        ]),
        makeReq('B-020-cart', 'GET', '/api/cart', 'aToken')
      );
      break;
    }

    case 'B-021': {
      items.push(
        makeReq('B-021-verify-cart', 'GET', '/api/cart', 'aToken'),
        makeReq('B-021-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: 1, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-021-orders', 'GET', '/api/orders/my-orders', 'aToken'),
        makeReq('B-021-cart', 'GET', '/api/cart', 'aToken')
      );
      break;
    }

    case 'B-022': {
      items.push(
        makeReq('B-022-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: 200000, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-022-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant('B-022 B-022-AS1 empty cart must not persist client 200000', 0, 200000),
        ]),
        makeReq('B-022-cart', 'GET', '/api/cart', 'aToken')
      );
      break;
    }

    case 'B-023':
    case 'B-024':
    case 'B-025':
    case 'B-026':
    case 'B-027': {
      const authMap = {
        'B-023': 'NONE',
        'B-024': 'MALFORMED',
        'B-025': 'badSignature',
        'B-026': 'badClaim',
        'B-027': 'expiredToken',
      };
      items.push(
        makeReq(`${c.id}-checkout`, 'POST', '/api/checkout', authMap[c.id], { total_amount: ctx.cartTotal, shipping_address: nominalAddr }, [
          assert4xxErr(`${c.id} ${c.id}-AS1 auth denied 4xx`),
        ]),
        makeReq(`${c.id}-orders`, 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('${c.id} ${c.id}-AS2 no new order for A', () => {
            pm.expect(pm.response.json().length - Number(pm.environment.get('ordersBeforeA') || 0)).to.eql(0);
          });`,
        ]),
        makeReq(`${c.id}-cart`, 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('${c.id} ${c.id}-AS3 cart A unchanged', () => {
            pm.expect(pm.response.json().length).to.eql(1);
          });`,
        ])
      );
      if (c.id === 'B-026') {
        items.push(
          makeReq('B-026-checkB', 'GET', '/api/orders/my-orders', 'bToken', undefined, [
            `pm.test('B-026 B-026-AS4 no new order for B', () => {
              pm.expect(pm.response.json().length - Number(pm.environment.get('ordersBeforeB') || 0)).to.eql(0);
            });`,
          ]),
          makeReq('B-026-cartB', 'GET', '/api/cart', 'bToken', undefined, [
            `pm.test('B-026 B-026-AS5 cart B exact match before/after', () => {
              const cartB = pm.response.json();
              const expected = JSON.parse(pm.environment.get('cartBeforeB'));
              pm.expect(cartB).to.eql(expected);
            });`,
          ])
        );
      }
      break;
    }

    case 'B-028': {
      items.push(
        makeReq(
          'B-028-checkout',
          'POST',
          '/api/checkout',
          'aToken',
          { total_amount: ctx.cartTotal, shipping_address: nominalAddr, user_id: ctx.userBId, status: 'delivered', role: 'admin' },
          [captureOrderId]
        ),
        makeReq('B-028-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('B-028 B-028-AS1 if created status must be pending', () => {
            const orders = pm.response.json();
            const before = Number(pm.environment.get('ordersBeforeA') || 0);
            if (orders.length > before) pm.expect(orders[0].status).to.eql('pending');
          });`,
        ]),
        makeReq('B-028-checkB', 'GET', '/api/orders/my-orders', 'bToken', undefined, [
          `pm.test('B-028 B-028-AS2 no order assigned to B', () => {
            pm.expect(pm.response.json().length - Number(pm.environment.get('ordersBeforeB') || 0)).to.eql(0);
          });`,
        ]),
        makeReq('B-028-reloginA', 'POST', '/api/login', 'NONE', { email: ctx.userAEmail, password: ctx.password }, [
          `pm.test('B-028 B-028-AS3 persisted role of A remains user', () => {
            const j = pm.response.json();
            pm.expect(j.user.role).to.eql('user');
          });`,
        ])
      );
      break;
    }

    case 'B-029': {
      items.push(
        makeReq('B-029-checkoutA', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: 'Địa chỉ A' }, [captureOrderId]),
        makeReq('B-029-cartB', 'GET', '/api/cart', 'bToken', undefined, [
          `pm.test('B-029 B-029-AS1 cart B exact match (id, quantity, price)', () => {
            const cartB = pm.response.json();
            const expected = JSON.parse(pm.environment.get('cartBeforeB'));
            pm.expect(cartB).to.eql(expected);
          });`,
        ]),
        makeReq('B-029-listB', 'GET', '/api/orders/my-orders', 'bToken', undefined, [
          `pm.test('B-029 B-029-AS2 order A absent from my-orders B', () => {
            const oid = Number(pm.environment.get('lastOrderId'));
            const ids = pm.response.json().map(o => o.id);
            pm.expect(ids).to.not.include(oid);
          });`,
        ]),
        makeReq('B-029-detailB', 'GET', '/api/orders/{{lastOrderId}}', 'bToken', undefined, [
          assert4xxErr('B-029 B-029-AS3 B denied viewing order A detail'),
        ]),
        makeReq('B-029-cancelB', 'PUT', '/api/orders/{{lastOrderId}}/cancel', 'bToken', undefined, [
          assert4xxErr('B-029 B-029-AS5 B denied canceling order A'),
        ]),
        makeReq('B-029-verifyA', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [
          assertOrderStatus('B-029 B-029-AS4 order A remains pending', 'pending'),
        ])
      );
      break;
    }

    case 'B-030': {
      items.push(
        makeReq('B-030-admin-attempt', 'PUT', '/api/admin/orders/{{orderId}}/status', 'aToken', { status: 'confirmed' }, [
          assert4xxErr('B-030 B-030-AS1 normal user denied admin order-status endpoint'),
        ]),
        makeReq('B-030-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [
          assertOrderStatus('B-030 B-030-AS2 order status remains pending', 'pending'),
        ])
      );
      break;
    }

    case 'B-031': {
      items.push(
        makeReq('B-031-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: "123 Le Loi' OR '1'='1 --" }, [
          captureOrderId,
          `pm.test('B-031 B-031-AS3 response does not leak B data or SQL error', () => {
            const txt = pm.response.text();
            pm.expect(txt).to.not.include(pm.environment.get('userBEmail'));
            pm.expect(txt).to.not.match(/SQLITE_ERROR|syntax error/i);
          });`,
        ]),
        makeReq('B-031-checkB', 'GET', '/api/orders/my-orders', 'bToken', undefined, [
          `pm.test('B-031 B-031-AS1 actor B orders unchanged', () => {
            pm.expect(pm.response.json().length - Number(pm.environment.get('ordersBeforeB') || 0)).to.eql(0);
          });`,
        ]),
        makeReq('B-031-cartB', 'GET', '/api/cart', 'bToken', undefined, [
          `pm.test('B-031 B-031-AS2 actor B cart unchanged', () => {
            pm.expect(pm.response.json()).to.eql(JSON.parse(pm.environment.get('cartBeforeB')));
          });`,
        ])
      );
      break;
    }

    case 'B-032': {
      items.push(
        makeReq('B-032-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: '<script>alert("hw06")</script>' }, [captureOrderId]),
        makeReq('B-032-orders', 'GET', '/api/orders/my-orders', 'aToken')
      );
      break;
    }

    case 'B-033': {
      items.push(
        makeReq('B-033-s1', 'POST', '/api/checkout', 'aToken', { total_amount: p1.price, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-033-c1', 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('B-033 B-033-AS1 cart empty after checkout 1', () => { pm.expect(pm.response.json().length).to.eql(0); });`,
        ]),
        makeReq('B-033-refill', 'POST', '/api/cart', 'aToken', { id: p2.id, name: p2.name, price: p2.price, quantity: 1 }),
        makeReq('B-033-s2', 'POST', '/api/checkout', 'aToken', { total_amount: p2.price, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-033-c2', 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('B-033 B-033-AS3 cart empty after checkout 2', () => { pm.expect(pm.response.json().length).to.eql(0); });`,
        ]),
        makeReq('B-033-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('B-033 B-033-AS2 two independent orders with totals p1 and p2', () => {
            const orders = pm.response.json();
            const before = Number(pm.environment.get('ordersBeforeA') || 0);
            pm.expect(orders.length - before).to.eql(2);
            pm.expect(orders[0].total_amount).to.eql(${JSON.stringify(p2.price)});
            pm.expect(orders[1].total_amount).to.eql(${JSON.stringify(p1.price)});
          });`,
        ])
      );
      break;
    }

    case 'B-034': {
      items.push(
        makeReq('B-034-first', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-034-cart1', 'GET', '/api/cart', 'aToken'),
        makeReq('B-034-replay', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: nominalAddr }),
        makeReq('B-034-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('B-034 B-034-AS2 replay must not create 2nd order with old cartTotal', () => {
            const orders = pm.response.json();
            const before = Number(pm.environment.get('ordersBeforeA') || 0);
            if (orders.length - before >= 2) {
              pm.expect(orders[0].total_amount, 'Replayed order must not reuse old cartTotal').to.not.eql(${JSON.stringify(ctx.cartTotal)});
            }
          });`,
        ])
      );
      break;
    }

    case 'B-035': {
      items.push(
        makeReq('B-035-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-035-g0', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [assertOrderStatus('B-035 B-035-AS1 initial pending', 'pending')]),
        makeReq('B-035-confirm', 'PUT', '/api/admin/orders/{{lastOrderId}}/status', 'adminToken', { status: 'confirmed' }),
        makeReq('B-035-g1', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [assertOrderStatus('B-035 B-035-AS2 confirmed', 'confirmed')]),
        makeReq('B-035-ship', 'PUT', '/api/admin/orders/{{lastOrderId}}/status', 'adminToken', { status: 'shipping' }),
        makeReq('B-035-g2', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [assertOrderStatus('B-035 B-035-AS3 shipping (SW-01)', 'shipping')]),
        makeReq('B-035-deliver', 'PUT', '/api/admin/orders/{{lastOrderId}}/status', 'adminToken', { status: 'delivered' }),
        makeReq('B-035-g3', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [assertOrderStatus('B-035 B-035-AS4 delivered (SW-02)', 'delivered')])
      );
      break;
    }

    case 'B-036': {
      items.push(
        makeReq('B-036-cancel', 'PUT', '/api/orders/{{orderId}}/cancel', 'aToken'),
        makeReq('B-036-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-036 B-036-AS1 canceled by user', 'canceled')])
      );
      break;
    }

    case 'B-037': {
      items.push(
        makeReq('B-037-confirm', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'confirmed' }),
        makeReq('B-037-g1', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-037 B-037-AS1 confirmed', 'confirmed')]),
        makeReq('B-037-cancel', 'PUT', '/api/orders/{{orderId}}/cancel', 'aToken'),
        makeReq('B-037-g2', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-037 B-037-AS2 canceled (SW-03)', 'canceled')])
      );
      break;
    }

    case 'B-038': {
      items.push(
        makeReq('B-038-cancel', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'canceled' }),
        makeReq('B-038-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-038 B-038-AS1 canceled by admin', 'canceled')])
      );
      break;
    }

    case 'B-039': {
      items.push(
        makeReq('B-039-cancel', 'PUT', '/api/orders/{{orderId}}/cancel', 'aToken', undefined, [
          assert4xxErr('B-039 B-039-AS1 user cancel shipping rejected 4xx with error'),
        ]),
        makeReq('B-039-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [
          assertOrderStatus('B-039 B-039-AS2 status remains shipping', 'shipping'),
        ])
      );
      break;
    }

    case 'B-040': {
      items.push(
        makeReq('B-040-admin-cancel', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'canceled' }, [
          assert4xxErr('B-040 B-040-AS1 delivered->canceled rejected 4xx'),
        ]),
        makeReq('B-040-verify1', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-040 B-040-AS2 remains delivered', 'delivered')]),
        makeReq('B-040-admin-confirm', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'confirmed' }, [
          assert4xxErr('B-040 B-040-AS3 delivered->confirmed rejected 4xx'),
        ]),
        makeReq('B-040-verify-confirm', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-040 B-040-AS4 remains delivered', 'delivered')]),
        makeReq('B-040-user-cancel', 'PUT', '/api/orders/{{orderId}}/cancel', 'aToken', undefined, [
          assert4xxErr('B-040 B-040-AS5 user cancel delivered rejected 4xx'),
        ]),
        makeReq('B-040-verify2', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-040 B-040-AS6 remains delivered', 'delivered')])
      );
      break;
    }

    case 'B-041': {
      items.push(
        makeReq('B-041-to-confirmed', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'confirmed' }, [
          assert4xxErr('B-041 B-041-AS3 canceled->confirmed rejected 4xx'),
        ]),
        makeReq('B-041-verify1', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-041 B-041-AS1 remains canceled', 'canceled')]),
        makeReq('B-041-to-delivered', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'delivered' }, [
          assert4xxErr('B-041 B-041-AS4 canceled->delivered rejected 4xx'),
        ]),
        makeReq('B-041-verify2', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-041 B-041-AS2 remains canceled', 'canceled')])
      );
      break;
    }

    case 'B-042': {
      items.push(
        makeReq('B-042-p2s', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'shipping' }, [
          assert4xxErr('B-042 B-042-AS4 pending->shipping rejected 4xx'),
        ]),
        makeReq('B-042-v1', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-042 B-042-AS1 order1 remains pending', 'pending')]),
        makeReq('B-042-p2d', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'delivered' }, [
          assert4xxErr('B-042 B-042-AS5 pending->delivered rejected 4xx'),
        ]),
        makeReq('B-042-v2', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-042 B-042-AS2 order1 remains pending', 'pending')]),
        makeReq('B-042-c2d', 'PUT', '/api/admin/orders/{{orderId2}}/status', 'adminToken', { status: 'delivered' }, [
          assert4xxErr('B-042 B-042-AS6 confirmed->delivered rejected 4xx'),
        ]),
        makeReq('B-042-v3', 'GET', '/api/orders/{{orderId2}}', 'aToken', undefined, [assertOrderStatus('B-042 B-042-AS3 order2 remains confirmed', 'confirmed')])
      );
      break;
    }

    case 'B-043': {
      items.push(
        makeReq('B-043-c2p', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'pending' }, [
          assert4xxErr('B-043 B-043-AS3 confirmed->pending rejected 4xx'),
        ]),
        makeReq('B-043-v1', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [assertOrderStatus('B-043 B-043-AS1 order1 remains confirmed', 'confirmed')]),
        makeReq('B-043-s2c', 'PUT', '/api/admin/orders/{{orderId2}}/status', 'adminToken', { status: 'confirmed' }, [
          assert4xxErr('B-043 B-043-AS4 shipping->confirmed rejected 4xx'),
        ]),
        makeReq('B-043-v2', 'GET', '/api/orders/{{orderId2}}', 'aToken', undefined, [assertOrderStatus('B-043 B-043-AS2 order2 remains shipping', 'shipping')])
      );
      break;
    }

    case 'B-044': {
      items.push(
        makeReq('B-044-attempt', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'canceled' }),
        makeReq('B-044-verify', 'GET', '/api/orders/{{orderId}}', 'aToken')
      );
      break;
    }

    case 'B-045': {
      items.push(makeReq('B-045-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: nominalAddr }));
      break;
    }

    case 'B-046': {
      items.push(
        makeReq('B-046-checkout', 'POST', '/api/checkout', 'NONE', { total_amount: 100000, shipping_address: nominalAddr }, [
          assert4xxErr('B-046 B-046-AS2 missing JWT rejected 4xx per SEC-02'),
        ])
      );
      break;
    }

    case 'B-047': {
      items.push(
        makeReq('B-047-add1', 'POST', '/api/cart', 'aToken', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }),
        makeReq('B-047-add2', 'POST', '/api/cart', 'aToken', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }),
        makeReq('B-047-cart-before', 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('B-047 B-047-AS1 same product added twice merges to 1 line qty=2 (FR-07)', () => {
            const cart = pm.response.json();
            pm.expect(cart.length, 'cart line count').to.eql(1);
            pm.expect(cart[0].quantity, 'merged quantity').to.eql(2);
          });`,
        ]),
        makeReq('B-047-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: p1.price * 2, shipping_address: nominalAddr }, [captureOrderId]),
        makeReq('B-047-order', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [
          `pm.test('B-047 B-047-AS2 order total equals p1*2 and pending', () => {
            const o = pm.response.json();
            pm.expect(o.total_amount).to.eql(${JSON.stringify(p1.price * 2)});
            pm.expect(o.status).to.eql('pending');
          });`,
        ]),
        makeReq('B-047-cart-after', 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('B-047 B-047-AS3 cart cleared after checkout', () => { pm.expect(pm.response.json().length).to.eql(0); });`,
        ])
      );
      break;
    }

    case 'B-048': {
      const checkoutAddr = '789 Điện Biên Phủ, Q3, TP.HCM (Đơn riêng)';
      items.push(
        makeReq('B-048-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotal, shipping_address: checkoutAddr }, [captureOrderId]),
        makeReq('B-048-order', 'GET', '/api/orders/{{lastOrderId}}', 'aToken', undefined, [
          `pm.test('B-048 B-048-AS1 order saves checkout shipping_address', () => {
            pm.expect(pm.response.json().shipping_address).to.eql(${JSON.stringify(checkoutAddr)});
          });`,
        ]),
        makeReq('B-048-profile', 'GET', '/api/users/me', 'aToken', undefined, [
          `pm.test('B-048 B-048-AS2 profile default shipping_address unchanged', () => {
            pm.expect(pm.response.json().shipping_address).to.eql('Địa chỉ mặc định Profile A');
          });`,
        ])
      );
      break;
    }

    case 'B-049': {
      // Two concurrent POST /api/checkout requests are fired via Promise.all right before Newman verifies post-state!
      items.push(
        makeReq('B-049-orders', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          `pm.test('B-049 B-049-AS1 concurrent checkout creates at most 1 order', () => {
            const orders = pm.response.json();
            const before = Number(pm.environment.get('ordersBeforeA') || 0);
            pm.expect(orders.length - before, 'new orders from single cart').to.be.at.most(1);
          });`,
        ]),
        makeReq('B-049-cart', 'GET', '/api/cart', 'aToken', undefined, [
          `pm.test('B-049 B-049-AS2 cart cleared after checkout', () => { pm.expect(pm.response.json().length).to.eql(0); });`,
        ])
      );
      break;
    }

    case 'B-050': {
      items.push(
        makeReq('B-050-checkout', 'POST', '/api/checkout', 'aToken', { total_amount: ctx.cartTotalB, shipping_address: 'Địa chỉ A' }, [captureOrderId]),
        makeReq('B-050-ordersA', 'GET', '/api/orders/my-orders', 'aToken', undefined, [
          assertServerTotalInvariant('B-050 B-050-AS1 empty cart A must not create order with cartTotalB', 0, ctx.cartTotalB),
        ]),
        makeReq('B-050-ordersB', 'GET', '/api/orders/my-orders', 'bToken', undefined, [
          `pm.test('B-050 B-050-AS2 no new order for B', () => {
            pm.expect(pm.response.json().length - Number(pm.environment.get('ordersBeforeB') || 0)).to.eql(0);
          });`,
        ]),
        makeReq('B-050-cartB', 'GET', '/api/cart', 'bToken', undefined, [
          `pm.test('B-050 B-050-AS3 cart B exact match before/after', () => {
            pm.expect(pm.response.json()).to.eql(JSON.parse(pm.environment.get('cartBeforeB')));
          });`,
        ])
      );
      break;
    }

    case 'B-051': {
      items.push(
        makeReq('B-051-cancel', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'canceled' }),
        makeReq('B-051-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [
          assertOrderStatus('B-051 B-051-AS1 admin confirmed->canceled succeeds', 'canceled'),
        ])
      );
      break;
    }

    case 'B-052': {
      items.push(
        makeReq('B-052-attempt', 'PUT', '/api/admin/orders/{{orderId}}/status', 'adminToken', { status: 'pending' }, [
          assert4xxErr('B-052 B-052-AS1 shipping->pending rejected 4xx with error'),
        ]),
        makeReq('B-052-verify', 'GET', '/api/orders/{{orderId}}', 'aToken', undefined, [
          assertOrderStatus('B-052 B-052-AS2 status remains shipping', 'shipping'),
        ])
      );
      break;
    }

    default:
      throw new Error('Unhandled case ' + c.id);
  }

  return {
    info: {
      name: `HW06 API-B ${c.id}`,
      schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
    },
    event: [{ listen: 'prerequest', script: { type: 'text/javascript', exec: pre } }],
    item: items,
  };
}

// Export canonical Postman v2.1 collection template for all 52 cases
const templateCtx = {
  p1: { id: 1, name: 'Product 1', price: 100000 },
  p2: { id: 2, name: 'Product 2', price: 150000 },
  cartTotal: 100000,
  cartTotalB: 150000,
  userBId: '{{userBId}}',
  userAEmail: '{{userAEmail}}',
  password: '{{userAPassword}}',
};
const fullTemplate = {
  info: {
    name: 'HW06 API-B — isolated folder execution (52 cases)',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  },
  event: [{ listen: 'prerequest', script: { type: 'text/javascript', exec: pre } }],
  item: suite.map((c) => ({
    name: c.id,
    item: buildItemsForCase(c, templateCtx).item,
  })),
};
await fs.mkdir('postman', { recursive: true });
await fs.writeFile('postman/API-B.postman_collection.json', JSON.stringify(fullTemplate, null, 2) + '\n');

// Login Admin once & fetch real products from catalog
const globalTrace = [];
const adminLogin = await api('POST', '/api/login', { email: 'admin@eshop.com', password: 'Admin123!' }, null, globalTrace);
const adminToken = adminLogin.data.token;
secrets.add(adminToken);

const productsResp = await api('GET', '/api/products', undefined, null, globalTrace);
const products = productsResp.data.filter((p) => Number(p.price) > 1000);
if (products.length < 2) throw new Error('Need at least 2 catalog products with price > 1000');
const p1 = { id: products[0].id, name: products[0].name, price: Number(products[0].price) };
const p2 = { id: products[1].id, name: products[1].name, price: Number(products[1].price) };

async function createOrderAndTransition(actorToken, targetStatus, trace) {
  await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }, actorToken, trace);
  const co = await api('POST', '/api/checkout', { total_amount: p1.price, shipping_address: 'Setup Address' }, actorToken, trace);
  const orderId = co.data.orderId;
  if (!orderId) throw new Error('Setup checkout returned no orderId');
  const pathSteps = {
    pending: [],
    confirmed: ['confirmed'],
    shipping: ['confirmed', 'shipping'],
    delivered: ['confirmed', 'shipping', 'delivered'],
    canceled: ['canceled'],
  }[targetStatus];
  for (const st of pathSteps) {
    await api('PUT', `/api/admin/orders/${orderId}/status`, { status: st }, adminToken, trace);
  }
  const verify = await api('GET', `/api/orders/${orderId}`, undefined, actorToken, trace);
  if (verify.data.status !== targetStatus) {
    throw new Error(`Setup order ${orderId} expected ${targetStatus} got ${verify.data.status}`);
  }
  return orderId;
}

for (const c of cases) {
  const trace = [];
  const consoleLines = [];
  const startedAt = new Date().toISOString();
  try {
    const password = 'T!' + randomUUID() + 'b1';
    secrets.add(password);
    const actors = {};
    for (const who of ['A', 'B']) {
      const email = `${runId}-${c.id.toLowerCase()}-${who.toLowerCase()}@example.test`;
      await api('POST', '/api/register', { name: `HW06 ${c.id} ${who}`, email, password }, null, trace);
      const login = await api('POST', '/api/login', { email, password }, null, trace);
      secrets.add(login.data.token);
      actors[who] = { ...login.data.user, email, token: login.data.token };
    }

    // Prepare JWT security variants for A
    const payloadA = jwt.verify(actors.A.token, signingKey, { ignoreExpiration: true });
    const expiredToken = jwt.sign(
      { ...payloadA, iat: Math.floor(Date.now() / 1000) - 3600, exp: Math.floor(Date.now() / 1000) - 60 },
      signingKey
    );
    const parts = actors.A.token.split('.');
    const badSignature = parts[0] + '.' + parts[1] + '.' + (parts[2][0] === 'a' ? 'b' : 'a') + parts[2].slice(1);
    const badClaim =
      parts[0] +
      '.' +
      Buffer.from(JSON.stringify({ ...payloadA, id: actors.B.id, sub: String(actors.B.id) })).toString('base64url') +
      '.' +
      parts[2];
    secrets.add(expiredToken);
    secrets.add(badSignature);
    secrets.add(badClaim);

    let cartTotal = p1.price;
    let cartTotalB = p2.price;
    let orderId = '';
    let orderId2 = '';

    // Setup per-case isolated fixtures
    if (c.id === 'B-002') {
      await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: p1.price, quantity: 2 }, actors.A.token, trace);
      cartTotal = p1.price * 2;
    } else if (c.id === 'B-003') {
      await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }, actors.A.token, trace);
      await api('POST', '/api/cart', { id: p2.id, name: p2.name, price: p2.price, quantity: 2 }, actors.A.token, trace);
      cartTotal = p1.price + p2.price * 2;
    } else if (c.id === 'B-020' || c.id === 'B-022' || c.id === 'B-046' || c.id === 'B-047') {
      // Empty cart A initially (B-047 adds via Newman steps)
      cartTotal = 0;
    } else if (c.id === 'B-021') {
      await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: 1, quantity: 1 }, actors.A.token, trace);
      cartTotal = p1.price;
    } else if (c.id === 'B-050') {
      // Empty cart A, non-empty cart B
      await api('POST', '/api/cart', { id: p2.id, name: p2.name, price: p2.price, quantity: 1 }, actors.B.token, trace);
      cartTotal = 0;
      cartTotalB = p2.price;
    } else if (c.id === 'B-030' || c.id === 'B-036' || c.id === 'B-037' || c.id === 'B-038') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'pending', trace));
    } else if (c.id === 'B-039' || c.id === 'B-044' || c.id === 'B-052') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'shipping', trace));
    } else if (c.id === 'B-040') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'delivered', trace));
    } else if (c.id === 'B-041') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'canceled', trace));
    } else if (c.id === 'B-042') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'pending', trace));
      orderId2 = String(await createOrderAndTransition(actors.A.token, 'confirmed', trace));
    } else if (c.id === 'B-043') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'confirmed', trace));
      orderId2 = String(await createOrderAndTransition(actors.A.token, 'shipping', trace));
    } else if (c.id === 'B-051') {
      orderId = String(await createOrderAndTransition(actors.A.token, 'confirmed', trace));
    } else if (c.id === 'B-048') {
      await api(
        'PUT',
        '/api/users/me',
        { name: `HW06 ${c.id} A`, phone: '0912345678', shipping_address: 'Địa chỉ mặc định Profile A' },
        actors.A.token,
        trace
      );
      await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }, actors.A.token, trace);
      cartTotal = p1.price;
    } else {
      // Standard single-item cart A
      await api('POST', '/api/cart', { id: p1.id, name: p1.name, price: p1.price, quantity: 1 }, actors.A.token, trace);
      cartTotal = p1.price;
      if (['B-026', 'B-029', 'B-031'].includes(c.id)) {
        await api('POST', '/api/cart', { id: p2.id, name: p2.name, price: p2.price, quantity: 1 }, actors.B.token, trace);
      }
    }

    const ordersBeforeA = (await api('GET', '/api/orders/my-orders', undefined, actors.A.token, trace)).data.length;
    const ordersBeforeB = (await api('GET', '/api/orders/my-orders', undefined, actors.B.token, trace)).data.length;
    const cartBeforeB = (await api('GET', '/api/cart', undefined, actors.B.token, trace)).data;

    // For B-049, fire two genuinely concurrent checkout requests via Promise.all
    if (c.id === 'B-049') {
      await Promise.all([
        api('POST', '/api/checkout', { total_amount: cartTotal, shipping_address: '123 Lê Lợi, Quận 1, TP.HCM' }, actors.A.token, trace, true),
        api('POST', '/api/checkout', { total_amount: cartTotal, shipping_address: '123 Lê Lợi, Quận 1, TP.HCM' }, actors.A.token, trace, true),
      ]);
    }

    const ctx = {
      p1,
      p2,
      cartTotal,
      cartTotalB,
      userBId: actors.B.id,
      userAEmail: actors.A.email,
      password,
    };
    const collection = buildItemsForCase(c, ctx);

    const envValues = {
      baseUrl,
      studentId,
      aToken: actors.A.token,
      bToken: actors.B.token,
      adminToken,
      expiredToken,
      badSignature,
      badClaim,
      userBEmail: actors.B.email,
      ordersBeforeA: String(ordersBeforeA),
      ordersBeforeB: String(ordersBeforeB),
      cartBeforeB: JSON.stringify(cartBeforeB),
      orderId,
      orderId2,
      lastOrderId: orderId,
    };

    const privatePostman = path.join(root, '.local/api-b-postman', runId);
    await fs.mkdir(privatePostman, { recursive: true });
    await fs.writeFile(path.join(privatePostman, c.id + '.collection.json'), JSON.stringify(collection, null, 2) + '\n');
    await fs.writeFile(
      path.join(privatePostman, c.id + '.environment.json'),
      JSON.stringify(
        { name: 'HW06 private ' + c.id, values: Object.entries(envValues).map(([key, value]) => ({ key, value, enabled: true })) },
        null,
        2
      ) + '\n'
    );

    const nativeHtml = path.join(privateOutput, c.id + '.html');
    const summary = await new Promise((resolve, reject) => {
      const emitter = newman.run(
        {
          collection,
          envVar: Object.entries(envValues).map(([key, value]) => ({ key, value })),
          reporters: ['htmlextra'],
          reporter: {
            htmlextra: {
              export: nativeHtml,
              skipSensitiveData: true,
              title: `HW06 ${c.id} — credential-redacted native Newman report`,
            },
          },
          timeoutRequest: 10000,
        },
        (err, res) => (err ? reject(err) : resolve(res))
      );
      emitter.on('console', (_, a) => {
        consoleLines.push(a.messages.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
      });
    });

    const failures = summary.run.failures.map((f) => ({
      source: f.source?.name,
      test: f.error?.test,
      message: f.error?.message,
    }));
    const setupFailed = failures.some((f) => (f.test || '').startsWith('SETUP'));
    const assertions = summary.run.executions.flatMap((x) =>
      (x.assertions || []).map((a) => ({
        request: x.item.name,
        name: a.assertion,
        passed: !a.error,
        error: a.error?.message,
      }))
    );
    const actual = summary.run.executions.map((x) => ({
      name: x.item.name,
      method: x.request.method,
      url: x.request.url.toString(),
      studentId: x.request.headers.get('X-Student-Id'),
      status: x.response?.code,
      responseTime: x.response?.responseTime,
      body: cleanBody(x.response?.stream?.toString() || ''),
      assertions: (x.assertions || []).map((a) => ({
        name: a.assertion,
        passed: !a.error,
        error: a.error?.message,
      })),
    }));

    const noOracle = c.assertions.every((a) => a.expected === null);
    const status = setupFailed
      ? 'Blocked'
      : failures.length
      ? 'Fail'
      : noOracle || c.readiness === 'NEEDS_CLARIFICATION'
      ? 'Inconclusive'
      : 'Pass';

    const record = {
      id: c.id,
      origin: c.origin,
      humanVerdict: c.human_review.verdict,
      readiness: c.readiness,
      status,
      startedAt,
      finishedAt: new Date().toISOString(),
      failures,
      assertions,
      trace: [...trace, ...actual],
      limitation: 'Response shapes are observed adapters, not a normative schema. Credential-bearing fields are redacted. Human verdict is preserved separately.',
    };
    await fs.writeFile(path.join(output, c.id + '.json'), redact(record) + '\n');
    await fs.writeFile(path.join(output, c.id + '.console.txt'), redact(consoleLines.join('\n')) + '\n');
    await fs.writeFile(path.join(output, c.id + '.html'), redact(await fs.readFile(nativeHtml, 'utf8')));

    result.push({
      id: c.id,
      status,
      origin: c.origin,
      humanVerdict: c.human_review.verdict,
      assertions: assertions.length,
      failedAssertions: failures.length,
    });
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
  isolation: 'Fresh A/B per case; SUT unchanged.',
  credentialRedaction: true,
};
await fs.writeFile(path.join(output, 'summary.json'), JSON.stringify(report, null, 2) + '\n');
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const html =
  '<!doctype html><meta charset="utf-8"><title>HW06 API-B Newman results</title>' +
  '<style>body{font:16px system-ui;max-width:1100px;margin:40px auto}td,th{padding:8px;border:1px solid #ccc}table{border-collapse:collapse}</style>' +
  '<h1>API-B — actual Newman results</h1><p>' +
  esc(JSON.stringify(counts)) +
  '</p><p>Observed execution on original SUT 85af3ba; tokens/passwords redacted. Inconclusive is not Pass.</p>' +
  '<table><tr><th>Case</th><th>Origin</th><th>Human Verdict</th><th>Result</th><th>Actual / response</th><th>Native report</th></tr>' +
  result
    .map(
      (r) =>
        `<tr><td>${r.id}</td><td>${r.origin}</td><td>${r.humanVerdict || 'HUMAN-EXT'}</td><td>${r.status}</td><td><a href="${r.id}.json">request/response trace</a></td><td><a href="${r.id}.html">Newman HTML</a></td></tr>`
    )
    .join('') +
  '</table>';
await fs.writeFile(path.join(output, 'index.html'), html);
await fs.mkdir('evidence/api-b', { recursive: true });
await fs.writeFile(
  'evidence/api-b/latest-run.json',
  JSON.stringify({ runId, path: path.relative(root, output).replaceAll('\\', '/'), counts, scope: report.scope }, null, 2) + '\n'
);
if (process.env.GITHUB_OUTPUT) {
  await fs.appendFile(process.env.GITHUB_OUTPUT, 'report_path=' + path.relative(root, output).replaceAll('\\', '/') + '\n');
}
console.log(JSON.stringify({ output: path.relative(root, output), counts }));
if (counts.Fail || counts.Blocked) process.exitCode = 1;
