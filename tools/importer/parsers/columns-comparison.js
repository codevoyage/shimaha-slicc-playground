/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-comparison (Agibank). Base: columns.
 * Root: main > section[data-slice-type="comparison_cards"] > div > div.mt-16.flex.flex-wrap
 * Panels: [data-testid^="comparison_cards-card-"] (fallback: direct children).
 *
 * Content model (blocks/columns-comparison/README.md): one row, one cell per panel:
 * heading, text or list, optional button. Decorative <svg> filters and empty
 * fine-print divs are skipped.
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

function cta(a, document) {
  const link = document.createElement('a');
  link.href = a.getAttribute('href') || '#';
  link.textContent = a.textContent.replace(/\s+/g, ' ').trim();
  const p = document.createElement('p');
  p.append(link);
  return p;
}

function collectText(root, document) {
  const out = [];
  root.querySelectorAll(TEXT_SEL).forEach((el) => {
    const anc = el.parentElement && el.parentElement.closest(TEXT_SEL);
    if (anc && anc !== root && root.contains(anc)) return;
    if (!el.textContent.trim()) return;
    out.push(el.tagName === 'A' ? cta(el, document) : el);
  });
  return out;
}

export default function parse(element, { document }) {
  let panels = [...element.querySelectorAll('[data-testid^="comparison_cards-card-"]')];
  if (!panels.length) panels = [...element.children];
  panels = panels.filter((p) => !panels.some((o) => o !== p && o.contains(p)));

  const row = panels.map((panel) => collectText(panel, document)).filter((c) => c.length);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-comparison', cells: [row] });
  element.replaceWith(block);
}
