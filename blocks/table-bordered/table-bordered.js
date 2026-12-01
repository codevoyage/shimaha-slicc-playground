/**
 * Table bordered: a bordered data table (e.g. rights | description).
 * Content: one row per table row, one cell per column. The first row is the
 * header row.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');

  rows.forEach((row, i) => {
    const tr = document.createElement('tr');
    [...row.children].forEach((cell) => {
      const td = document.createElement(i === 0 ? 'th' : 'td');
      if (i === 0) td.scope = 'col';
      // unwrap a single paragraph so cells hold plain text
      const only = cell.children.length === 1 && cell.firstElementChild.tagName === 'P'
        && cell.textContent.trim() === cell.firstElementChild.textContent.trim();
      td.append(...(only ? cell.firstElementChild.childNodes : cell.childNodes));
      tr.append(td);
    });
    (i === 0 ? thead : tbody).append(tr);
  });

  if (thead.children.length) table.append(thead);
  table.append(tbody);

  const wrap = document.createElement('div');
  wrap.className = 'table-bordered-scroll';
  wrap.tabIndex = 0;
  wrap.setAttribute('role', 'region');
  wrap.setAttribute('aria-label', thead.textContent.trim() || 'Table');
  wrap.append(table);
  block.replaceChildren(wrap);
}
