/* eslint-disable */
/* global WebImporter */
/**
 * Parser for timeline (Agibank). Custom block.
 * Root (about / premiacoes):
 *   main > main > section > div.container > div:has([data-testid="container-award-desktop"])
 *   i.e. div.space-y-0 with one div.relative[data-testid="award-N"] per entry. Each entry has a
 *   desktop layout ([data-testid="container-award-desktop"]) and an md:hidden mobile duplicate
 *   ([data-testid="container-award-mobile"]) which is ignored.
 *
 * Content model (blocks/timeline/README.md): one row per entry:
 * logo picture | year (plain text, from the span in the .rounded-full circle) | card (heading + text).
 * Authored order is always logo | year | card; the source alternates columns visually
 * (order-1/order-3) but the block handles alternation itself.
 *
 * Variant: none.
 */
const CARD_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol';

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

const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

function cardContent(entry) {
  const card = entry.querySelector('div.rounded-lg') || entry;
  const out = [];
  card.querySelectorAll(CARD_SEL).forEach((el) => {
    const anc = el.parentElement && el.parentElement.closest(CARD_SEL);
    if (anc && card.contains(anc)) return;
    if (!norm(el.textContent)) return;
    out.push(el);
  });
  return out;
}

function yearText(entry) {
  const span = entry.querySelector('.rounded-full span') || entry.querySelector('.bg-primary-200 span');
  return norm(span ? span.textContent : '');
}

export default function parse(element, { document }) {
  const DESKTOP = '[data-testid="container-award-desktop"]';
  // root is normally the whole list; a single entry (or its desktop layout) also works
  let entries = element.matches(DESKTOP) ? [element] : [...element.querySelectorAll(DESKTOP)];
  if (!entries.length) entries = [...element.children].filter((c) => norm(c.textContent) || c.querySelector('img'));

  const cells = entries.map((entry) => {
    const imgEl = entry.querySelector('img');
    return [
      imgEl ? makeImg(imgEl, document) : '',
      yearText(entry),
      cardContent(entry),
    ];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'timeline', cells });
  element.replaceWith(block);
}
