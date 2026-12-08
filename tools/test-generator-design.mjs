import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { validateDesign } from './validate-generator-design.mjs';

const base = JSON.parse(await fs.readFile(new URL('../evidence/generator/synthetic-label-publish/bundle.json', import.meta.url), 'utf8'));
const awaitInitial = await fs.readFile(new URL('../evidence/generator/synthetic-label-publish/snapshots/initial-test-cases.json', import.meta.url), 'utf8');
const clone = () => structuredClone(base);
test('five analysis-only branches feed one canonical suite with no API execution', () => {
  assert.equal(base.routes.length, 5);
  assert(base.routes.every(r => r.mode === 'analysis_only'));
  const r = validateDesign(base);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.designed, { numerator: 11, denominator: 12, percent: 11 / 12 * 100 });
  assert.equal(r.executed, 0);
  assert.equal(r.verified, 0);
  assert.equal(r.requirementCoverage.find(x => x.id === 'SYN-R4').status, 'PARTIAL');
  const initial = JSON.parse(awaitInitial);
  assert.deepEqual(validateDesign(base, { ...base, cases: initial }).errors, []);
  const repeat = base.cases.find(c => c.id === 'TC-REPUBLISH');
  assert(repeat.steps.some(s => s.id === 'setup-publish'));
  assert(repeat.assertions.some(a => a.step_id === 'setup-publish' && a.expected.state === 'PUBLISHED'));
});
test('observation-only probe does not increase designed coverage', () => {
  const b = clone(); b.cases = b.cases.filter(c => c.id !== 'TC-PROBE');
  assert.deepEqual(validateDesign(b).designed, validateDesign(base).designed);
});
test('dangling references reject export', () => {
  const b = clone(); b.cases[0].assertions[0].oracle_ids = ['missing'];
  assert(validateDesign(b).errors.some(x => x.includes('unresolved missing')));
});
test('duplicate IDs reject export', () => {
  const b = clone(); b.cases.push(structuredClone(b.cases[0]));
  assert(validateDesign(b).errors.some(x => x.includes('duplicate/missing ID')));
});
test('Not Run remains separate from invented results', () => {
  const b = clone(); b.cases[0].execution_status = 'Pass';
  assert(validateDesign(b).errors.some(x => x.includes('fabricated execution')));
});
test('a blocked case contributes no designed coverage', () => {
  const b = clone(); b.cases[0].readiness = 'BLOCKED';
  assert.equal(validateDesign(b).designed.numerator, 10);
});
test('unasserted obligation cannot be covered merely by linking a case', () => {
  const b = clone(); b.cases[0].assertions.forEach(a => a.coverage_ids = []);
  assert.equal(validateDesign(b).designed.numerator, 10);
});
test('missing optional-value fixture remains clarification, not coverage', () => {
  const r = validateDesign(base);
  assert.deepEqual(r.clarification, ['response-schema:note']);
  assert.equal(r.requirementCoverage.find(x => x.id === 'SYN-R4').status, 'PARTIAL');
});
test('reduction maps four original rules to three, only three concrete original combinations designed', () => {
  const model = base.analysis['decision-table'].model;
  assert.equal(model.original.length, 4);
  assert.equal(model.reduced.length, 3);
  assert.equal(model.concrete_original_tested.length, 3);
  for (const reduced of model.reduced) {
    const originals = model.original.filter(r => reduced.original_ids.includes(r.id));
    assert.equal(originals.length, reduced.original_ids.length);
    assert(originals.every(r => r.status === originals[0].status && r.state === originals[0].state));
  }
});
test('origin, recorded review and history survive AI revision (simulated review metadata)', () => {
  const old = clone(); const c = old.cases[0];
  c.origin = 'HUMAN';
  c.human_review = { verdict: 'VALID', reason: 'Synthetic reviewer stub', correction: null, source_ref: 'TEST-STUB-NOT-A-REAL-REVIEW' };
  const b = structuredClone(old);
  b.cases[0].data.title = 'changed';
  b.cases[0].revision_history.push({ author: 'AI', reason: 'Synthetic revision', source_ref: 'TEST-STUB', version: 2 });
  assert.deepEqual(validateDesign(b, old).errors, []);
  b.cases[0].origin = 'AI'; b.cases[0].human_review.verdict = null;
  assert(validateDesign(b, old).errors.some(x => x.includes('origin rewritten')));
  assert(validateDesign(b, old).errors.some(x => x.includes('human review overwritten')));
});
test('dropping obligations or changing cases without history rejects revision', () => {
  const b = clone(); b.obligations.pop(); b.cases[0].data.title = 'changed';
  const errors = validateDesign(b, base).errors;
  assert(errors.some(x => x.includes('obligation removed')));
  assert(errors.some(x => x.includes('revision has no history')));
});
test('empty denominator is N/A, not 100 percent', () => {
  const b = clone(); b.obligations = []; b.requirements = []; b.cases = [];
  assert.equal(validateDesign(b).designed.percent, null);
});
