/* eslint-disable */
/* global WebImporter */
/**
 * Parser for support-cta-blue. Base: support-cta.
 * Source: https://www.mayoclinic.org/executive-health (.cmp-support-cta-blue)
 *
 * Closing CTA banner on a blue gradient. Content is centered and stacked, so it
 * is authored as a single column / single content row holding the H2 heading,
 * the supporting paragraph, and the "Next Steps" button.
 */
export default function parse(element, { document }) {
  const root = element.matches('.cmp-support-cta-blue')
    ? element
    : element.querySelector('.cmp-support-cta-blue') || element;

  const contentCell = [];

  // Heading.
  const headingEl = root.querySelector('h2, h3, h1');
  if (headingEl) {
    const h = document.createElement('h2');
    h.textContent = headingEl.textContent.trim();
    contentCell.push(h);
  }

  // Supporting paragraph(s). Prefer direct children; fall back to any paragraph.
  let paras = Array.from(root.querySelectorAll(':scope > p'));
  if (paras.length === 0) paras = Array.from(root.querySelectorAll('p'));
  paras.forEach((p) => {
    const text = p.textContent.trim();
    if (!text) return;
    const np = document.createElement('p');
    np.innerHTML = p.innerHTML;
    contentCell.push(np);
  });

  // CTA button ("Next Steps").
  const ctaEl = root.querySelector('.cmp-link a, a.cmp-button, a.button, a');
  if (ctaEl) {
    const a = document.createElement('a');
    a.href = ctaEl.getAttribute('href') || '#';
    a.className = 'button';
    a.textContent = ctaEl.textContent.trim();
    contentCell.push(a);
  }

  if (contentCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Single column: one row, one cell holding all stacked content.
  const cells = [[contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'support-cta-blue', cells });
  element.replaceWith(block);
}
