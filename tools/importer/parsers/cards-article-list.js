/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-article-list. Base: cards.
 * Source: https://www.suncorp.com.au/learn-about/my-car/safe-driving-tips.html
 * Selectors: aside.Articleteaserlist ul.article-teaser-list, ul.article-teaser-list
 *
 * Block is 2 columns / one row per article:
 *   cell 1: thumbnail image
 *   cell 2: linked title (heading) + date paragraph
 * The source wraps an <h5> inside an <a>; the title link is rebuilt inside
 * the heading so block-in-inline markup does not reach the importer.
 */
export default function parse(element, { document }) {
  const list = element.matches('ul.article-teaser-list')
    ? element
    : element.querySelector('ul.article-teaser-list') || element;

  const items = [...list.querySelectorAll(':scope > li.article-teaser')];
  const cells = [];

  items.forEach((li) => {
    const titleSrc = li.querySelector('.article-title, h1, h2, h3, h4, h5, h6');
    const titleText = titleSrc ? titleSrc.textContent.trim() : '';
    const anchor = (titleSrc && titleSrc.closest('a[href]'))
      || li.querySelector('.article-information a[href]')
      || li.querySelector('a[href]');
    const href = anchor ? anchor.getAttribute('href') : '';

    // Image cell.
    let imageCell = '';
    const srcImg = li.querySelector('img');
    if (srcImg) {
      const src = srcImg.getAttribute('src') || srcImg.getAttribute('data-src') || '';
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = srcImg.getAttribute('alt') || titleText;
        imageCell = img;
      }
    }

    // Body cell: linked title + date.
    const body = [];
    if (titleText) {
      const h = document.createElement('h5');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = titleText;
        h.append(a);
      } else {
        h.textContent = titleText;
      }
      body.push(h);
    }
    const dateEl = li.querySelector('.article-date');
    if (dateEl && dateEl.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = dateEl.textContent.trim();
      body.push(p);
    }

    if (!imageCell && !body.length) return;
    cells.push([imageCell, body.length ? body : '']);
  });

  if (!cells.length) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article-list', cells });
  element.replaceWith(block);
}
