/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-header. Base: columns.
 * Source: https://www.mayoclinic.org/executive-health (.cmp-column-control)
 *
 * Section-intro header row (2 columns, 1 content row):
 *   Cell 1: H2 heading (left)
 *   Cell 2: CTA button (right)
 */
export default function parse(element, { document }) {
  const root = element.matches('.cmp-column-control')
    ? element
    : element.querySelector('.cmp-column-control') || element;

  // Heading (preserve inline markup such as <br>).
  const headingEl = root.querySelector(
    '.cmp-text__rich-content h2, .cmp-text h2, h2, h3',
  );
  let headingCell = '';
  if (headingEl) {
    const h = document.createElement('h2');
    h.innerHTML = headingEl.innerHTML;
    headingCell = h;
  }

  // CTA button.
  const ctaEl = root.querySelector('.cmp-link a, a.cmp-button, a.button');
  let ctaCell = '';
  if (ctaEl) {
    const a = document.createElement('a');
    a.href = ctaEl.getAttribute('href') || '#';
    a.className = 'button';
    a.textContent = ctaEl.textContent.trim();
    ctaCell = a;
  }

  if (!headingCell && !ctaCell) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [[headingCell, ctaCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-header', cells });
  element.replaceWith(block);
}
