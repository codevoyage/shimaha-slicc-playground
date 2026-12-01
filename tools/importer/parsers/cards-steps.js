/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-steps (Agibank). Base: cards.
 * Root: main > section[data-slice-type="benefit_cards"] > div > div > div.mt-3.flex.flex-col
 * Steps: :scope > div; each step = number badge div (first child) + text div.
 *
 * Content model (blocks/cards-steps/README.md): one row per step:
 * short number cell | step text (the authored number is kept).
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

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
  const cells = [];
  [...element.children].forEach((step) => {
    const badge = step.firstElementChild;
    const badgeText = badge && !badge.querySelector(TEXT_SEL) ? badge.textContent.trim() : '';
    const number = /^\S{1,3}$/.test(badgeText) ? badgeText : String(cells.length + 1);
    let text = collectText(step, document);
    if (!text.length) {
      const rest = [...step.children].filter((c) => c !== badge).map((c) => c.textContent.trim()).join(' ');
      if (!rest) return;
      const p = document.createElement('p');
      p.textContent = rest;
      text = [p];
    }
    cells.push([number, text]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-steps', cells });
  element.replaceWith(block);
}
