/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-icon-links.
 * Source: Texaco PDP contact tiles.
 *  - `.contact-tiles-component__tiles--texaco` (PDS / SDS download pair)
 *      -> 'cards-icon-links (compact)'; tile markup: div.content > a > img + span.title.
 *      A row holding only '---' is inserted after a tile whose `.content` has
 *      the `border-right` divider class (when another tile follows).
 *  - `.contact-tiles-component--locator-texaco .contact-tiles-component__tiles`
 *      (where-to-buy tiles) -> default 'cards-icon-links';
 *      tile markup: a.content > img + span.title + span.description.
 * Rows: [icon image] [linked title heading + optional description]
 */
const SOURCE_ORIGIN = 'https://se.texacolubricants.com';

function absUrl(url) {
  try {
    return new URL(url, SOURCE_ORIGIN).href;
  } catch (e) {
    return url;
  }
}

export default function parse(element, { document }) {
  const isCompact = element.matches('.contact-tiles-component__tiles--texaco')
    || !!element.querySelector('.contact-tiles-component__tile--msdspds-texaco');

  const tiles = [...element.querySelectorAll('.contact-tiles-component__tile')];
  const cells = [];

  tiles.forEach((tile, idx) => {
    const content = tile.querySelector('.content') || tile;
    const link = content.matches('a[href]') ? content : content.querySelector('a[href]');
    const titleEl = tile.querySelector('.contact-tiles-component__tile__title');
    const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '';
    const descEl = tile.querySelector('.contact-tiles-component__tile__description');
    const desc = descEl ? descEl.textContent.replace(/\s+/g, ' ').trim() : '';
    const srcImg = tile.querySelector('img');

    if (!title && !srcImg) return;

    let imageCell = '';
    if (srcImg && srcImg.getAttribute('src')) {
      const img = document.createElement('img');
      img.src = absUrl(srcImg.getAttribute('src'));
      img.alt = srcImg.getAttribute('alt') || '';
      imageCell = img;
    }

    const body = [];
    if (title) {
      const heading = document.createElement('h3');
      if (link) {
        const a = document.createElement('a');
        a.href = absUrl(link.getAttribute('href'));
        a.textContent = title;
        heading.append(a);
      } else {
        heading.textContent = title;
      }
      body.push(heading);
    }
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc;
      body.push(p);
    }

    cells.push([imageCell, body.length ? body : '']);

    const hasDivider = content.classList && content.classList.contains('border-right');
    if (isCompact && hasDivider && idx < tiles.length - 1) {
      cells.push(['---']);
    }
  });

  const name = isCompact ? 'cards-icon-links (compact)' : 'cards-icon-links';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
