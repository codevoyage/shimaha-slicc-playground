import { createOptimizedPicture, decorateIcons } from '../../scripts/aem.js';

/**
 * Turns a paragraph that is only `:icon-name:` into an icon span. Published pages get this from
 * the delivery pipeline; plain local content (and the importer's output) keeps the text form.
 * @param {Element} cell A block cell
 */
function decorateTextIcons(cell) {
  cell.querySelectorAll('p').forEach((p) => {
    const m = p.textContent.trim().match(/^:([a-z0-9-]+):$/);
    if (!m || p.children.length) return;
    const span = document.createElement('span');
    span.className = `icon icon-${m[1]}`;
    p.replaceChildren(span);
  });
  decorateIcons(cell);
}

/**
 * Adds (once per page) the SVG "goo" filter the source uses to round the corners of the
 * slanted, clip-path shaped cards: blur, alpha threshold, then the card composited on top.
 * @param {string} id Filter id referenced by the block CSS
 * @param {number} blur Blur radius (the source uses 14 for product cards, 10 for stats)
 */
function ensureGooFilter(id, blur) {
  if (document.getElementById(id)) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `<defs><filter id="${id}">
    <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="blur"/>
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 19 -9" result="goo"/>
    <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
  </filter></defs>`;
  document.body.append(svg);
}

/**
 * Cards product: a wrapping row of product cards.
 * Content: one row per card. A cell holding only an image/icon becomes the card
 * media; the other cell(s) hold the title, text and CTA link.
 * Options: `light` (topic tiles, whole tile clickable via its first link),
 * `stats` (big figure + caption, no media).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const isLight = block.classList.contains('light');
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-product-card';
    [...row.children].forEach((cell) => {
      decorateTextIcons(cell);
      const onlyMedia = cell.querySelector('picture, img, .icon')
        && !cell.textContent.trim();
      cell.className = onlyMedia ? 'cards-product-card-media' : 'cards-product-card-body';
      if (cell.children.length || cell.textContent.trim()) li.append(cell);
    });

    if (isLight) {
      const links = li.querySelectorAll('.cards-product-card-body a[href]');
      if (links.length === 1) {
        // single-link tile: the whole tile becomes that link, as on the source
        const [link] = links;
        const a = document.createElement('a');
        a.href = link.getAttribute('href');
        a.className = 'cards-product-card-link';
        if (link.title) a.title = link.title;
        if (link.target) a.target = link.target;
        link.replaceWith(...link.childNodes);
        a.append(...li.childNodes);
        li.append(a);
        li.classList.add('cards-product-card-linked');
      } else if (links.length) {
        // several links: keep them, the first one stretches over the tile
        li.classList.add('cards-product-card-stretched');
        links[0].classList.add('cards-product-card-link');
      }
    }
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(ul);
  if (block.classList.contains('stats')) ensureGooFilter('cards-product-stats-goo', 10);
  else if (!isLight) ensureGooFilter('cards-product-goo', 14);
}
