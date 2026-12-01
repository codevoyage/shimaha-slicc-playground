import { loadFragment } from '../fragment/fragment.js';

/**
 * FAQ accordion: expandable question/answer list.
 * Content: one row per item, two cells: question | answer. If the answer cell
 * holds only a link to a fragment (a same-site path such as /fragments/faq/x),
 * the fragment is loaded into the panel when it is first opened, so a panel can
 * contain other blocks.
 * Each question is a disclosure button (aria-expanded / aria-controls) that
 * shows or hides its answer region.
 * Options: `divider-lines` (a rule between items, chevron without circle).
 * @param {Element} block The block element
 */

let accordionId = 0;

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M396 235L269.3 354.2c-4.2 4.2-9.2 5.8-13.3 5.8c-5 0-10-1.7-14.2-5L115.2 235c-8.3-7.5-8.3-20-.8-28.3s20-8.3 28.3-.8L256 312.5 368.5 205.8c8.3-7.5 20.8-7.5 28.3 .8s7.5 20.8-.8 28.3z"/></svg>';

function fragmentPath(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1 || cell.textContent.trim() !== links[0].textContent.trim()) return null;
  const url = new URL(links[0].href, window.location.href);
  if (url.origin !== window.location.origin || !url.pathname.includes('/fragments/')) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

async function open(button, panel, path) {
  button.setAttribute('aria-expanded', 'true');
  panel.hidden = false;
  if (!path || panel.dataset.loaded) return;
  panel.dataset.loaded = 'true';
  const fragment = await loadFragment(path);
  if (fragment) panel.replaceChildren(...fragment.childNodes);
}

export default function decorate(block) {
  accordionId += 1;
  const paths = new Map();

  [...block.children].forEach((row, i) => {
    const [label, body] = row.children;
    if (!label) return;
    const id = `faq-accordion-${accordionId}-${i}`;

    const item = document.createElement('div');
    item.className = 'faq-accordion-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-accordion-question';
    button.id = `${id}-q`;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `${id}-a`);

    const text = document.createElement('span');
    text.className = 'faq-accordion-question-text';
    const heading = label.querySelector('h1, h2, h3, h4, h5, h6');
    // a button holds phrasing content only: unwrap a heading or a lone paragraph
    const lone = label.children.length === 1 && label.firstElementChild.matches('p') ? label.firstElementChild : null;
    text.append(...(heading || lone || label).childNodes);

    const icon = document.createElement('span');
    icon.className = 'faq-accordion-icon';
    icon.innerHTML = CHEVRON;
    button.append(text, icon);

    // keep an authored heading level: the heading wraps the button
    if (heading) {
      heading.replaceChildren(button);
      heading.classList.add('faq-accordion-heading');
      item.append(heading);
    } else {
      item.append(button);
    }

    const panel = document.createElement('div');
    panel.className = 'faq-accordion-answer';
    panel.id = `${id}-a`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', button.id);
    panel.hidden = true;

    const path = body ? fragmentPath(body) : null;
    if (path) paths.set(button.id, path);
    else if (body) panel.append(...body.childNodes);

    item.append(panel);
    row.replaceWith(item);
  });

  block.addEventListener('click', (e) => {
    const button = e.target.closest('.faq-accordion-question');
    if (!button || !block.contains(button)) return;
    const panel = block.querySelector(`#${button.getAttribute('aria-controls')}`);
    if (!panel) return;
    if (button.getAttribute('aria-expanded') === 'true') {
      button.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
    } else {
      open(button, panel, paths.get(button.id));
    }
  });
}
