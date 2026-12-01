/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-products (Agibank). Base: carousel.
 * Root: #carrousel-container > div.overflow-hidden (Embla viewport); slides are
 * div.flex > div > article. Arrows/dots live outside the root and are not content.
 *
 * Content model (blocks/carousel-products/README.md): one row per card:
 * optional picture cell | title + text + CTA link. When no card has a picture each
 * row is a single text cell (the block keeps only non-empty cells).
 * Looped/cloned slides are skipped by de-duplicating on the card text.
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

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
  let cards = [...element.querySelectorAll('article')];
  if (!cards.length) {
    const track = element.querySelector(':scope > div') || element;
    cards = [...track.children];
  }

  const seen = new Set();
  const items = [];
  cards.forEach((card) => {
    const key = card.textContent.replace(/\s+/g, ' ').trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    const imgEl = card.querySelector('img');
    items.push({ img: imgEl ? makeImg(imgEl, document) : null, text: collectText(card, document) });
  });

  const withMedia = items.some((i) => i.img);
  const cells = items.map((i) => (withMedia ? [i.img || '', i.text] : [i.text]));

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-products', cells });
  element.replaceWith(block);
}
