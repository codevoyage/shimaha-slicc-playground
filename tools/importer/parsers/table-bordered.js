/* eslint-disable */
/* global WebImporter */
/**
 * Parser for table-bordered (Agibank, legal-document template). Base: table (library "Table (bordered)").
 * Root:
 *   main > section > section[data-slice-type="table"]  (Prismic table slice wrapping a <table>)
 *   The root may also be the <table> itself.
 *
 * Content model (library Table convention): block-name row, then one block row per table row,
 * one cell per column. The first data row is the header row (the block renders it as <th>).
 * Rows come from thead tr, then tbody tr, then any tr directly under the table, then tfoot tr.
 * Each cell's child nodes (p, strong, links, lists) are moved into a <div>. Fully empty rows
 * are skipped; short rows are padded so the table stays rectangular. If no rows are found
 * the element is left untouched.
 *
 * Variant: none.
 */
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

function rowIsEmpty(tr) {
  if (norm(tr.textContent)) return false;
  return !tr.querySelector('img, picture, video, iframe');
}

function cellContent(document, cell) {
  const div = document.createElement('div');
  while (cell.firstChild) div.append(cell.firstChild);
  return div;
}

export default function parse(element, { document }) {
  const table = element.matches('table') ? element : element.querySelector('table');
  if (!table) return;

  const rows = [];
  const pushRows = (list) => list.forEach((tr) => {
    if (!rows.includes(tr)) rows.push(tr);
  });
  pushRows([...table.querySelectorAll(':scope > thead > tr')]);
  pushRows([...table.querySelectorAll(':scope > tbody > tr')]);
  pushRows([...table.querySelectorAll(':scope > tr')]);
  pushRows([...table.querySelectorAll(':scope > tfoot > tr')]);

  const kept = rows.filter((tr) => !rowIsEmpty(tr));
  if (!kept.length) return;

  const cells = kept.map((tr) => [...tr.querySelectorAll(':scope > th, :scope > td')]
    .map((c) => cellContent(document, c)));

  const width = Math.max(...cells.map((r) => r.length));
  cells.forEach((r) => {
    while (r.length < width) r.push('');
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'table-bordered', cells });
  element.replaceWith(block);
}
