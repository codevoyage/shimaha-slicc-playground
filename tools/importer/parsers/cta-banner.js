/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cta-banner (Agibank). Base: support-cta.
 * Root: main > section[data-slice-type="media_left_cta"] (product-landing): photo in
 * [data-testid="media_left_cta-image"] (Next fill img) left of a bg-primary-200 panel
 * with heading, subtitle and CTA. Also handles the homepage green panel (photo is a
 * Tailwind bg-[url('...')] class) and the about-page text-over-photo banner.
 *
 * Content model (blocks/cta-banner/README.md): one row: image cell | text cell
 * (authored order kept; all known looks show the photo first/left).
 *
 * Variant (stable colour/structure signals):
 *   green           - green panel: div with bg-success-100 / bg-[#77DF40]
 *   text-over-photo - heading inside an .absolute.inset-0 overlay over the photo
 *   (none)          - navy panel beside the photo
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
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

const hasClass = (el, cls) => (` ${el.className || ''} `).includes(` ${cls} `);
const BG_URL = /bg-\[url\(['"]?([^'")\]]+)['"]?\)\]/;

export default function parse(element, { document }) {
  const divs = [element, ...element.querySelectorAll('div')];
  const green = divs.some((d) => hasClass(d, 'bg-success-100') || /bg-\[#77df40\]/i.test(d.className || ''));
  const overlay = divs.find((d) => hasClass(d, 'absolute') && hasClass(d, 'inset-0')
    && d.querySelector('h1,h2,h3,h4,h5,h6'));
  let variant = null;
  if (green) variant = 'green';
  else if (overlay) variant = 'text-over-photo';

  // photo: desktop <img> (skip md:hidden duplicate), else a CSS background url class
  let image = '';
  let imageSource = null;
  const imgs = [...element.querySelectorAll('img')];
  const imgEl = imgs.find((i) => !hasClass(i, 'md:hidden')) || imgs[0];
  if (imgEl) {
    imageSource = imgEl;
    image = document.createElement('img');
    image.src = absUrl(imgEl.getAttribute('src'));
    image.alt = imgEl.getAttribute('alt') || '';
  } else {
    const bgEls = divs.filter((d) => BG_URL.test(d.className || ''));
    const bgEl = bgEls.find((d) => !hasClass(d, 'md:hidden')) || bgEls[0];
    if (bgEl) {
      imageSource = bgEl;
      image = document.createElement('img');
      image.src = absUrl(bgEl.className.match(BG_URL)[1]);
      image.alt = '';
    }
  }

  // Desktop order: the photo comes first when it precedes the text in the DOM (media_left_cta,
  // homepage green panel), flipped by a *:flex-row-reverse container; the homepage blue
  // "Um banco agilizado" panel has its text first and the photo on the right.
  let imageFirst = true;
  const firstText = element.querySelector('h1,h2,h3,h4,h5,h6,p');
  if (imageSource && firstText && !overlay) {
    // eslint-disable-next-line no-bitwise
    imageFirst = !!(imageSource.compareDocumentPosition(firstText) & 4);
    const reversed = divs.some((d) => hasClass(d, 'md:flex-row-reverse') || hasClass(d, 'lg:flex-row-reverse'));
    if (reversed) imageFirst = !imageFirst;
  }

  const text = collectText(element, document);
  let cells = [[text]];
  if (image) cells = [imageFirst ? [image, text] : [text, image]];

  const name = variant ? `cta-banner (${variant})` : 'cta-banner';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
