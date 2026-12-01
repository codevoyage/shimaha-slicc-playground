/* eslint-disable */
/* global WebImporter */
/**
 * Parser for callout (Agibank, info-faq template, e.g. /scr "Portal de privacidade" box).
 * Root:
 *   main > main > div.hide-captcha > section.centered-section > div:has(> div.border > h3)
 *   (column wrapper around a bordered box). The root may also be the bordered box itself.
 *
 * Content model (blocks/callout): one row, one cell holding the heading, text paragraphs
 * (inline links stay inline, not split into CTA paragraphs) and any lists, in document order.
 * Top-level h1-h6/p/ul/ol of the box are collected; empty ones are skipped. Link hrefs are
 * kept as-is (a later transformer relativizes site links). If the box has no text the
 * element is left untouched.
 *
 * Variant: none.
 */
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
const CONTENT_SEL = 'h1, h2, h3, h4, h5, h6, p, ul, ol';

function findBox(element) {
  if (element.matches('.border') || element.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6')) {
    return element;
  }
  return element.querySelector(':scope > div.border')
    || element.querySelector('div.border')
    || element;
}

export default function parse(element, { document }) {
  const box = findBox(element);
  if (!norm(box.textContent)) return;

  // Top-level content elements: matching nodes not nested in another matching node.
  const items = [...box.querySelectorAll(CONTENT_SEL)].filter((el) => {
    const parent = el.parentElement && el.parentElement.closest(CONTENT_SEL);
    return !parent || !box.contains(parent);
  }).filter((el) => norm(el.textContent) || el.querySelector('img, picture'));

  if (!items.length) return;

  const content = document.createElement('div');
  items.forEach((el) => content.append(el));

  const block = WebImporter.Blocks.createBlock(document, { name: 'callout', cells: [[content]] });
  element.replaceWith(block);
}
