/*
 * Accordion Block
 * Expandable panels (product detail panels, FAQ questions).
 * Each row: [label] [body]. A body holding only a link to a /fragments/ page
 * is replaced by that fragment's content the first time the panel opens.
 * Option `show-more-bar`: the label row renders as a full-width toggle bar.
 */

import { loadFragment } from '../fragment/fragment.js';

/**
 * Returns the fragment path when the body is a single link to a fragment.
 * @param {Element} body The panel body
 * @returns {string|null} The fragment pathname
 */
function getFragmentPath(body) {
  const links = body.querySelectorAll('a');
  if (links.length !== 1) return null;
  const link = links[0];
  if (body.textContent.trim() !== link.textContent.trim()) return null;
  const url = new URL(link.getAttribute('href'), window.location.href);
  if (!url.pathname.includes('/fragments/')) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

/**
 * Loads fragment content into a panel body once.
 * @param {Element} body The panel body
 */
async function loadPanelFragment(body) {
  if (body.dataset.fragmentLoaded) return;
  const path = getFragmentPath(body);
  if (!path) return;
  body.dataset.fragmentLoaded = 'true';
  const fragment = await loadFragment(path);
  if (fragment) body.replaceChildren(...fragment.childNodes);
}

export default function decorate(block) {
  const isBar = block.classList.contains('show-more-bar');

  [...block.children].forEach((row) => {
    const [label, body = document.createElement('div')] = [...row.children];

    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    if (label) summary.append(...label.childNodes);

    if (isBar) {
      const text = summary.textContent.trim();
      const labelText = document.createElement('span');
      labelText.className = 'accordion-item-label-text';
      labelText.append(...summary.childNodes);
      const icon = document.createElement('span');
      icon.className = 'accordion-item-icon';
      icon.setAttribute('aria-hidden', 'true');
      summary.append(labelText, icon);
      if (!text) summary.setAttribute('aria-label', 'Show more');
    }

    body.className = 'accordion-item-body';

    const details = document.createElement('details');
    details.className = 'accordion-item';
    details.append(summary, body);

    if (getFragmentPath(body)) {
      details.addEventListener('toggle', () => {
        if (details.open) loadPanelFragment(body);
      });
    }

    if (isBar && !summary.textContent.trim()) {
      details.addEventListener('toggle', () => {
        summary.setAttribute('aria-label', details.open ? 'Show less' : 'Show more');
      });
    }

    row.replaceWith(details);
  });
}
