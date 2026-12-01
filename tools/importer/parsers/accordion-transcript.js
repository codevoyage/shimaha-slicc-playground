/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-transcript. Base: accordion.
 * Source: https://www.suncorp.com.au/learn-about/my-car/safe-driving-tips.html
 * Selector: .sg-Accordion
 *
 * Block is 2 columns / one row per panel:
 *   cell 1: label (e.g. "Transcript")
 *   cell 2: body content (paragraphs)
 * Source pairs each button.sg-Accordion-label with the following
 * .sg-Accordion-content (by document order).
 */
export default function parse(element, { document }) {
  const root = element.matches('.sg-Accordion')
    ? element
    : element.querySelector('.sg-Accordion') || element;

  const labels = [...root.querySelectorAll('.sg-Accordion-label')];
  const contents = [...root.querySelectorAll('.sg-Accordion-content')];

  const cells = [];
  const count = Math.max(labels.length, contents.length);
  for (let i = 0; i < count; i += 1) {
    const labelEl = labels[i];
    const contentEl = contents[i];

    const labelText = (labelEl && labelEl.textContent.trim()) || 'Transcript';

    const body = [];
    if (contentEl) {
      // Unwrap the .default.rte wrapper; keep block-level children as-is.
      const inner = contentEl.querySelector(':scope > .rte, :scope > .default') || contentEl;
      [...inner.children].forEach((child) => {
        const text = child.textContent.replace(/ /g, ' ').trim();
        // Drop spacer paragraphs (e.g. <p>&nbsp;</p>) without media.
        if (!text && !child.querySelector('img, picture, iframe, video')) return;
        body.push(child);
      });
    }

    if (!body.length && !labelEl) continue;
    cells.push([labelText, body.length ? body : '']);
  }

  if (!cells.length) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-transcript', cells });
  element.replaceWith(block);
}
