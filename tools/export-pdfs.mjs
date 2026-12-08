#!/usr/bin/env node
/**
 * Zero-dependency Markdown -> Print-styled HTML -> PDF exporter for HW06.
 * Renders offline local HTML silently via headless Edge/Chrome (--headless=new --print-to-pdf).
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const TMP_DIR = path.join(ROOT, 'tmp', 'pdf-build');

const TARGETS = [
  { md: 'REPORT.md', pdf: 'REPORT.pdf', title: 'HW06 — API Testing Main Report' },
  { md: 'BUG-REPORT.md', pdf: 'BUG-REPORT.pdf', title: 'HW06 — Consolidated Bug Report' },
  { md: 'AI-Critique.md', pdf: 'AI-Critique.pdf', title: 'HW06 — AI Critique' },
  { md: 'AI-Audit-Report.md', pdf: 'AI-Audit-Report.pdf', title: 'HW06 — AI Audit Report' },
  { md: 'docs/CI-REPORT.md', pdf: 'docs/CI-REPORT.pdf', title: 'HW06 — CI/CD Report' },
];

function findBrowser() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No headless Chromium/Edge binary found for PDF export.');
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveImageSrc(rawSrc, mdDir) {
  if (/^https?:\/\//i.test(rawSrc) || rawSrc.startsWith('file://')) return rawSrc;
  const decoded = decodeURIComponent(rawSrc);
  const abs = path.resolve(mdDir, decoded);
  if (fs.existsSync(abs)) return pathToFileURL(abs).href;
  return rawSrc;
}

function renderInline(text, mdDir) {
  const codeTokens = [];
  let s = String(text).replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `@@CODE${idx}@@`;
  });

  s = escapeHtml(s);
  // Allow explicit <br> and <mark> tags present in audit tables
  s = s.replace(/&lt;br\s*\/?&gt;/gi, '<br>');
  s = s.replace(/&lt;mark&gt;(.*?)&lt;\/mark&gt;/gi, '<mark>$1</mark>');
  // Images ![alt](src)
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const resolved = resolveImageSrc(src, mdDir);
    return `<figure><img src="${resolved}" alt="${alt}"/><figcaption>${alt}</figcaption></figure>`;
  });
  // Links [label](href)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    return `<a href="${href}">${label}</a>`;
  });
  // Bold **text**
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic *text* or _text_
  s = s.replace(/(^|[\s(])\*([^*]+)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[\s(])_([^_]+)_(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');

  // Restore inline code spans
  s = s.replace(/@@CODE(\d+)@@/g, (_, i) => codeTokens[Number(i)]);
  return s;
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((c) => c.trim());
}

function markdownToHtml(md, mdDir) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip HTML comment markers (<!-- BEGIN ... -->)
    if (/^\s*<!--.*-->\s*$/.test(line)) {
      i++;
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Fenced code block
    const fence = line.match(/^```(.*)$/);
    if (fence) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      html.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^\s*---+\s*$/.test(line)) {
      html.push('<hr/>');
      i++;
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      html.push(`<h${level}>${renderInline(hMatch[2].trim(), mdDir)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      html.push(`<blockquote>${renderInline(qLines.join(' '), mdDir)}</blockquote>`);
      continue;
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headerCells = splitTableRow(line);
      i += 2; // skip header + separator
      const bodyRows = [];
      while (i < lines.length && lines[i].trim() !== '' && lines[i].includes('|')) {
        bodyRows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headerCells.map((c) => `<th>${renderInline(c, mdDir)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, mdDir)}</td>`).join('')}</tr>`).join('')}</tbody>`;
      html.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\s*[-*]\s+/, '');
        items.push(`<li>${renderInline(text, mdDir)}</li>`);
        i++;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\s*\d+\.\s+/, '');
        items.push(`<li>${renderInline(text, mdDir)}</li>`);
        i++;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Standalone image line
    if (/^\s*!\[[^\]]*\]\([^)]+\)\s*$/.test(line)) {
      html.push(renderInline(line.trim(), mdDir));
      i++;
      continue;
    }

    // Paragraph (join contiguous plain lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,6}\s|```|\s*---+\s*$|\s*>\s?|\s*[-*]\s+|\s*\d+\.\s+|\s*<!--)/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      pLines.push(lines[i]);
      i++;
    }
    html.push(`<p>${renderInline(pLines.join(' '), mdDir)}</p>`);
  }

  return html.join('\n');
}

function wrapHtml(bodyHtml, title) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8"/>
<title>${escapeHtml(title)}</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  body {
    font-family: "Segoe UI", Arial, "Noto Sans", sans-serif;
    font-size: 10pt;
    line-height: 1.5;
    color: #1f2937;
    max-width: 100%;
  }
  h1 { font-size: 17pt; color: #0f172a; border-bottom: 2px solid #1e3a5f; padding-bottom: 6px; margin-top: 0; }
  h2 { font-size: 13pt; color: #1e3a5f; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-top: 18px; page-break-after: avoid; }
  h3 { font-size: 11pt; color: #1e293b; margin-top: 13px; page-break-after: avoid; }
  h4 { font-size: 10.2pt; color: #334155; margin-top: 10px; page-break-after: avoid; }
  p { margin: 6px 0 9px 0; text-align: justify; }
  ul, ol { margin: 5px 0 9px 0; padding-left: 20px; }
  li { margin-bottom: 3px; }
  blockquote {
    border-left: 3.5px solid #1e3a5f;
    background: #f8fafc;
    margin: 8px 0 10px 0;
    padding: 7px 11px;
    color: #334155;
    font-size: 9.4pt;
  }
  code {
    font-family: Consolas, "Courier New", monospace;
    background: #f1f5f9;
    padding: 1px 4px;
    border-radius: 3px;
    font-size: 8.8pt;
    color: #0f172a;
  }
  pre {
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    padding: 8px 10px;
    overflow-x: auto;
    font-size: 8.2pt;
    line-height: 1.4;
    page-break-inside: avoid;
  }
  pre code { background: none; padding: 0; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 9px 0 12px 0;
    font-size: 8.5pt;
    table-layout: auto;
    word-wrap: break-word;
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: 5px 6px;
    vertical-align: top;
    text-align: left;
  }
  th {
    background: #1e3a5f;
    color: #ffffff;
    font-weight: 600;
  }
  tr:nth-child(even) td { background: #f8fafc; }
  tr { page-break-inside: avoid; }
  a { color: #1d4ed8; text-decoration: none; word-break: break-word; }
  hr { border: none; border-top: 1px solid #cbd5e1; margin: 14px 0; }
  figure { margin: 10px 0 12px 0; text-align: center; page-break-inside: avoid; }
  figure img { max-width: 100%; max-height: 155mm; border: 1px solid #cbd5e1; border-radius: 4px; }
  figcaption { font-size: 8.5pt; color: #475569; margin-top: 4px; font-style: italic; }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

function main() {
  const browser = findBrowser();
  fs.mkdirSync(TMP_DIR, { recursive: true });
  const results = [];

  for (const t of TARGETS) {
    const mdPath = path.join(ROOT, t.md);
    const pdfPath = path.join(ROOT, t.pdf);
    const mdContent = fs.readFileSync(mdPath, 'utf8');
    const body = markdownToHtml(mdContent, path.dirname(mdPath));
    const html = wrapHtml(body, t.title);
    const htmlPath = path.join(TMP_DIR, `${path.basename(t.md, '.md')}.html`);
    fs.writeFileSync(htmlPath, html, 'utf8');

    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-extensions',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ], { stdio: 'pipe', timeout: 60000 });

    const buf = fs.readFileSync(pdfPath);
    const header = buf.slice(0, 5).toString('ascii');
    if (header !== '%PDF-') {
      throw new Error(`Invalid PDF header for ${t.pdf}: ${header}`);
    }
    const pages = (buf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    results.push({ md: t.md, pdf: t.pdf, bytes: buf.length, pages });
  }

  fs.rmSync(TMP_DIR, { recursive: true, force: true });
  console.log(JSON.stringify({ ok: true, browser, results }, null, 2));
}

main();
