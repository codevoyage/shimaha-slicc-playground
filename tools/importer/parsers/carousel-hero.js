/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-hero (Agibank homepage promo slider). Base: carousel.
 * Root: main > section > section[data-slice-type="banner_carousel"] (homepage):
 * div.relative.overflow-hidden > div.flex > figure#banner-carousel-N (one per slide).
 * Each figure: desktop img (.hidden.md:block), mobile img (.md:hidden) and a figcaption
 * holding an (empty) whole-slide a.absolute overlay link plus div.mx-10 with optional
 * eyebrow div (.mt-7), heading div (h2 lines, or p > strong lines), text div and the
 * CTA wrapper div.mt-10.inline-block (empty on image-only slides).
 * The dots/arrows bar (div.absolute.bottom-0 with buttons) is block behaviour: dropped.
 *
 * Content model (blocks/carousel-hero/README.md, library carousel + mobile image):
 * one row per slide: desktop image | mobile image (optional) | content
 * (eyebrow, heading, text, CTA). Image-only slides (text baked into the artwork):
 * both images wrapped in the whole-slide link, no content cell.
 * Looped/cloned slides are deduped by figure id and by image + text signature.
 */
function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
}

const hasClass = (el, cls) => (` ${el.className || ''} `).includes(` ${cls} `);
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

function makeImg(imgEl, document) {
  const img = document.createElement('img');
  img.src = absUrl(imgEl.getAttribute('src'));
  img.alt = imgEl.getAttribute('alt') || '';
  return img;
}

function wrapLink(node, href, document) {
  if (!href) return node;
  const a = document.createElement('a');
  a.href = href;
  a.append(node);
  return a;
}

// Copy inline content of a source element, dropping leading/trailing <br>s and whitespace.
function trimmedClone(src, tag, document) {
  const out = document.createElement(tag);
  [...src.childNodes].forEach((n) => out.append(n.cloneNode(true)));
  const isJunk = (n) => n && ((n.nodeType === 1 && n.tagName === 'BR')
    || (n.nodeType === 3 && !n.textContent.trim()));
  while (isJunk(out.firstChild)) out.firstChild.remove();
  while (isJunk(out.lastChild)) out.lastChild.remove();
  if (out.firstChild && out.firstChild.nodeType === 3) {
    out.firstChild.textContent = out.firstChild.textContent.replace(/^\s+/, '');
  }
  if (out.lastChild && out.lastChild.nodeType === 3) {
    out.lastChild.textContent = out.lastChild.textContent.replace(/\s+$/, '');
  }
  return out;
}

// Merge several heading lines (h2s or p > strong) into one h2 joined by <br>.
function mergeHeading(lines, document) {
  const h2 = document.createElement('h2');
  lines.forEach((line, i) => {
    if (i) h2.append(document.createElement('br'));
    let t = trimmedClone(line, 'span', document);
    const only = t.children.length === 1 && t.firstElementChild.tagName === 'STRONG'
      && norm(t.textContent) === norm(t.firstElementChild.textContent);
    if (only) t = trimmedClone(t.firstElementChild, 'span', document);
    [...t.childNodes].forEach((n) => h2.append(n));
  });
  // the heading is bold already: drop leftover <strong>/<b> wrappers so every line looks the same
  h2.querySelectorAll('strong, b').forEach((el) => el.replaceWith(...el.childNodes));
  return h2;
}

function buildContent(wrap, document) {
  const content = [];
  if (!wrap) return content;
  [...wrap.children].forEach((group) => {
    if (group.tagName !== 'DIV') return;
    // CTA wrapper (div.mt-10.inline-block > a)
    const ctaLink = group.querySelector('a[href]');
    if (ctaLink && !group.querySelector('h1,h2,h3,h4,h5,h6,p')) {
      const text = norm(ctaLink.textContent);
      if (!text) return;
      const a = document.createElement('a');
      a.href = absUrl(ctaLink.getAttribute('href'));
      a.textContent = text;
      // the slide CTA is a site button: lime (inline #77DF4x / bg-success-100) -> accent
      // (<strong><em>), otherwise primary (<strong>); scripts.js decorateButtons reads this
      const style = (ctaLink.getAttribute('style') || '').toLowerCase();
      const lime = /#77df4/.test(style) || hasClass(ctaLink, 'bg-success-100');
      const strong = document.createElement('strong');
      if (lime) {
        const em = document.createElement('em');
        em.append(a);
        strong.append(em);
      } else strong.append(a);
      const p = document.createElement('p');
      p.append(strong);
      content.push(p);
      return;
    }
    const lines = [...group.querySelectorAll('h1,h2,h3,h4,h5,h6,p')]
      .filter((el) => norm(el.textContent));
    if (!lines.length) return;
    const allHeadings = lines.every((el) => /^H[1-6]$/.test(el.tagName));
    const allStrong = lines.every((el) => el.tagName === 'P' && el.querySelector('strong')
      && norm(el.textContent) === norm([...el.querySelectorAll('strong')].map((s) => s.textContent).join('')));
    if (allHeadings || allStrong) {
      content.push(mergeHeading(lines, document));
      return;
    }
    lines.forEach((el) => content.push(trimmedClone(el, el.tagName.toLowerCase(), document)));
  });
  return content;
}

export default function parse(element, { document }) {
  const cells = [];
  const seenIds = new Set();
  const seenSigs = new Set();

  element.querySelectorAll('figure').forEach((fig) => {
    const id = fig.id || '';
    if (id && seenIds.has(id)) return;

    const imgs = [...fig.querySelectorAll(':scope > img, :scope > picture img')];
    const desktopEl = imgs.find((i) => !hasClass(i, 'md:hidden')) || imgs[0];
    const mobileEl = imgs.find((i) => i !== desktopEl && hasClass(i, 'md:hidden'));

    const caption = fig.querySelector('figcaption');
    const overlay = caption && [...caption.querySelectorAll('a[href]')]
      .find((a) => hasClass(a, 'absolute') && !norm(a.textContent));
    const wrap = caption && [...caption.children].find((c) => c.tagName === 'DIV');
    const content = buildContent(wrap, document);
    // whole-slide href: overlay link (may be stripped as empty inline before parsing),
    // else the CTA href
    const ctaHref = wrap && wrap.querySelector('a[href]');
    // agibank-cleanup copies the overlay href onto figure[data-slide-href] before the importer
    // drops empty inline elements, so that attribute wins
    const hrefSrc = fig.getAttribute('data-slide-href')
      || ((overlay || ctaHref) ? (overlay || ctaHref).getAttribute('href') : '');
    const slideHref = absUrl(hrefSrc);

    const sig = [desktopEl && desktopEl.getAttribute('src'), mobileEl && mobileEl.getAttribute('src'),
      norm(caption && caption.textContent)].join('|');
    if (seenSigs.has(sig)) return;
    if (!desktopEl && !content.length) return;
    if (id) seenIds.add(id);
    seenSigs.add(sig);

    const imageOnly = !content.length;
    const row = [];
    [desktopEl, mobileEl].filter(Boolean).forEach((imgEl) => {
      const img = makeImg(imgEl, document);
      row.push(imageOnly ? wrapLink(img, slideHref, document) : img);
    });
    if (!imageOnly) row.push(content);
    cells.push(row);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-hero', cells });
  element.replaceWith(block);
}
