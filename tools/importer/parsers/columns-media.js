/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-media (Agibank). Base: columns.
 * Root: main > section[data-slice-type="intro_cta_with_image"] (product-landing); the
 * same parser also handles the boxed / dark / outlined looks used on other templates.
 *
 * Content model (blocks/columns-media/README.md): one row: image cell | text cell(s)
 * (heading, text, optional CTA). Extra text cells become sub-columns (dark careers box:
 * photo | heading + figure | text | CTA). Image/text order follows the desktop layout
 * (DOM order, flipped when the container uses *:flex-row-reverse).
 *
 * Variant (stable colour/shape classes, never URLs):
 *   dark     - navy panel        .bg-primary-300 on the root or a wrapper
 *   boxed    - blue rounded box  .bg-primary-100 on the root or a wrapper
 *              (a/span excluded: CTA buttons use the same colour classes)
 *   outlined - light bordered card  .border + .bg-support-100
 *   (none)   - text beside an image on white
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

function collectText(root, document, skip) {
  const out = [];
  root.querySelectorAll(TEXT_SEL).forEach((el) => {
    if (skip && skip.contains(el)) return;
    const anc = el.parentElement && el.parentElement.closest(TEXT_SEL);
    if (anc && anc !== root && root.contains(anc)) return;
    if (!el.textContent.trim()) return;
    out.push(el.tagName === 'A' ? cta(el, document) : el);
  });
  return out;
}

function has(element, sel) {
  return element.matches(sel) || !!element.querySelector(sel);
}

const hasClass = (el, cls) => (` ${el.className || ''} `).includes(` ${cls} `);

export default function parse(element, { document }) {
  let variant = null;
  if (has(element, '.bg-primary-300:not(a):not(span)')) variant = 'dark';
  else if (has(element, '.bg-primary-100:not(a):not(span)')) variant = 'boxed';
  else if (has(element, '.border.bg-support-100')) variant = 'outlined';

  // desktop image wins over the mobile-only duplicate (md:hidden)
  const imgs = [...element.querySelectorAll('img')];
  const imgEl = imgs.find((i) => !hasClass(i, 'md:hidden')) || imgs[0];

  // dark box: a row of sub-columns (figure | text | CTA) beside the heading
  let sub = null;
  if (variant === 'dark') {
    sub = [...element.querySelectorAll('div')].find((d) => hasClass(d, 'md:flex-row')
      && d.children.length > 1 && !d.querySelector('h1,h2,h3,h4,h5,h6,img'));
  }

  const textCells = [];
  const main = collectText(element, document, sub);
  if (sub) {
    const parts = [...sub.children].map((c) => collectText(c, document)).filter((c) => c.length);
    textCells.push([...main, ...(parts.shift() || [])], ...parts);
  } else {
    textCells.push(main);
  }

  // no image: an inline <video> (homepage "Físico quando você quiser" store animation) becomes
  // a link to the video file, which the block renders as a muted looping video
  const videoEl = imgEl ? null : [...element.querySelectorAll('video')]
    .find((v) => v.getAttribute('src') || v.querySelector('source[src]'));
  const mediaEl = imgEl || videoEl;

  const row = [...textCells];
  if (mediaEl) {
    let media;
    if (imgEl) media = makeImg(imgEl, document);
    else {
      const src = absUrl(videoEl.getAttribute('src') || videoEl.querySelector('source[src]').getAttribute('src'));
      const link = document.createElement('a');
      link.href = src;
      link.textContent = src;
      media = document.createElement('p');
      media.append(link);
    }
    const firstText = element.querySelector('h1,h2,h3,h4,h5,h6,p');
    // eslint-disable-next-line no-bitwise
    let imageFirst = !firstText || !!(mediaEl.compareDocumentPosition(firstText) & 4);
    const reversed = [...element.querySelectorAll('div')].concat(element)
      .some((d) => hasClass(d, 'lg:flex-row-reverse') || hasClass(d, 'md:flex-row-reverse'));
    if (reversed) imageFirst = !imageFirst;
    if (imageFirst) row.unshift(media);
    else row.push(media);
  }

  const name = variant ? `columns-media (${variant})` : 'columns-media';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: [row] });
  element.replaceWith(block);
}
