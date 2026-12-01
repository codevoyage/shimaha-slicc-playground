/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-promo (Agibank). Base: columns.
 * Root: main > section:not([data-slice-type]):has(> div > article.md:grid-cols-2)
 *       (data-testid="digital_sempre"): article > two column divs:
 *       "Digital sempre" (heading, text, 2 buttons, QR code + store badges) and
 *       "Físico quando você quiser" (heading, text, store-locator button).
 *
 * Content model (blocks/columns-promo/README.md): one row: text cell (heading, text,
 * button links, paragraphs of badge/QR images) | image cell. Each source column becomes
 * one cell in source order; a column holding only an image becomes the image cell.
 * The source has no illustration here, so the row is two text cells.
 * Badges: each image becomes its own paragraph (linked when the source links it), so
 * the block groups them into a badge row.
 */
const SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a,img';

function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
}

function makeImg(imgEl, document) {
  const img = document.createElement('img');
  img.src = absUrl(imgEl.getAttribute('src'));
  img.alt = imgEl.getAttribute('alt') || '';
  return img;
}

function collect(root, document) {
  const out = [];
  root.querySelectorAll(SEL).forEach((el) => {
    const anc = el.parentElement && el.parentElement.closest(SEL);
    if (anc && anc !== root && root.contains(anc)) return;
    const p = document.createElement('p');
    if (el.tagName === 'IMG') {
      p.append(makeImg(el, document));
      out.push(p);
    } else if (el.tagName === 'A') {
      const link = document.createElement('a');
      link.href = el.getAttribute('href') || '#';
      const img = el.querySelector('img');
      const label = el.textContent.replace(/\s+/g, ' ').trim();
      if (label) link.textContent = label;
      else if (img) link.append(makeImg(img, document));
      else return;
      p.append(link);
      out.push(p);
    } else if (el.textContent.trim() || el.querySelector('img')) {
      out.push(el);
    }
  });
  return out;
}

export default function parse(element, { document }) {
  const article = element.querySelector('article') || element;
  const columns = [...article.children].filter((c) => c.textContent.trim() || c.querySelector('img'));

  const row = columns.map((col) => {
    const imgs = col.querySelectorAll('img');
    if (!col.textContent.trim() && imgs.length === 1) return makeImg(imgs[0], document);
    return collect(col, document);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-promo', cells: [row] });
  element.replaceWith(block);
}
