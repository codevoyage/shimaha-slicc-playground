/* eslint-disable */
/* global WebImporter */
/**
 * Parser for faq-accordion (Agibank). Base: accordion.
 * Root: main > section[data-slice-type="faq"] > div.mx-auto.max-w-[768px]
 *       (data-testid="faq-mobile-items"); also the SCR page accordion.
 * Items: each button[aria-controls] / button + its next sibling panel
 *        (#accordion-content / [data-testid="accordion-root-content"]) holding
 *        li.list-none wrappers around the rich-text answer.
 *
 * Content model (blocks/faq-accordion/README.md): one row per item: question | answer.
 * Variant: `divider-lines` when the question buttons carry a bottom border
 * (class border-b*), i.e. rows separated by divider lines; otherwise plain.
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a,table';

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
  const buttons = [...element.querySelectorAll('button')];
  const divider = buttons.some((b) => /(^|\s)border-b/.test(b.className || ''));

  const cells = [];
  buttons.forEach((button) => {
    const question = button.textContent.replace(/\s+/g, ' ').trim();
    if (!question) return;
    const panel = button.nextElementSibling;
    const q = document.createElement('p');
    q.textContent = question;

    let answer = panel ? collectText(panel, document) : [];
    if (!answer.length && panel && panel.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = panel.textContent.replace(/\s+/g, ' ').trim();
      answer = [p];
    }
    cells.push([q, answer]);
  });

  const name = divider ? 'faq-accordion (divider-lines)' : 'faq-accordion';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
