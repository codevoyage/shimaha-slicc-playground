/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-banner (Agibank). Base: hero.
 * Root: main > section[data-slice-type="banner_hero"] (product-landing); also tolerates
 * the about/press page heroes (title over a full-bleed photo).
 *
 * Content model (blocks/hero-banner/README.md): one row: text cell (heading, subtitle,
 * CTA) | image cell.
 * Variant: `background-photo` when the photo fills the hero behind the text
 * (Next.js fill image: img[data-nimg="fill"] / absolutely positioned img);
 * otherwise plain hero-banner (illustration in its own column).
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
  const imgs = [...element.querySelectorAll('img')];
  const bgImg = imgs.find((i) => i.getAttribute('data-nimg') === 'fill'
    || /position:\s*absolute/.test(i.getAttribute('style') || ''));
  const imgEl = bgImg
    || imgs.find((i) => !/(^|\s)md:hidden(\s|$)/.test(i.className))
    || imgs[0];

  const textCell = collectText(element, document);
  const imageCell = imgEl ? makeImg(imgEl, document) : '';

  const cells = [[textCell, imageCell]];
  const name = bgImg ? 'hero-banner (background-photo)' : 'hero-banner';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
