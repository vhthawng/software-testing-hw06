#!/usr/bin/env node
/**
 * Zero-dependency OOXML (.xlsx) workbook generator for HW06 API Testing.
 * Pulls directly from canonical executed test-case JSONs, human extensions,
 * bug reports, and full-suite execution metadata so every count matches raw data.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = process.cwd();
const OUTPUT_XLSX = path.join(ROOT, 'HW06-Test-Cases-and-Summary.xlsx');

// ---------- Minimal CRC32 + ZIP writer ----------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  // Fixed DOS timestamp: 2026-12-09 05:15:00
  const dosTime = (5 << 11) | (15 << 5) | 0;
  const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 9;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const compBuf = zlib.deflateRawSync(rawBuf, { level: 6 });
    const crc = crc32(rawBuf);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 flag
    localHeader.writeUInt16LE(8, 8); // deflate
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compBuf.length, 18);
    localHeader.writeUInt32LE(rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compBuf);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 flag
    centralHeader.writeUInt16LE(8, 10); // deflate
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compBuf.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compBuf.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

// ---------- XML & OOXML helpers ----------
function xmlEscape(val) {
  const s = String(val ?? '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(colIdx1Based) {
  let n = colIdx1Based;
  let s = '';
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

// Style indices in styles.xml:
// 0: default text (wrapped, top align)
// 1: header (navy fill, bold white, centered)
// 2: section title (slate fill, bold dark, left)
// 3: bold label / total row (light gray fill, bold)
// 4: Pass / VALID (soft green)
// 5: Fail / Critical (soft red)
// 6: Inconclusive / INCOMPLETE / High (soft amber)
// 7: HUMAN origin (soft blue)
// 8: number cell (right align, bordered)
// 9: number bold total (light gray, bold, right align)
// 10: title banner (dark navy, 14pt bold white)
// 11: percent cell (0.0%, right align)
const STYLE = {
  TEXT: 0,
  HEADER: 1,
  SECTION: 2,
  BOLD: 3,
  GREEN: 4,
  RED: 5,
  AMBER: 6,
  BLUE: 7,
  NUM: 8,
  NUM_BOLD: 9,
  TITLE: 10,
  PCT: 11,
};

function buildStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="6">
    <font><sz val="10"/><color rgb="FF1F2937"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF7F1D1D"/><name val="Calibri"/></font>
  </fonts>
  <fills count="9">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E3A5F"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2E8F0"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="12">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1" applyBorder="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1" applyBorder="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="0" fontId="4" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyBorder="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="10" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyAlignment="1" applyBorder="1"><alignment horizontal="right" vertical="top"/></xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;
}

function buildWorksheetXml({ rows, colWidths, freezeRow = 1, autoFilterRange = null, merges = [] }) {
  const colsXml = colWidths
    .map((w, idx) => `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`)
    .join('');

  const sheetViewsXml = freezeRow > 0
    ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="${freezeRow}" topLeftCell="A${freezeRow + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`
    : `<sheetViews><sheetView workbookViewId="0"/></sheetViews>`;

  const rowXmls = rows.map((row, rIdx) => {
    const rNum = rIdx + 1;
    const htAttr = row.height ? ` ht="${row.height}" customHeight="1"` : '';
    const cellsXml = row.cells.map((cell, cIdx) => {
      if (cell === null || cell === undefined) return '';
      const ref = `${colLetter(cIdx + 1)}${rNum}`;
      const cObj = (typeof cell === 'object' && cell !== null && ('v' in cell || 'f' in cell))
        ? cell
        : { v: cell };
      const s = cObj.s ?? (typeof cObj.v === 'number' ? STYLE.NUM : STYLE.TEXT);
      if (cObj.f) {
        const cached = cObj.v !== undefined ? `<v>${xmlEscape(cObj.v)}</v>` : '';
        return `<c r="${ref}" s="${s}"><f>${xmlEscape(cObj.f)}</f>${cached}</c>`;
      }
      if (typeof cObj.v === 'number' && Number.isFinite(cObj.v)) {
        return `<c r="${ref}" s="${s}"><v>${cObj.v}</v></c>`;
      }
      const str = String(cObj.v ?? '');
      // Truncate safely under Excel's 32767 char cell limit
      const safeStr = str.length > 32000 ? `${str.slice(0, 31980)}... [truncated]` : str;
      return `<c r="${ref}" t="inlineStr" s="${s}"><is><t xml:space="preserve">${xmlEscape(safeStr)}</t></is></c>`;
    }).join('');
    return `<row r="${rNum}"${htAttr}>${cellsXml}</row>`;
  }).join('');

  const autoFilterXml = autoFilterRange ? `<autoFilter ref="${autoFilterRange}"/>` : '';
  const mergeXml = merges.length > 0
    ? `<mergeCells count="${merges.length}">${merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>`
    : '';

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${sheetViewsXml}
  <sheetFormatPr defaultRowHeight="18"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowXmls}</sheetData>
  ${autoFilterXml}
  ${mergeXml}
</worksheet>`;
}

// ---------- Formatters for canonical test-case JSON ----------
function joinArr(arr, sep = ', ') {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  return arr.join(sep);
}

function formatPreconditions(pre) {
  if (!pre) return '';
  if (typeof pre === 'string') return pre;
  if (Array.isArray(pre)) {
    return pre.map((p) => (typeof p === 'string' ? p : JSON.stringify(p))).join('\n');
  }
  return JSON.stringify(pre);
}

function formatSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return '';
  return steps.map((s, i) => {
    if (typeof s === 'string') return `${i + 1}. ${s}`;
    const actor = s.actor ? `[${s.actor}] ` : '';
    const op = s.operation || s.action || s.method_path || s.step || '';
    const note = s.note || s.description || s.payload_summary || '';
    return `${i + 1}. ${actor}${op}${note ? ` — ${note}` : ''}`.trim();
  }).join('\n');
}

function formatAssertions(assertions) {
  if (!Array.isArray(assertions) || assertions.length === 0) return '';
  return assertions.map((a) => {
    if (typeof a === 'string') return a;
    const id = a.id ? `[${a.id}] ` : '';
    const kind = a.kind ? `(${a.kind}) ` : '';
    const target = a.target || a.field || a.check || '';
    const expected = a.expected !== undefined ? (typeof a.expected === 'string' ? a.expected : JSON.stringify(a.expected)) : (a.condition || a.description || '');
    const oracle = a.oracle_id ? ` {oracle:${a.oracle_id}}` : '';
    return `${id}${kind}${target}${expected ? `: ${expected}` : ''}${oracle}`.trim();
  }).join('\n');
}

function formatActual(tc) {
  const a = tc.actual;
  if (!a) return '';
  if (typeof a === 'string') return a;
  const parts = [];
  if (a.server_crashed) parts.push('[SERVER CRASHED DURING CASE]');
  if (Array.isArray(a.failures) && a.failures.length > 0) {
    parts.push(...a.failures.map((f) => `FAIL [${f.source || f.test || 'check'}]: ${f.message || JSON.stringify(f)}`));
  }
  if (Array.isArray(a.assertions) && a.assertions.length > 0) {
    const failed = a.assertions.filter((x) => x.passed === false);
    const passed = a.assertions.filter((x) => x.passed === true);
    if (failed.length > 0) {
      parts.push(...failed.map((f) => `FAIL [${f.request || ''} ${f.name}]: ${f.error || 'failed'}`));
    }
    if (passed.length > 0) {
      parts.push(`Passed assertions (${passed.length}): ${passed.map((p) => p.name).join('; ')}`);
    }
  }
  if (a.notes) parts.push(String(a.notes));
  if (a.observation) parts.push(`Observation: ${typeof a.observation === 'string' ? a.observation : JSON.stringify(a.observation)}`);
  if (parts.length === 0) {
    parts.push(`Status=${tc.execution_status}; trace=${a.trace || tc.evidence || ''}`);
  }
  return parts.join('\n');
}

function formatEvidence(tc) {
  if (!tc.evidence && tc.actual && tc.actual.trace) return tc.actual.trace;
  if (typeof tc.evidence === 'string') return tc.evidence;
  if (Array.isArray(tc.evidence)) return tc.evidence.join('\n');
  if (tc.evidence && typeof tc.evidence === 'object') return tc.evidence.trace || tc.evidence.html || JSON.stringify(tc.evidence);
  return '';
}

function statusStyle(status) {
  if (status === 'Pass' || status === 'VALID') return STYLE.GREEN;
  if (status === 'Fail' || status === 'INVALID' || status === 'Critical') return STYLE.RED;
  if (status === 'Inconclusive' || status === 'INCOMPLETE' || status === 'High') return STYLE.AMBER;
  if (status === 'HUMAN') return STYLE.BLUE;
  return STYLE.TEXT;
}

function loadApiCases(apiId) {
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'api-tests', apiId, 'test-cases.executed.json'), 'utf8'));
  const cases = Array.isArray(raw) ? raw : raw.test_cases;
  const extRaw = JSON.parse(fs.readFileSync(path.join(ROOT, 'api-tests', apiId, 'human-extension.json'), 'utf8'));
  const extMap = new Map();
  for (const c of (extRaw.cases || [])) {
    extMap.set(c.id, c);
  }
  return { cases, extMap };
}

function buildApiSheet(apiId, endpointLabel) {
  const { cases, extMap } = loadApiCases(apiId);
  const headers = [
    'Case ID',
    'Origin',
    'Title / Scenario',
    'Endpoint / Operations',
    'Requirements',
    'Risks',
    'Techniques',
    'Coverage IDs',
    'Validity',
    'Readiness',
    'Preconditions',
    'Test Data (Summary)',
    'Steps',
    'Expected Assertions & Oracles',
    'Human Audit Verdict (§6.2)',
    'Audit Reason / Why AI Missed (§6.2/6.3)',
    'Human Correction / Revision',
    'Execution Status',
    'Actual Result Summary',
    'Bug / GitHub Issue Links',
    'Evidence Trace',
  ];

  const rows = [
    { height: 28, cells: headers.map((h) => ({ v: h, s: STYLE.HEADER })) },
  ];

  for (const tc of cases) {
    const hr = tc.human_review || {};
    const ext = extMap.get(tc.id);
    const verdict = tc.origin === 'HUMAN' ? 'HUMAN_ADDED' : (hr.verdict || '');
    const reasonOrWhy = tc.origin === 'HUMAN'
      ? (ext ? `Why AI missed: ${ext.why_ai_missed || ext.why_ai_missed_verbatim || ''}` : '')
      : (hr.reason || '');
    const correction = tc.origin === 'HUMAN'
      ? (ext ? `Expected (HUMAN): ${ext.expected_result || ext.expected_verbatim || ''}` : '')
      : (hr.correction || (tc.revision_history && tc.revision_history.length > 1
        ? tc.revision_history.slice(1).map((r) => `v${r.version}: ${r.reason}`).join('\n')
        : ''));

    const dataStr = tc.data ? (typeof tc.data === 'string' ? tc.data : JSON.stringify(tc.data)) : '';

    rows.push({
      cells: [
        { v: tc.id, s: STYLE.BOLD },
        { v: tc.origin || 'AI', s: tc.origin === 'HUMAN' ? STYLE.BLUE : STYLE.TEXT },
        { v: tc.title || '' },
        { v: joinArr(tc.operation_ids) || endpointLabel },
        { v: joinArr(tc.requirement_ids) },
        { v: joinArr(tc.risk_ids) },
        { v: joinArr(tc.techniques) },
        { v: joinArr(tc.coverage_ids) },
        { v: tc.validity || '' },
        { v: tc.readiness || '' },
        { v: formatPreconditions(tc.preconditions) },
        { v: dataStr },
        { v: formatSteps(tc.steps) },
        { v: formatAssertions(tc.assertions) },
        { v: verdict, s: verdict === 'HUMAN_ADDED' ? STYLE.BLUE : statusStyle(verdict) },
        { v: reasonOrWhy },
        { v: correction },
        { v: tc.execution_status || '', s: statusStyle(tc.execution_status) },
        { v: formatActual(tc) },
        { v: joinArr(tc.bug_links, '\n') },
        { v: formatEvidence(tc) },
      ],
    });
  }

  return {
    name: `${apiId} (${cases.length})`,
    rows,
    colWidths: [10, 9, 34, 22, 16, 16, 20, 22, 10, 18, 28, 30, 36, 42, 14, 34, 32, 14, 42, 34, 34],
    freezeRow: 1,
    autoFilterRange: `A1:${colLetter(headers.length)}${rows.length}`,
  };
}

// ---------- Bug catalog (15 verified distinct bug groups) ----------
const BUGS = [
  {
    id: 'API-A-001',
    api: 'API-A',
    severity: 'Medium',
    endpoint: 'PUT /api/users/me',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/1',
    file: 'bugs/API-A-001-phone-validation.md',
    repro: 'A-002 (and 9 invalid-phone/sequence variants)',
    source: 'AI (verified by Human Audit)',
    title: 'Invalid phone numbers (9 digits, 11 digits, non-0 prefix, letters, spaces, numeric coercion) are persisted',
    spec: 'FR-04: phone must be 10 digits starting with 0',
  },
  {
    id: 'API-A-002',
    api: 'API-A',
    severity: 'Critical',
    endpoint: 'PUT /api/users/me',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/2',
    file: 'bugs/API-A-002-role-escalation.md',
    repro: 'A-030 (and A-047, A-048 HUMAN multi-condition cases)',
    source: 'AI + HUMAN extension (A-047, A-048)',
    title: 'Client-supplied role="admin" in profile update persists privilege escalation into database',
    spec: 'FR-04 / SEC-06: regular user must not escalate role via profile update',
  },
  {
    id: 'API-B-001',
    api: 'API-B',
    severity: 'Critical',
    endpoint: 'POST /api/checkout',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/3',
    file: 'bugs/API-B-001-client-total-amount-trusted.md',
    repro: 'B-004..B-012, B-019, B-033, B-034, B-050 (13 cases)',
    source: 'AI + HUMAN extension (B-050)',
    title: 'Backend trusts client-tampered total_amount (0, negative, smaller/larger, null, empty body) instead of recalculating from cart',
    spec: 'FR-08: backend must compute total_amount from cart items, never trust client total_amount',
  },
  {
    id: 'API-B-002',
    api: 'API-B',
    severity: 'High',
    endpoint: 'POST /api/checkout',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/4',
    file: 'bugs/API-B-002-cart-not-cleared-after-checkout.md',
    repro: 'B-001, B-002, B-003, B-022, B-049 (HUMAN concurrency)',
    source: 'AI + HUMAN extension (B-049 concurrency)',
    title: 'Shopping cart is not cleared after successful checkout, enabling duplicate/concurrent orders from the same cart',
    spec: 'FR-08: cart must be cleared after checkout; no duplicate orders from one cart',
  },
  {
    id: 'API-B-003',
    api: 'API-B',
    severity: 'High',
    endpoint: 'PUT /api/admin/orders/:id/status',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/5',
    file: 'bugs/API-B-003-admin-order-status-missing-role-check.md',
    repro: 'B-030',
    source: 'AI (verified by Human Audit)',
    title: 'Regular authenticated user can call admin order-status endpoint to change order status (missing admin role check)',
    spec: 'FR-10 / FR-12 / SEC-03: only Admin may update order status',
  },
  {
    id: 'API-B-004',
    api: 'API-B',
    severity: 'High',
    endpoint: 'GET /api/orders/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/6',
    file: 'bugs/API-B-004-order-detail-idor-missing-ownership.md',
    repro: 'B-029',
    source: 'AI + Human Audit assertion strengthening',
    title: 'Any user (or unauthenticated caller) can view another user order details by ID (IDOR / BOLA)',
    spec: 'FR-11 / SEC-02 / SEC-03: user may only view own orders',
  },
  {
    id: 'API-B-005',
    api: 'API-B',
    severity: 'Medium',
    endpoint: 'PUT /api/orders/:id/cancel',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/7',
    file: 'bugs/API-B-005-user-can-cancel-shipping-order.md',
    repro: 'B-039',
    source: 'AI + Human Audit assertion strengthening',
    title: 'Regular user can cancel an order that is already in shipping state',
    spec: 'FR-10: user may only cancel orders in pending or confirmed state',
  },
  {
    id: 'API-B-006',
    api: 'API-B',
    severity: 'Medium',
    endpoint: 'PUT /api/admin/orders/:id/status',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/8',
    file: 'bugs/API-B-006-canceled-order-can-transition-to-delivered.md',
    repro: 'B-041',
    source: 'AI + Human Audit assertion strengthening',
    title: 'Admin can transition a canceled order (final state) to delivered',
    spec: 'FR-10: canceled is a terminal state; no outgoing transitions allowed',
  },
  {
    id: 'API-B-007',
    api: 'API-B',
    severity: 'Medium',
    endpoint: 'POST /api/cart',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/9',
    file: 'bugs/API-B-007-cart-duplicate-item-not-merged.md',
    repro: 'B-047 (HUMAN)',
    source: 'HUMAN extension only (B-047)',
    title: 'Adding the same product twice creates duplicate cart rows instead of merging quantity',
    spec: 'FR-07: adding existing product to cart increments quantity',
  },
  {
    id: 'API-C-001',
    api: 'API-C',
    severity: 'Critical',
    endpoint: 'PUT /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/10',
    file: 'bugs/API-C-001-missing-auth-and-admin-role-check.md',
    repro: 'C-029..C-034, C-043, C-049 (HUMAN) (8 cases)',
    source: 'AI + HUMAN extension (C-049)',
    title: 'Endpoint lacks JWT authentication and Admin role enforcement (unauthenticated/regular users can modify products)',
    spec: 'FR-12 / FR-15 / SEC-02 / SEC-03: Admin JWT required',
  },
  {
    id: 'API-C-002',
    api: 'API-C',
    severity: 'Critical',
    endpoint: 'PUT /api/products/:id -> GET /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/11',
    file: 'bugs/API-C-002-null-price-crashes-backend-server.md',
    repro: 'C-016, C-017, C-047 (HUMAN empty body {}) (3 cases)',
    source: 'AI + HUMAN extension (C-047)',
    title: 'Missing/null price persists NULL and causes unhandled TypeError (row.price.toString() at server.js:162), crashing Node.js backend (DoS)',
    spec: 'FR-15: price is required and > 0; server must not crash on invalid input',
  },
  {
    id: 'API-C-003',
    api: 'API-C',
    severity: 'High',
    endpoint: 'PUT /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/12',
    file: 'bugs/API-C-003-invalid-price-accepted.md',
    repro: 'C-011, C-012, C-013, C-018, C-039 (5 cases)',
    source: 'AI (verified by Human Audit)',
    title: 'Zero (0), negative (-1, -1000), and non-numeric ("free") prices are accepted and persisted',
    spec: 'FR-15: price must be strictly > 0',
  },
  {
    id: 'API-C-004',
    api: 'API-C',
    severity: 'Medium',
    endpoint: 'PUT /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/13',
    file: 'bugs/API-C-004-invalid-name-accepted.md',
    repro: 'C-004, C-005, C-007, C-008 (4 cases)',
    source: 'AI (verified by Human Audit)',
    title: 'Empty string, >255-char, null, and missing product names are accepted and persisted',
    spec: 'FR-15: name is required, 1..255 characters',
  },
  {
    id: 'API-C-005',
    api: 'API-C',
    severity: 'Medium',
    endpoint: 'PUT /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/14',
    file: 'bugs/API-C-005-invalid-category-id-accepted.md',
    repro: 'C-020..C-023, C-045, C-046, C-048 (HUMAN) (7 cases)',
    source: 'AI + HUMAN extensions (C-045, C-046, C-048)',
    title: 'Non-existent, deleted, zero, negative, null, missing, and non-numeric category_id accepted without FK check',
    spec: 'FR-15: category_id must reference an existing category',
  },
  {
    id: 'API-C-006',
    api: 'API-C',
    severity: 'Medium',
    endpoint: 'GET /api/products/:id',
    issue: 'https://github.com/vhthawng/software-testing-hw06/issues/15',
    file: 'bugs/API-C-006-get-product-price-type-inconsistency.md',
    repro: 'C-044 (Human Audit added type-consistency assertion)',
    source: 'Human Audit refinement (C-044)',
    title: 'GET /api/products/:id returns price as string for even product IDs and number for odd product IDs',
    spec: 'API §3.3 / Consistency: product response field types must be consistent across IDs',
  },
];

function buildBugSheet() {
  const headers = [
    'Bug ID', 'API', 'Severity', 'Endpoint', 'Title / Root Cause', 'Violated Requirement',
    'Reproducing Cases', 'Discovery Source', 'GitHub Issue URL', 'Markdown Report',
  ];
  const rows = [
    { height: 26, cells: headers.map((h) => ({ v: h, s: STYLE.HEADER })) },
    ...BUGS.map((b) => ({
      cells: [
        { v: b.id, s: STYLE.BOLD },
        { v: b.api, s: STYLE.BOLD },
        { v: b.severity, s: statusStyle(b.severity) },
        { v: b.endpoint },
        { v: b.title },
        { v: b.spec },
        { v: b.repro },
        { v: b.source, s: b.source.includes('HUMAN') || b.source.includes('Human') ? STYLE.BLUE : STYLE.TEXT },
        { v: b.issue },
        { v: b.file },
      ],
    })),
  ];
  return {
    name: `Bug Summary (${BUGS.length})`,
    rows,
    colWidths: [12, 8, 11, 28, 48, 34, 28, 28, 46, 40],
    freezeRow: 1,
    autoFilterRange: `A1:${colLetter(headers.length)}${rows.length}`,
  };
}

function buildHumanExtensionSheet(allApis) {
  const headers = [
    'API', 'Case ID', 'Scenario (HUMAN)', 'Expected Result (HUMAN)', 'Why AI Missed',
    'Execution Status', 'Bug Discovered / Linked', 'Source Audit Ref',
  ];
  const rows = [
    { height: 26, cells: headers.map((h) => ({ v: h, s: STYLE.HEADER })) },
  ];
  for (const { apiId, cases, extMap } of allApis) {
    for (const tc of cases.filter((c) => c.origin === 'HUMAN')) {
      const ext = extMap.get(tc.id) || {};
      rows.push({
        cells: [
          { v: apiId, s: STYLE.BOLD },
          { v: tc.id, s: STYLE.BLUE },
          { v: ext.scenario || ext.scenario_verbatim || tc.title },
          { v: ext.expected_result || ext.expected_verbatim || '' },
          { v: ext.why_ai_missed || ext.why_ai_missed_verbatim || '' },
          { v: tc.execution_status, s: statusStyle(tc.execution_status) },
          { v: joinArr(tc.bug_links, '\n') || 'None (verified Pass/Inconclusive)' },
          { v: ext.source_ref || (apiId === 'API-B' ? 'audit-evidence/antigravity-conversation.md#AG-T07' : apiId === 'API-C' ? 'audit-evidence/antigravity-conversation.md#AG-T10' : 'audit-evidence/live-conversation.md#m002586') },
        ],
      });
    }
  }
  return {
    name: 'Human Extensions (18)',
    rows,
    colWidths: [8, 10, 40, 38, 42, 15, 44, 42],
    freezeRow: 1,
    autoFilterRange: `A1:${colLetter(headers.length)}${rows.length}`,
  };
}

function buildSummarySheet(statsByApi) {
  const rows = [];
  const merges = [];

  rows.push({
    height: 30,
    cells: [{ v: 'HW06 — API TESTING: TEST CASES & EXECUTION SUMMARY (VÕ HỮU THẮNG — 23120355)', s: STYLE.TITLE }, null, null, null, null, null, null, null, null, null, null],
  });
  merges.push('A1:K1');

  rows.push({ cells: [{ v: 'Student / MSSV', s: STYLE.BOLD }, { v: 'Võ Hữu Thắng — 23120355' }, { v: 'SUT Baseline', s: STYLE.BOLD }, { v: 'eshop-sut @ 85af3ba875c88283615e22cb108f13e2fccaf0e9 (unmodified)' }] });
  merges.push('D2:K2');
  rows.push({ cells: [{ v: 'GitHub Repository', s: STYLE.BOLD }, { v: 'https://github.com/vhthawng/software-testing-hw06' }, { v: 'Full Suite Run ID', s: STYLE.BOLD }, { v: 'Local: 1796766658278-faa9150c | GitHub Actions CI: 48170414535 (100% match)' }] });
  merges.push('D3:K3');
  rows.push({ cells: [{ v: 'Mandatory Header', s: STYLE.BOLD }, { v: 'X-Student-Id: 23120355 (all requests via pre-request script)' }, { v: 'AI Tools Declared', s: STYLE.BOLD }, { v: 'Codex (Phase 0 -> API-A); Antigravity (API-A Issue #2 -> Phase 5)' }] });
  merges.push('D4:K4');

  rows.push({ cells: [] });

  // Section 1: Execution Summary by API
  rows.push({ height: 22, cells: [{ v: '1. Test Suite & Execution Summary by API (Formula-Linked)', s: STYLE.SECTION }] });
  merges.push('A6:K6');

  const execHeaders = [
    'API', 'Pool / Feature', 'Endpoint', 'AI Cases (Post-Split)', 'HUMAN Added', 'Total Unique Cases',
    'Pass', 'Fail', 'Inconclusive', 'Blocked', 'Distinct Bugs (#Issues)',
  ];
  rows.push({ height: 26, cells: execHeaders.map((h) => ({ v: h, s: STYLE.HEADER })) });

  const apiMeta = [
    { id: 'API-A', pool: 'Pool A — FR-04 Profile', ep: 'PUT /api/users/me', sheet: 'API-A (48)', bugs: 2 },
    { id: 'API-B', pool: 'Pool B — FR-08/FR-10 Checkout', ep: 'POST /api/checkout', sheet: 'API-B (52)', bugs: 7 },
    { id: 'API-C', pool: 'Pool C — FR-15/FR-12 Products', ep: 'PUT /api/products/:id', sheet: 'API-C (51)', bugs: 6 },
  ];

  apiMeta.forEach((m, i) => {
    const st = statsByApi[m.id];
    const r = 8 + i;
    const sName = `'${m.sheet}'`;
    rows.push({
      cells: [
        { v: m.id, s: STYLE.BOLD },
        { v: m.pool },
        { v: m.ep },
        { f: `COUNTIF(${sName}!B:B,"AI")`, v: st.ai, s: STYLE.NUM },
        { f: `COUNTIF(${sName}!B:B,"HUMAN")`, v: st.human, s: STYLE.NUM },
        { f: `D${r}+E${r}`, v: st.total, s: STYLE.NUM_BOLD },
        { f: `COUNTIF(${sName}!R:R,"Pass")`, v: st.Pass, s: STYLE.GREEN },
        { f: `COUNTIF(${sName}!R:R,"Fail")`, v: st.Fail, s: STYLE.RED },
        { f: `COUNTIF(${sName}!R:R,"Inconclusive")`, v: st.Inconclusive, s: STYLE.AMBER },
        { f: `COUNTIF(${sName}!R:R,"Blocked")`, v: st.Blocked, s: STYLE.NUM },
        { v: m.bugs, s: STYLE.NUM },
      ],
    });
  });

  rows.push({
    cells: [
      { v: 'TOTAL', s: STYLE.BOLD },
      { v: '3 Target APIs (Pool A, B, C)', s: STYLE.BOLD },
      { v: 'Full Regression Suite', s: STYLE.BOLD },
      { f: 'SUM(D8:D10)', v: 133, s: STYLE.NUM_BOLD },
      { f: 'SUM(E8:E10)', v: 18, s: STYLE.NUM_BOLD },
      { f: 'SUM(F8:F10)', v: 151, s: STYLE.NUM_BOLD },
      { f: 'SUM(G8:G10)', v: 44, s: STYLE.NUM_BOLD },
      { f: 'SUM(H8:H10)', v: 65, s: STYLE.NUM_BOLD },
      { f: 'SUM(I8:I10)', v: 42, s: STYLE.NUM_BOLD },
      { f: 'SUM(J8:J10)', v: 0, s: STYLE.NUM_BOLD },
      { f: 'SUM(K8:K10)', v: 15, s: STYLE.NUM_BOLD },
    ],
  });

  rows.push({ cells: [] });

  // Section 2: Human Audit Summary (§6.2)
  rows.push({ height: 22, cells: [{ v: '2. Human Audit Verdicts (§6.2) on AI-Generated Test Cases', s: STYLE.SECTION }] });
  merges.push('A13:K13');

  const auditHeaders = [
    'API', 'Original AI Cases Audited', 'VALID', 'INVALID', 'INCOMPLETE (Original)',
    'VALID Rate', 'INCOMPLETE Rate', 'Post-Split AI Cases', 'AI Cases Revised after Audit',
    'Recalculated AI-only Coverage', 'Notes',
  ];
  rows.push({ height: 26, cells: auditHeaders.map((h) => ({ v: h, s: STYLE.HEADER })) });

  const auditRows = [
    ['API-A', 42, 25, 0, 17, 25 / 42, 17 / 42, 42, 10, 'Per API-A coverage-matrix.md', 'Expired JWT fixture fixed for A-029; original INCOMPLETE preserved'],
    ['API-B', 46, 20, 0, 26, 20 / 46, 26 / 46, 46, 17, '42/46 (91.30%) obligations', 'B-026/029/031/039-043 strengthened; original INCOMPLETE preserved'],
    ['API-C', 44, 27, 0, 17, 27 / 44, 17 / 44, 45, 12, '33/39 (84.62%) obligations', 'C-024 split into C-024 & C-024B (+1 post-split INCOMPLETE); C-044 caught API-C-006'],
  ];

  auditRows.forEach((ar, idx) => {
    const r = 15 + idx;
    rows.push({
      cells: [
        { v: ar[0], s: STYLE.BOLD },
        { v: ar[1], s: STYLE.NUM },
        { v: ar[2], s: STYLE.GREEN },
        { v: ar[3], s: STYLE.NUM },
        { v: ar[4], s: STYLE.AMBER },
        { f: `C${r}/B${r}`, v: ar[5], s: STYLE.PCT },
        { f: `E${r}/B${r}`, v: ar[6], s: STYLE.PCT },
        { v: ar[7], s: STYLE.NUM },
        { v: ar[8], s: STYLE.NUM },
        { v: ar[9] },
        { v: ar[10] },
      ],
    });
  });

  rows.push({
    cells: [
      { v: 'TOTAL', s: STYLE.BOLD },
      { f: 'SUM(B15:B17)', v: 132, s: STYLE.NUM_BOLD },
      { f: 'SUM(C15:C17)', v: 72, s: STYLE.NUM_BOLD },
      { f: 'SUM(D15:D17)', v: 0, s: STYLE.NUM_BOLD },
      { f: 'SUM(E15:E17)', v: 60, s: STYLE.NUM_BOLD },
      { f: 'C18/B18', v: 72 / 132, s: STYLE.PCT },
      { f: 'E18/B18', v: 60 / 132, s: STYLE.PCT },
      { f: 'SUM(H15:H17)', v: 133, s: STYLE.NUM_BOLD },
      { f: 'SUM(I15:I17)', v: 39, s: STYLE.NUM_BOLD },
      { v: 'All gaps kept explicit', s: STYLE.BOLD },
      { v: 'Human audit verdicts never overwritten by execution results', s: STYLE.BOLD },
    ],
  });

  rows.push({ cells: [] });

  // Section 3: CI/CD Milestones
  rows.push({ height: 22, cells: [{ v: '3. CI/CD Pipeline Milestones (GitHub Actions)', s: STYLE.SECTION }] });
  merges.push('A20:K20');

  const ciHeaders = ['Milestone', 'Commit SHA', 'Scope', 'Run ID', 'Pass', 'Fail', 'Inconclusive', 'Blocked', 'Pipeline Status', 'GitHub Actions URL', 'Purpose'];
  rows.push({ height: 24, cells: ciHeaders.map((h) => ({ v: h, s: STYLE.HEADER })) });

  const ciData = [
    ['Milestone 1 (Green)', '5bedead', '2 cases (A-003, A-004)', '48114952562', 2, 0, 0, 0, 'success', 'https://github.com/vhthawng/software-testing-hw06/actions/runs/48114952562', 'Sample all-passing CI run'],
    ['Milestone 2 (Red)', 'bdae8c7', '3 cases (+A-002 bug)', '48115249862', 2, 1, 0, 0, 'failure', 'https://github.com/vhthawng/software-testing-hw06/actions/runs/48115249862', 'Sample 1-failing CI run (Issue #1)'],
    ['API-A Full', '485d315', '48 cases (API-A)', '48117255609', 19, 14, 15, 0, 'failure', 'https://github.com/vhthawng/software-testing-hw06/actions/runs/48117255609', 'Expanded API-A suite on real SUT'],
    ['Full Suite (3 APIs)', '08bd680', '151 cases (A+B+C)', '48170414535', 44, 65, 42, 0, 'failure', 'https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535', 'Full 3-API regression (15 real bugs, 0 Blocked)'],
  ];

  for (const c of ciData) {
    rows.push({
      cells: [
        { v: c[0], s: STYLE.BOLD },
        { v: c[1] },
        { v: c[2] },
        { v: c[3] },
        { v: c[4], s: STYLE.NUM },
        { v: c[5], s: STYLE.NUM },
        { v: c[6], s: STYLE.NUM },
        { v: c[7], s: STYLE.NUM },
        { v: c[8], s: c[8] === 'success' ? STYLE.GREEN : STYLE.RED },
        { v: c[9] },
        { v: c[10] },
      ],
    });
  }

  rows.push({ cells: [] });

  // Section 4: Self-Assessment Template (HUMAN fills)
  rows.push({ height: 22, cells: [{ v: '4. Self-Assessment Template (§15 — For Student to Complete Before Submission)', s: STYLE.SECTION }] });
  merges.push('A27:K27');
  rows.push({ height: 22, cells: [{ v: 'No.', s: STYLE.HEADER }, { v: 'Criteria', s: STYLE.HEADER }, { v: 'Max Grade', s: STYLE.HEADER }, { v: 'Self-Assessed Grade (HUMAN)', s: STYLE.HEADER }] });
  rows.push({ cells: [{ v: 1, s: STYLE.NUM }, { v: 'API 1 (API-A: PUT /api/users/me) — full pipeline' }, { v: 30, s: STYLE.NUM }, { v: '[HUMAN fills]', s: STYLE.AMBER }] });
  rows.push({ cells: [{ v: 2, s: STYLE.NUM }, { v: 'API 2 (API-B: POST /api/checkout) — full pipeline' }, { v: 30, s: STYLE.NUM }, { v: '[HUMAN fills]', s: STYLE.AMBER }] });
  rows.push({ cells: [{ v: 3, s: STYLE.NUM }, { v: 'API 3 (API-C: PUT /api/products/:id) — full pipeline' }, { v: 30, s: STYLE.NUM }, { v: '[HUMAN fills]', s: STYLE.AMBER }] });
  rows.push({ cells: [{ v: 4, s: STYLE.NUM }, { v: 'Agent Skills (AI-driven test generator + diagram + pseudocode + demo)' }, { v: 10, s: STYLE.NUM }, { v: '[HUMAN fills]', s: STYLE.AMBER }] });
  rows.push({ cells: [{ v: '', s: STYLE.BOLD }, { v: 'Total', s: STYLE.BOLD }, { f: 'SUM(C29:C32)', v: 100, s: STYLE.NUM_BOLD }, { v: '[HUMAN fills 000-100]', s: STYLE.AMBER }] });

  return {
    name: 'Test Summary',
    rows,
    colWidths: [18, 28, 24, 18, 16, 16, 13, 14, 18, 30, 38],
    freezeRow: 0,
    merges,
  };
}

function main() {
  const apiDefs = [
    { apiId: 'API-A', endpoint: 'PUT /api/users/me' },
    { apiId: 'API-B', endpoint: 'POST /api/checkout' },
    { apiId: 'API-C', endpoint: 'PUT /api/products/:id' },
  ];

  const loaded = apiDefs.map((d) => ({ ...d, ...loadApiCases(d.apiId) }));
  const statsByApi = {};
  for (const item of loaded) {
    const st = { ai: 0, human: 0, total: item.cases.length, Pass: 0, Fail: 0, Inconclusive: 0, Blocked: 0 };
    for (const c of item.cases) {
      if (c.origin === 'HUMAN') st.human++; else st.ai++;
      st[c.execution_status] = (st[c.execution_status] || 0) + 1;
    }
    statsByApi[item.apiId] = st;
  }

  const sheets = [
    buildSummarySheet(statsByApi),
    buildApiSheet('API-A', 'PUT /api/users/me'),
    buildApiSheet('API-B', 'POST /api/checkout'),
    buildApiSheet('API-C', 'PUT /api/products/:id'),
    buildBugSheet(),
    buildHumanExtensionSheet(loaded),
  ];

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  ${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('\n  ')}
</Types>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    ${sheets.map((s, i) => `<sheet name="${xmlEscape(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('\n    ')}
  </sheets>
</workbook>`;

  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('\n  ')}
  <Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const entries = [
    { name: '[Content_Types].xml', data: contentTypes },
    { name: '_rels/.rels', data: rootRels },
    { name: 'xl/workbook.xml', data: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', data: wbRels },
    { name: 'xl/styles.xml', data: buildStylesXml() },
    ...sheets.map((s, i) => ({
      name: `xl/worksheets/sheet${i + 1}.xml`,
      data: buildWorksheetXml(s),
    })),
  ];

  const zipBuffer = buildZip(entries);
  fs.writeFileSync(OUTPUT_XLSX, zipBuffer);

  console.log(JSON.stringify({
    ok: true,
    output: path.relative(ROOT, OUTPUT_XLSX),
    bytes: zipBuffer.length,
    sheets: sheets.map((s) => ({ name: s.name, rows: s.rows.length })),
    statsByApi,
  }, null, 2));
}

main();
