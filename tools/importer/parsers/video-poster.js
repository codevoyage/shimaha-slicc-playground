/* eslint-disable */
/* global WebImporter */
/**
 * Parser for video-poster (Agibank). Base: video (embed).
 * Root (about):
 *   main > section > section[data-slice-type="banner_hero_video"] > div > div:has(> video)
 *   holds a <video src="...mp4" autoplay muted loop> and an overlay with a play <svg> + <span> title.
 *
 * Content model: library Video convention, 1 column / 1 content row. The single cell holds,
 * in order: optional poster image (video[poster] or sibling <img>), <p><a>VIDEO_URL</a></p>,
 * and the title <p>. blocks/video-poster/video-poster.js reads picture, link and title from
 * any cell layout, so this renders the same as poster | link | title columns.
 * The play svg is decorative and dropped (the block draws its own button).
 *
 * Variant: none.
 */
function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
}

function makeImg(src, alt, document) {
  const img = document.createElement('img');
  img.src = absUrl(src);
  img.alt = alt || '';
  return img;
}

const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

export default function parse(element, { document }) {
  const video = element.querySelector('video');
  const content = [];

  // poster: video[poster] or a sibling <img>
  const posterAttr = video && video.getAttribute('poster');
  const posterImg = element.querySelector('img');
  if (posterAttr) content.push(makeImg(posterAttr, '', document));
  else if (posterImg) content.push(makeImg(posterImg.getAttribute('src'), posterImg.getAttribute('alt'), document));

  // video link: video[src] or first source[src]
  let src = video ? video.getAttribute('src') : '';
  if (!src && video) {
    const source = video.querySelector('source[src]');
    if (source) src = source.getAttribute('src');
  }
  src = absUrl(src);
  if (src) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = src;
    a.textContent = src;
    p.append(a);
    content.push(p);
  }

  // title: overlay heading or span text
  const titleEl = [...element.querySelectorAll('h1,h2,h3,h4,h5,h6,span,p')]
    .find((el) => !el.closest('svg') && norm(el.textContent));
  const title = norm(titleEl ? titleEl.textContent : '');
  if (title) {
    const p = document.createElement('p');
    p.textContent = title;
    content.push(p);
  }

  const cells = [[content]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'video-poster', cells });
  element.replaceWith(block);
}
