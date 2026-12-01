/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-equipment-types.
 * Source: Texaco PDP fast-facts equipment slider (`.pdp-header .fast-facts`).
 * Slick clones slides for looping (`.slick-cloned`); clones are skipped and
 * items are deduplicated by their data-text / caption.
 * Rows: [icon image] [caption text]
 */
export default function parse(element, { document }) {
  const cells = [];
  const seen = new Set();

  const items = [...element.querySelectorAll('.item')]
    .filter((item) => !item.closest('.slick-cloned'));

  items.forEach((item) => {
    const descEl = item.querySelector('.slider-item-description');
    const caption = (descEl ? descEl.textContent : item.getAttribute('data-text') || '')
      .replace(/\s+/g, ' ')
      .trim();
    const key = (item.getAttribute('data-text') || caption).trim();
    if (!key || seen.has(key)) return;
    seen.add(key);

    const srcImg = item.querySelector('img');
    let imageCell = '';
    if (srcImg && srcImg.getAttribute('src')) {
      const img = document.createElement('img');
      img.src = new URL(srcImg.getAttribute('src'), 'https://se.texacolubricants.com').href;
      img.alt = srcImg.getAttribute('alt') || caption;
      imageCell = img;
    }

    const link = item.querySelector('a[href]');
    let captionCell = caption;
    if (link) {
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = caption;
      captionCell = a;
    }

    cells.push([imageCell, captionCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-equipment-types', cells });
  element.replaceWith(block);
}
