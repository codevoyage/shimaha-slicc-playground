/**
 * Lead form: intro + lead-capture fields beside a photo. The form controls are
 * built here from authored labels; there is no submission backend.
 *
 * Content (rows, in any order):
 *   - intro row: text and/or heading (a row with a heading, or the first row
 *     with text and no link)
 *   - image row/cell: a cell holding only a picture (shown beside the form)
 *   - field rows: label | placeholder (optional) | options (optional)
 *       a trailing "*" on the label marks the field required;
 *       options are comma/space separated tokens: a type (email, tel, cpf,
 *       number, money, date, text, textarea) and/or "half" (half width
 *       from 600px; fields are full width otherwise).
 *       Without a type it is inferred from the label (e-mail, cpf,
 *       celular/telefone/whatsapp, valor).
 *   - footer row: legal text and the CTA link. The last link becomes the
 *     submit button; other links stay inline in the legal text.
 * On a valid submit the visitor is sent to the CTA link's URL, if it has one.
 * @param {Element} block The block element
 */

let formId = 0;

const TYPES = ['email', 'tel', 'cpf', 'number', 'money', 'date', 'text', 'textarea'];

const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function inferType(label) {
  const l = normalize(label);
  if (/e-?mail/.test(l)) return 'email';
  if (/\bcpf\b/.test(l)) return 'cpf';
  if (/celular|telefone|whatsapp|phone/.test(l)) return 'tel';
  if (/valor|amount|quantia/.test(l)) return 'money';
  if (/mensagem|message|comentario/.test(l)) return 'textarea';
  return 'text';
}

function maskCpf(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  return d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function maskTel(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
}

function maskMoney(v) {
  const d = v.replace(/\D/g, '');
  if (!d) return '';
  return (Number(d) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
}

function buildField(id, index, cells) {
  const [labelCell, placeholderCell, optionsCell] = cells;
  let label = labelCell.textContent.trim();
  const required = /\*\s*$/.test(label);
  label = label.replace(/\*\s*$/, '').trim();
  const tokens = normalize(optionsCell?.textContent || '').split(/[\s,]+/).filter(Boolean);
  const type = tokens.find((t) => TYPES.includes(t)) || inferType(label);

  const field = document.createElement('div');
  field.className = `lead-form-field lead-form-field-${type}`;
  if (tokens.includes('half')) field.classList.add('lead-form-field-half');

  const inputId = `${id}-field-${index}`;
  const labelEl = document.createElement('label');
  labelEl.htmlFor = inputId;
  labelEl.textContent = label;
  if (required) {
    const mark = document.createElement('span');
    mark.className = 'lead-form-required';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '*';
    labelEl.append(mark);
  }

  const control = document.createElement(type === 'textarea' ? 'textarea' : 'input');
  control.id = inputId;
  control.name = normalize(label).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `field-${index}`;
  control.required = required;
  const placeholder = placeholderCell?.textContent.trim();
  if (placeholder) control.placeholder = placeholder;

  if (type !== 'textarea') {
    const attrs = {
      email: { type: 'email', autocomplete: 'email' },
      tel: { type: 'tel', autocomplete: 'tel', inputMode: 'tel' },
      cpf: { type: 'text', inputMode: 'numeric', pattern: '\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}' },
      number: { type: 'number' },
      money: { type: 'text', inputMode: 'numeric' },
      date: { type: 'date' },
      text: { type: 'text' },
    }[type];
    Object.entries(attrs).forEach(([k, v]) => { control[k] = v; });
    const mask = { cpf: maskCpf, tel: maskTel, money: maskMoney }[type];
    if (mask) control.addEventListener('input', () => { control.value = mask(control.value); });
  }

  const error = document.createElement('p');
  error.className = 'lead-form-error';
  error.id = `${inputId}-error`;
  error.hidden = true;
  control.setAttribute('aria-describedby', error.id);
  control.addEventListener('blur', () => {
    const invalid = !control.checkValidity();
    field.classList.toggle('lead-form-field-invalid', invalid);
    control.setAttribute('aria-invalid', String(invalid));
    error.hidden = !invalid;
    error.textContent = invalid ? control.validationMessage : '';
  });

  field.append(labelEl, control, error);
  return field;
}

export default function decorate(block) {
  formId += 1;
  const id = `lead-form-${formId}`;

  const intro = document.createElement('div');
  intro.className = 'lead-form-intro';
  const media = document.createElement('div');
  media.className = 'lead-form-media';
  const form = document.createElement('form');
  form.className = 'lead-form-form';
  form.noValidate = true;
  const fields = document.createElement('div');
  fields.className = 'lead-form-fields';
  const footer = document.createElement('div');
  footer.className = 'lead-form-footer';

  let fieldIndex = 0;
  [...block.children].forEach((row) => {
    let cells = [...row.children];
    // picture-only cells feed the media column, wherever they are authored
    cells = cells.filter((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        media.append(...cell.querySelectorAll('picture'));
        return false;
      }
      return true;
    });
    if (!cells.length) return;

    const hasHeading = cells.some((c) => c.querySelector('h1, h2, h3, h4, h5, h6'));
    const hasLink = cells.some((c) => c.querySelector('a[href]'));
    const isIntro = hasHeading || (!intro.childNodes.length && !fieldIndex && !hasLink
      && cells.length === 1 && cells[0].textContent.trim().length > 60);

    if (isIntro) {
      cells.forEach((c) => intro.append(...c.childNodes));
    } else if (hasLink) {
      cells.forEach((c) => footer.append(...c.childNodes));
    } else {
      fieldIndex += 1;
      fields.append(buildField(id, fieldIndex, cells));
    }
  });

  // the last link in the footer becomes the submit button
  const links = footer.querySelectorAll('a[href]');
  const cta = links[links.length - 1];
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'button lead-form-submit';
  submit.textContent = cta ? cta.textContent.trim() : 'Enviar';
  const target = cta ? cta.href : null;
  if (cta) {
    const p = cta.closest('p');
    cta.remove();
    if (p && !p.textContent.trim() && !p.children.length) p.remove();
  }
  const actions = document.createElement('div');
  actions.className = 'lead-form-actions';
  actions.append(submit);

  const status = document.createElement('p');
  status.className = 'lead-form-status';
  status.setAttribute('role', 'status');

  form.append(fields);
  if (footer.childNodes.length) form.append(footer);
  form.append(actions, status);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const controls = [...form.querySelectorAll('input, textarea')];
    controls.forEach((c) => c.dispatchEvent(new Event('blur')));
    const firstInvalid = controls.find((c) => !c.checkValidity());
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    if (target) window.location.href = target;
  });

  const main = document.createElement('div');
  main.className = 'lead-form-main';
  if (intro.childNodes.length) main.append(intro);
  main.append(form);

  block.replaceChildren(main);
  if (media.children.length) block.append(media);
  else block.classList.add('lead-form-no-media');
}
