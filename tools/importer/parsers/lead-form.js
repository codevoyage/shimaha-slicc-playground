/* eslint-disable */
/* global WebImporter */
/**
 * Parser for lead-form (Agibank). Base: custom.
 * Root: main > section[data-slice-type="form_relacional"] > section > div.w-full.max-w-[1400px]
 *   intro   : div before the <form> (paragraph + h3)
 *   fields  : form [data-slice-type^="form_builder_"] (input / select slices)
 *   legal   : <p> in the form outside the field slices
 *   submit  : form button[type="submit"]
 *   photo   : img beside the form
 *
 * Content model (blocks/lead-form/README.md): rows
 *   intro (text + heading) | picture-only row | field rows: label* | placeholder | options
 *   | footer row: legal text + CTA link (last link = submit).
 * Decisions:
 *   - label keeps the trailing "*" for required fields (source span.required).
 *   - options: "half" for md:col-span-1 slices; type is left to the block's label
 *     inference (e-mail, cpf, celular/whatsapp, valor), which matches every source field.
 *   - select slices: the block has no select type, so the choices are kept as the
 *     placeholder text ("INSS, Funcionário Público, CLT, Outro") and the field is text.
 *   - the source submit is a <button> with no URL; it becomes a "#" CTA link so the
 *     block's last-link-is-submit rule picks it (and not the privacy-policy link).
 *   - rows are not padded: an empty cell would turn the photo/intro rows into fields.
 */
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
}

export default function parse(element, { document }) {
  const form = element.querySelector('form');
  const cells = [];

  // intro: everything with text before the form
  const intro = [];
  const introRoot = form ? form.previousElementSibling : null;
  if (introRoot) {
    introRoot.querySelectorAll('h1,h2,h3,h4,h5,h6,p').forEach((el) => {
      if (el.parentElement.closest('h1,h2,h3,h4,h5,h6,p') || !clean(el.textContent)) return;
      intro.push(el);
    });
  }
  if (intro.length) cells.push([intro]);

  // photo
  const imgEl = [...element.querySelectorAll('img')].find((i) => !form || !form.contains(i));
  if (imgEl) {
    const img = document.createElement('img');
    img.src = absUrl(imgEl.getAttribute('src'));
    img.alt = imgEl.getAttribute('alt') || '';
    cells.push([img]);
  }

  // fields
  const slices = form ? [...form.querySelectorAll('[data-slice-type^="form_builder_"]')] : [];
  slices.forEach((slice) => {
    const label = slice.querySelector('label');
    if (!label || !clean(label.textContent)) return;
    const input = slice.querySelector('input, textarea');
    const optionEls = [...slice.querySelectorAll('[role="option"]')];
    let placeholder = input ? (input.getAttribute('placeholder') || '') : '';
    if (optionEls.length) placeholder = optionEls.map((o) => clean(o.textContent)).join(', ');
    const half = /(^|\s)md:col-span-1(\s|$)/.test(slice.className || '');
    cells.push([clean(label.textContent), clean(placeholder), half ? 'half' : '']);
  });

  // footer: legal text + submit CTA
  const footer = [];
  if (form) {
    form.querySelectorAll('p').forEach((p) => {
      if (p.closest('[data-slice-type^="form_builder_"]') || !clean(p.textContent)) return;
      footer.push(p);
    });
    const submit = form.querySelector('button[type="submit"], button');
    if (submit && clean(submit.textContent)) {
      const link = document.createElement('a');
      link.href = '#';
      link.textContent = clean(submit.textContent);
      const p = document.createElement('p');
      p.append(link);
      footer.push(p);
    }
  }
  if (footer.length) cells.push([footer]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'lead-form', cells });
  element.replaceWith(block);
}
