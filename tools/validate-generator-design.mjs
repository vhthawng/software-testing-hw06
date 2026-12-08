import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Structural cross-skill checks. Semantic equivalence/oracle quality still need AI review.
export function validateDesign(bundle, previous = null) {
  const errors = [];
  const check = (ok, text) => { if (!ok) errors.push(text); };
  const index = (rows, label) => {
    const out = new Map();
    for (const row of rows) {
      check(typeof row.id === 'string' && !out.has(row.id), `${label}: duplicate/missing ID ${row.id}`);
      out.set(row.id, row);
    }
    return out;
  };
  const sources = index(bundle.sources, 'source');
  const requirements = index(bundle.requirements, 'requirement');
  const obligations = index(bundle.obligations, 'obligation');
  const oracles = index(bundle.oracles, 'oracle');
  const cases = index(bundle.cases, 'case');
  const gaps = index(bundle.gaps, 'gap');
  const refs = (ids, registry, label) => ids.forEach(id => check(registry.has(id), `${label}: unresolved ${id}`));
  for (const r of requirements.values()) refs(r.source_ids, sources, r.id);
  for (const o of oracles.values()) {
    refs(o.source_ids, sources, o.id);
    check(['SPEC', 'STANDARD', 'INVARIANT', 'OBSERVATION'].includes(o.type), `${o.id}: oracle type`);
    check(o.type !== 'SPEC' || o.source_ids.length > 0, `${o.id}: SPEC without source`);
  }
  for (const o of obligations.values()) {
    refs(o.requirement_ids, requirements, o.id);
    refs(o.source_ids, sources, o.id);
    refs(o.oracle_ids, oracles, o.id);
  }
  const covered = new Set();
  for (const c of cases.values()) {
    refs(c.coverage_ids, obligations, c.id);
    refs(c.requirement_ids, requirements, c.id);
    refs(c.gap_ids, gaps, c.id);
    check(['AI', 'HUMAN'].includes(c.origin), `${c.id}: origin`);
    check(c.human_review && Object.hasOwn(c.human_review, 'verdict'), `${c.id}: human review missing`);
    if (c.human_review?.verdict !== null) {
      check(Boolean(c.human_review?.source_ref), `${c.id}: human verdict without evidence`);
    }
    check(Array.isArray(c.revision_history), `${c.id}: revision history missing`);
    check(c.execution_status === 'Not Run' && c.actual === null && c.evidence.length === 0 && c.bug_links.length === 0,
      `${c.id}: fabricated execution in design export`);
    const steps = index(c.steps, c.id + '/step');
    for (const a of c.assertions) {
      check(steps.has(a.step_id), `${c.id}: assertion step unresolved`);
      refs(a.coverage_ids, obligations, a.id);
      refs(a.oracle_ids, oracles, a.id);
      check(a.coverage_ids.every(id => c.coverage_ids.includes(id)), `${c.id}: assertion outside case coverage`);
      const known = a.oracle_ids.some(id => oracles.get(id)?.type !== 'OBSERVATION' && oracles.has(id));
      check(known || a.expected === null, `${a.id}: observation invents expected`);
      if (c.readiness === 'READY' && known && a.expected !== null) {
        a.coverage_ids.forEach(id => covered.add(id));
      }
    }
    if (c.readiness === 'READY') check(c.steps.length > 0 && c.assertions.length > 0, `${c.id}: empty READY case`);
    if (previous) {
      const old = previous.cases.find(x => x.id === c.id);
      if (old) {
        check(c.origin === old.origin, `${c.id}: origin rewritten`);
        check(JSON.stringify(c.revision_history.slice(0, old.revision_history.length)) === JSON.stringify(old.revision_history), `${c.id}: history rewritten`);
        if (old.human_review.verdict !== null) check(JSON.stringify(c.human_review) === JSON.stringify(old.human_review), `${c.id}: human review overwritten`);
        const fields = ['data', 'steps', 'assertions', 'readiness'];
        if (fields.some(f => JSON.stringify(c[f]) !== JSON.stringify(old[f]))) {
          check(c.revision_history.length > old.revision_history.length, `${c.id}: revision has no history`);
        }
      }
    }
  }
  if (previous) for (const old of previous.obligations) check(obligations.has(old.id), `obligation removed: ${old.id}`);
  const active = [...obligations.values()].filter(o => o.disposition === 'IN_SCOPE' && o.feasibility === 'FEASIBLE');
  const numerator = active.filter(o => covered.has(o.id)).length;
  const requirementCoverage = [...requirements.values()].map(r => {
    const all = [...obligations.values()].filter(o => o.requirement_ids.includes(r.id) && o.disposition === 'IN_SCOPE');
    const count = all.filter(o => covered.has(o.id) && o.feasibility === 'FEASIBLE').length;
    return { id: r.id, status: all.length && count === all.length ? 'FULL' : count ? 'PARTIAL' : 'UNCOVERED' };
  });
  return { errors, designed: { numerator, denominator: active.length, percent: active.length ? numerator / active.length * 100 : null }, requirementCoverage,
    clarification: [...obligations.values()].filter(o => o.feasibility === 'UNKNOWN').map(o => o.id),
    executed: 0, verified: 0 };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = validateDesign(JSON.parse(await fs.readFile(process.argv[2], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (result.errors.length) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
