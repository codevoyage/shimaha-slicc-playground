/* eslint-disable */
/* global WebImporter */
/**
 * Parser for embed-map (Agibank). Base: embed.
 * Root (store-locator):
 *   div[role="application"]:has(canvas)  (Google Maps canvas div.D21QYe)
 *   https://agibank.com.br/onde-encontrar redirects to https://www.google.com/maps/search/agibank,
 *   so the captured "page" is Google Maps itself and the root holds only canvases.
 *
 * Content model: library Embed convention, 1 column / 1 content row. The single cell holds
 * <a href=MAP_URL>TITLE</a> (TITLE = iframe title or document.title, else the URL); the block
 * uses the link text as the iframe's accessible title.
 *
 * URL resolution order:
 *   1. iframe[src] map embed or a[href] to google maps inside the root
 *   2. search query from document.location (/maps/search/<q> | /maps/place/<q>),
 *      then link[href*="tbm=map"] q param, then document.title before " - Google Maps";
 *      built as https://www.google.com/maps/search/<q> (no @lat,lng: capture viewport was off-target).
 * If no URL can be derived the element is left untouched.
 *
 * Variant: none.
 */
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://www.google.com${src}`;
  return src;
}

const isMapUrl = (u) => /google\.[a-z.]+\/maps|maps\.google\.|goo\.gl\/maps|maps\.app\.goo\.gl/i.test(u);

function decodeQuery(raw) {
  try {
    return norm(decodeURIComponent(raw.replace(/\+/g, ' ')));
  } catch (e) {
    return norm(raw.replace(/\+/g, ' '));
  }
}

function queryFromLocation(document) {
  let href = '';
  try {
    href = (document.location && document.location.href) || '';
  } catch (e) {
    href = '';
  }
  if (!href) return '';
  try {
    const url = new URL(href);
    if (!/(^|\.)google\.[a-z.]+$/i.test(url.hostname)) return '';
    const m = url.pathname.match(/\/maps\/(?:search|place)\/([^/@]+)/);
    return m ? decodeQuery(m[1]) : '';
  } catch (e) {
    return '';
  }
}

function queryFromPreloadLink(document) {
  const link = document.querySelector('link[href*="tbm=map"]');
  if (!link) return '';
  try {
    const url = new URL(link.getAttribute('href'), 'https://www.google.com');
    return norm(url.searchParams.get('q') || '');
  } catch (e) {
    return '';
  }
}

function queryFromTitle(document) {
  const t = norm(document.title);
  const idx = t.indexOf(' - Google Maps');
  return idx > 0 ? norm(t.slice(0, idx)) : '';
}

export default function parse(element, { document }) {
  let href = '';
  let title = '';

  // 1. explicit embed or link inside the root
  const iframe = [...element.querySelectorAll('iframe[src]')]
    .find((f) => isMapUrl(absUrl(f.getAttribute('src'))));
  if (iframe) {
    href = absUrl(iframe.getAttribute('src'));
    title = norm(iframe.getAttribute('title'));
  } else {
    const a = [...element.querySelectorAll('a[href]')]
      .find((l) => isMapUrl(absUrl(l.getAttribute('href'))));
    if (a) href = absUrl(a.getAttribute('href'));
    title = norm(document.title);
  }

  // 2. derive a search URL from the Google Maps page itself
  if (!href) {
    const query = queryFromLocation(document)
      || queryFromPreloadLink(document)
      || queryFromTitle(document);
    if (query) href = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
  }

  // no map URL at all: leave the element untouched
  if (!href) return;

  // The block reads the map address from the link's href and its accessible (iframe) title from
  // the link text, so the title is the link text (the URL itself when there is none).
  const link = document.createElement('a');
  link.href = href;
  link.textContent = title || href;

  const cells = [[link]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'embed-map', cells });
  element.replaceWith(block);
}
