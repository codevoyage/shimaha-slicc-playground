/*
 * Cards Icon Links Block
 * Linked tiles: icon + title (+ optional text). The tile's link covers the whole tile.
 * Each row: [icon image] [title link, optional text].
 * A row holding only a horizontal rule (or "---") renders as a divider between tiles.
 * Options: `compact` (icon + title only), `document-thumbnail` (large document preview image).
 */

import { createOptimizedPicture } from '../../scripts/aem.js';

function isDividerRow(row) {
  const text = row.textContent.trim();
  const hasMedia = row.querySelector('picture, img, a');
  return !hasMedia && (row.querySelector('hr') || /^-{3,}$/.test(text));
}

/** Separates sibling elements with a space so the tile's text (and link name) reads as words. */
function spaceChildren(parent) {
  [...parent.children].slice(1).forEach((child) => child.before(document.createTextNode(' ')));
}

function unwrapLink(a) {
  a.replaceWith(...a.childNodes);
}

function decorateCard(row) {
  const li = document.createElement('li');
  li.className = 'cards-icon-links-card';

  const cells = [...row.children].filter((div) => div.textContent.trim() || div.querySelector('picture, img'));
  cells.forEach((div) => {
    if (div.children.length === 1 && div.querySelector('picture, img') && !div.textContent.trim()) {
      div.className = 'cards-icon-links-card-image';
    } else {
      div.className = 'cards-icon-links-card-body';
      spaceChildren(div);
    }
  });

  const links = cells.flatMap((div) => [...div.querySelectorAll('a[href]')]);
  const primary = links.find((a) => a.closest('.cards-icon-links-card-body')) || links[0];
  const singleTarget = primary && links.every((a) => a.href === primary.href);

  let content;
  if (singleTarget) {
    // one destination: the whole tile is the link, as on the source site
    content = document.createElement('a');
    content.href = primary.getAttribute('href');
    ['target', 'rel', 'title'].forEach((attr) => {
      if (primary.hasAttribute(attr)) content.setAttribute(attr, primary.getAttribute(attr));
    });
    links.forEach(unwrapLink);
  } else {
    content = document.createElement('div');
    if (primary) {
      // several destinations: the primary link is stretched over the tile by CSS
      primary.classList.add('cards-icon-links-card-link');
      li.classList.add('has-link');
      li.querySelectorAll('.cards-icon-links-card-image a').forEach((a) => {
        if (a !== primary) {
          a.setAttribute('tabindex', '-1');
          a.setAttribute('aria-hidden', 'true');
        }
      });
    }
  }
  content.className = 'cards-icon-links-card-content';
  content.append(...cells);
  spaceChildren(content);
  li.append(content);
  return li;
}

export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    if (isDividerRow(row)) {
      const li = document.createElement('li');
      li.className = 'cards-icon-links-divider';
      li.setAttribute('aria-hidden', 'true');
      ul.append(li);
      return;
    }
    ul.append(decorateCard(row));
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(ul);
}
