import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Cards Article List block (variant of cards)
 * Narrow vertical list of article teasers: thumbnail, linked title, date.
 *
 * Authored structure: one row per article.
 *   - cell 1: thumbnail image (optionally linked)
 *   - cell 2: linked title (heading or paragraph) + date paragraph
 * The thumbnail is linked to the title's URL when it isn't linked already.
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-article-list-item';
    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((div) => {
      const hasPicture = div.querySelector('picture');
      div.className = hasPicture && !div.textContent.trim()
        ? 'cards-article-list-image'
        : 'cards-article-list-body';
    });

    const body = li.querySelector('.cards-article-list-body');
    const titleLink = body?.querySelector('a[href]');
    if (body && titleLink) {
      const titleEl = titleLink.closest('h1, h2, h3, h4, h5, h6, p') || titleLink;
      titleEl.classList.add('cards-article-list-title');
      // Remaining text blocks (e.g. the date) get a meta class.
      [...body.children].forEach((child) => {
        if (child !== titleEl && !child.contains(titleEl)) child.classList.add('cards-article-list-date');
      });
    }

    const image = li.querySelector('.cards-article-list-image');
    if (image && titleLink && !image.querySelector('a')) {
      const picture = image.querySelector('picture');
      const link = document.createElement('a');
      link.href = titleLink.href;
      link.tabIndex = -1;
      link.setAttribute('aria-hidden', 'true');
      picture.replaceWith(link);
      link.append(picture);
    }

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '240' }]));
  });

  block.replaceChildren(ul);
}
