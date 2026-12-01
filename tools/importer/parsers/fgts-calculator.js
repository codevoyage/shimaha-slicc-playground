/* eslint-disable */
/* global WebImporter */
/**
 * Parser for fgts-calculator (Agibank). Base: custom.
 * Root: main > section[data-slice-type="fgts_simulate"] > div.flex.w-full.flex-col.gap-16
 *   month select : label[data-testid="select-label"]
 *   balance input: label[data-testid="input-label"] + hint span[role="tooltip"]
 *   result box   : first <span> caption beside a[data-testid="link-cta"]
 *
 * Content model (blocks/fgts-calculator/README.md): key/value rows
 *   mes | month label;  saldo | balance label (+ hint paragraph);
 *   resultado | result caption;  botao | CTA link;  minimo | minimum balance
 *   (read from the hint's "R$ 200,00" when present). taxa/anos are left to the
 *   block defaults (1.24 % a.m., 1 year) because the calculator markup does not state them.
 * The live select/input/listbox markup is not copied; the block builds its own controls.
 */
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

function para(document, text) {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
}

export default function parse(element, { document }) {
  const labels = [...element.querySelectorAll('label')];
  const monthLabel = element.querySelector('[data-testid="select-label"]') || labels[0];
  const balanceLabel = element.querySelector('[data-testid="input-label"]')
    || labels.find((l) => l !== monthLabel);
  const hint = element.querySelector('[role="tooltip"], [id$="-hint"]');
  const ctaEl = element.querySelector('a[data-testid="link-cta"]') || element.querySelector('a[href]');
  const resultBox = ctaEl ? ctaEl.parentElement : null;
  const caption = resultBox
    ? [...resultBox.querySelectorAll(':scope > span, :scope > p')].find((s) => clean(s.textContent) && !/^R\$/.test(clean(s.textContent)))
    : null;

  const cells = [];
  if (monthLabel) cells.push(['mes', para(document, clean(monthLabel.textContent))]);
  if (balanceLabel) {
    const value = [para(document, clean(balanceLabel.textContent))];
    if (hint && clean(hint.textContent)) value.push(para(document, clean(hint.textContent)));
    cells.push(['saldo', value]);
  }
  if (caption) cells.push(['resultado', para(document, clean(caption.textContent))]);
  if (ctaEl) {
    const link = document.createElement('a');
    link.href = ctaEl.getAttribute('href') || '#';
    link.textContent = clean(ctaEl.textContent);
    const p = document.createElement('p');
    p.append(link);
    cells.push(['botao', p]);
  }
  const min = hint && clean(hint.textContent).match(/R\$\s*([\d.]+(?:,\d+)?)/);
  if (min) cells.push(['minimo', min[1].replace(/\./g, '').replace(',00', '')]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'fgts-calculator', cells });
  element.replaceWith(block);
}
