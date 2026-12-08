import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

// Fixture preparation only: never imports/starts the SUT or sends an HTTP request.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await fs.readFile(path.join(root, '.local/sut/backend/server.js'), 'utf8');
const originalSource = await fs.readFile(path.join(root, 'eshop-sut/backend/server.js'), 'utf8');
if (source !== originalSource) throw new Error('Runtime server differs from original source');
const literal = source.match(/const\s+SECRET_KEY\s*=\s*(['"])([^'"\r\n\\]+)\1\s*;/);
if (!literal) throw new Error('Unsupported key configuration; no fixture generated');
const privateFixture = JSON.parse(await fs.readFile(path.join(root, '.local/fixtures.private.json'), 'utf8'));
const require = createRequire(path.join(root, '.local/sut/backend/package.json'));
const jwt = require('jsonwebtoken');
const original = jwt.verify(privateFixture.userA.token, literal[2], { ignoreExpiration: true });
const algorithm = jwt.decode(privateFixture.userA.token, { complete: true }).header.alg;
if (algorithm !== 'HS256') throw new Error('Unsupported fixture algorithm');
const now = Math.floor(Date.now() / 1000);
const payload = { ...original, iat: now - 3600, exp: now - 60 };
const token = jwt.sign(payload, literal[2], { algorithm });
const decoded = jwt.verify(token, literal[2], { algorithms: [algorithm], ignoreExpiration: true });
let expired = false;
try { jwt.verify(token, literal[2], { algorithms: [algorithm] }); }
catch (error) { if (error.name !== 'TokenExpiredError') throw error; expired = true; }
if (!expired || decoded.id !== original.id) throw new Error('Fixture check failed');
await fs.writeFile(path.join(root, '.local/expired-token.private.json'), JSON.stringify({ token, instanceId: privateFixture.instanceId, exp: payload.exp }, null, 2) + '\n');
const result = { recordedAt: new Date().toISOString(), purpose: 'A-029 fixture; offline verification only',
  signatureVerified: true, expiredVerified: true, actorMatchesUserA: true, algorithm,
  exp: payload.exp, sutFileSha256: createHash('sha256').update(source).digest('hex'),
  privatePath: '.local/expired-token.private.json', tokenPublished: false, httpRequests: 0,
  limitation: 'Does not prove SUT rejects expired tokens; regenerate after fixture reset/key change.' };
await fs.mkdir(path.join(root, 'evidence/api-a'), { recursive: true });
await fs.writeFile(path.join(root, 'evidence/api-a/expired-token-fixture.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
