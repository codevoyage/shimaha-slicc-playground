/**
 * FGTS calculator: estimates the FGTS saque-aniversário advance.
 * The form controls are built here from authored labels.
 *
 * Content: key/value rows (key in the first cell, value in the second). Keys
 * are matched without accents/case, Portuguese or English:
 *   mes | month      -> label of the birthday-month select
 *   saldo | balance  -> label of the balance input (extra paragraphs = hint)
 *   resultado | result -> caption above the computed amount
 *   botao | button | cta -> the CTA link (also picked up from the result cell)
 *   taxa | rate      -> optional monthly rate in % (e.g. 1,24); default 1.24 (source rate)
 *   anos | years     -> optional number of yearly withdrawals advanced; default 1
 *   minimo | minimum -> optional minimum balance; default 200
 * Rows with one cell are taken positionally: month label, balance label, result.
 *
 * Estimate: for each year, the withdrawal from the official saque-aniversário
 * table (percentage + additional amount per balance band) is applied to the
 * remaining balance and discounted at the monthly rate for the months until
 * that birthday month. No data leaves the page; the CTA is the authored link.
 * @param {Element} block The block element
 */

const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho',
  'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

// [upper bound of the band, rate, additional amount]
const BANDS = [
  [500, 0.5, 0],
  [1000, 0.4, 50],
  [5000, 0.3, 150],
  [10000, 0.2, 650],
  [15000, 0.15, 1150],
  [20000, 0.1, 1900],
  [Infinity, 0.05, 2900],
];

const KEYS = {
  month: ['mes', 'month', 'mes do aniversario'],
  balance: ['saldo', 'balance', 'saldo fgts'],
  result: ['resultado', 'result'],
  button: ['botao', 'button', 'cta', 'link'],
  rate: ['taxa', 'rate', 'juros'],
  years: ['anos', 'years'],
  minimum: ['minimo', 'minimum', 'saldo minimo'],
};

const normalize = (s) => s.normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().trim()
  .replace(/[:*]/g, '');

const parseNumber = (s) => {
  const clean = String(s).replace(/[^\d,.-]/g, '');
  if (!clean) return NaN;
  // pt-BR: "1.234,56" -> 1234.56 ; also accept "1234.56"
  const n = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean;
  return Number(n);
};

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function withdrawal(balance) {
  const [, rate, extra] = BANDS.find(([max]) => balance <= max);
  return Math.min(balance, balance * rate + extra);
}

export function estimate({
  balance, birthMonth, rate = 0, years = 1, now = new Date(),
}) {
  let remaining = balance;
  let total = 0;
  const monthsToFirst = ((birthMonth - now.getMonth() + 12) % 12) || 12;
  for (let k = 0; k < years && remaining > 0; k += 1) {
    const amount = withdrawal(remaining);
    remaining -= amount;
    total += amount / ((1 + rate / 100) ** (monthsToFirst + 12 * k));
  }
  return total;
}

function readConfig(block) {
  const config = {};
  const positional = ['month', 'balance', 'result'];
  let pos = 0;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    let key;
    let value;
    if (cells.length > 1) {
      const k = normalize(cells[0].textContent);
      key = Object.keys(KEYS).find((name) => KEYS[name].includes(k));
      [, value] = cells;
    } else {
      key = positional[pos];
      pos += 1;
      [value] = cells;
    }
    if (key && value) config[key] = value;
  });
  return config;
}

function cellText(cell, fallback) {
  const first = cell?.querySelector('p, h1, h2, h3, h4, h5, h6') || cell;
  return first?.textContent.trim() || fallback;
}

let calcId = 0;

export default function decorate(block) {
  calcId += 1;
  const id = `fgts-calculator-${calcId}`;
  const config = readConfig(block);

  const rate = parseNumber(config.rate?.textContent || '1.24') || 0;
  const years = Math.max(1, Math.round(parseNumber(config.years?.textContent || '1') || 1));
  const minimum = parseNumber(config.minimum?.textContent || '200') || 0;
  const link = (config.button || config.result)?.querySelector('a[href]');

  // form side
  const form = document.createElement('form');
  form.className = 'fgts-calculator-form';
  form.noValidate = true;

  const monthField = document.createElement('div');
  monthField.className = 'fgts-calculator-field';
  const monthLabel = document.createElement('label');
  monthLabel.htmlFor = `${id}-month`;
  monthLabel.textContent = cellText(config.month, 'Qual o mês do seu aniversário?');
  const select = document.createElement('select');
  select.id = `${id}-month`;
  select.name = 'month';
  MONTHS.forEach((name, i) => select.append(new Option(name, i)));
  select.value = new Date().getMonth();
  monthField.append(monthLabel, select);

  const balanceField = document.createElement('div');
  balanceField.className = 'fgts-calculator-field';
  const balanceLabel = document.createElement('label');
  balanceLabel.htmlFor = `${id}-balance`;
  balanceLabel.textContent = cellText(config.balance, 'Quanto você tem de saldo FGTS?');
  const input = document.createElement('input');
  input.id = `${id}-balance`;
  input.name = 'balance';
  input.type = 'text';
  input.inputMode = 'decimal';
  input.autocomplete = 'off';
  input.value = money.format(minimum || 0);
  const hint = document.createElement('p');
  hint.className = 'fgts-calculator-hint';
  hint.id = `${id}-hint`;
  const hintParts = config.balance ? [...config.balance.querySelectorAll('p')].slice(1) : [];
  hint.textContent = hintParts.map((p) => p.textContent.trim()).join(' ')
    || `O saldo deve ser igual ou maior que ${money.format(minimum)}.`;
  input.setAttribute('aria-describedby', hint.id);
  balanceField.append(balanceLabel, input, hint);

  form.append(monthField, balanceField);

  // result side
  const result = document.createElement('div');
  result.className = 'fgts-calculator-result';
  const caption = document.createElement('p');
  caption.className = 'fgts-calculator-result-label';
  caption.textContent = cellText(config.result, 'Você pode receber até');
  const amount = document.createElement('p');
  amount.className = 'fgts-calculator-amount';
  amount.setAttribute('aria-live', 'polite');
  result.append(caption, amount);
  if (link) {
    const p = document.createElement('p');
    p.className = 'fgts-calculator-cta';
    // source CTA: white inverted trapezoid button
    link.classList.add('button', 'secondary');
    p.append(link);
    result.append(p);
  }

  const compute = () => {
    const balance = parseNumber(input.value);
    const valid = Number.isFinite(balance) && balance >= minimum;
    input.setAttribute('aria-invalid', String(!valid));
    balanceField.classList.toggle('fgts-calculator-invalid', !valid);
    amount.textContent = valid
      ? money.format(estimate({
        balance, birthMonth: Number(select.value), rate, years,
      }))
      : money.format(0);
  };

  input.addEventListener('input', compute);
  input.addEventListener('blur', () => {
    const balance = parseNumber(input.value);
    if (Number.isFinite(balance)) input.value = money.format(balance);
  });
  select.addEventListener('change', compute);
  form.addEventListener('submit', (e) => e.preventDefault());

  block.replaceChildren(form, result);
  compute();
}
