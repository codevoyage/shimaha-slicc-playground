/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cta-band (Agibank). Base: custom.
 * Root: main > section[data-slice-type="callout_with_button"]:has(> article > div > a)
 *       article > [div.text-left (heading + text) | div (a[data-testid="link-cta"])]
 *
 * Content model (blocks/cta-band/README.md): one row: heading + text cell |
 * button link cell. Standalone links (not inside a paragraph) go to the button cell.
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

export default function parse(element, { document }) {
  const text = [];
  const actions = [];
  element.querySelectorAll(TEXT_SEL).forEach((el) => {
    const anc = el.parentElement && el.parentElement.closest(TEXT_SEL);
    if (anc && anc !== element && element.contains(anc)) return;
    if (!el.textContent.trim()) return;
    if (el.tagName === 'A') {
      const link = document.createElement('a');
      link.href = el.getAttribute('href') || '#';
      link.textContent = el.textContent.replace(/\s+/g, ' ').trim();
      const p = document.createElement('p');
      p.append(link);
      actions.push(p);
    } else {
      text.push(el);
    }
  });

  const cells = [[text, actions]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'cta-band', cells });
  element.replaceWith(block);
}
