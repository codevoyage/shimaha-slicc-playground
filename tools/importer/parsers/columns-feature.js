/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature. Base: columns.
 * Source: https://www.mayoclinic.org/executive-health (.cmp-column-control)
 *
 * Side-by-side text + image feature row (2 columns, 1 content row).
 * The text cell holds: H2 heading, a rich-text paragraph (with inline links),
 * and a CTA button. The image cell holds the feature image.
 *
 * Invoked once per instance. Cell order follows the source DOM order of the
 * image vs. the text group so that authored left/right layout is preserved
 * (image-before-text => image-left; text-before-image => text-left).
 */
export default function parse(element, { document }) {
  const root = element.matches('.cmp-column-control')
    ? element
    : element.querySelector('.cmp-column-control') || element;

  // --- Image cell ---
  const imgEl = root.querySelector('.cmp-image img, img');
  let imageCell = null;
  if (imgEl) {
    const img = document.createElement('img');
    img.src = imgEl.getAttribute('src') || '';
    img.alt = imgEl.getAttribute('alt') || '';
    imageCell = img;
  }

  // --- Text cell ---
  const textCell = [];

  const headingEl = root.querySelector(
    '.cmp-title h2, .cmp-title__text--h2, h2, h3',
  );
  if (headingEl) {
    const h = document.createElement('h2');
    h.innerHTML = headingEl.innerHTML;
    textCell.push(h);
  }

  // Rich-text paragraph(s) — preserve inline links/markup.
  const richParas = Array.from(
    root.querySelectorAll('.cmp-text__rich-content p, .cmp-text p'),
  );
  richParas.forEach((p) => {
    const np = document.createElement('p');
    np.innerHTML = p.innerHTML;
    textCell.push(np);
  });

  // CTA button.
  const ctaEl = root.querySelector('.cmp-link a, a.cmp-button, a.button');
  if (ctaEl) {
    const a = document.createElement('a');
    a.href = ctaEl.getAttribute('href') || '#';
    a.className = 'button';
    a.textContent = ctaEl.textContent.trim();
    textCell.push(a);
  }

  if (!imageCell && textCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Determine left/right order from source DOM position of image vs heading.
  // DOCUMENT_POSITION_FOLLOWING === 4: heading comes after the image => image first.
  let imageFirst = true;
  if (imgEl && headingEl) {
    const pos = imgEl.compareDocumentPosition(headingEl);
    // eslint-disable-next-line no-bitwise
    imageFirst = !!(pos & 4);
  }

  let row;
  if (imageCell && textCell.length) {
    row = imageFirst ? [imageCell, textCell] : [textCell, imageCell];
  } else if (imageCell) {
    row = [imageCell, ''];
  } else {
    row = [textCell, ''];
  }

  const cells = [row];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
