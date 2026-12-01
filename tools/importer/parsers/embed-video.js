/* eslint-disable */
/* global WebImporter */
/**
 * Parser for embed-video. Base: embed.
 * Source: https://www.suncorp.com.au/learn-about/my-car/safe-driving-tips.html
 * Selectors: section.video, .youtube-video
 *
 * Block is 1 column / 2 rows:
 *   Row 1: block name
 *   Row 2: single cell with a link to the video (optional poster image above it).
 * The link text carries the video title (the block uses it as the iframe title).
 */
function toWatchUrl(raw) {
  if (!raw) return '';
  let src = raw.trim();
  if (src.startsWith('//')) src = `https:${src}`;
  let url;
  try {
    url = new URL(src, 'https://www.youtube.com');
  } catch (e) {
    return '';
  }
  if (/youtube(-nocookie)?\.com$/i.test(url.hostname.replace(/^www\./, ''))) {
    const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
    const id = m ? m[1] : url.searchParams.get('v');
    if (id) return `https://www.youtube.com/watch?v=${id}`;
  }
  if (/youtu\.be$/i.test(url.hostname)) {
    const id = url.pathname.split('/')[1];
    if (id) return `https://www.youtube.com/watch?v=${id}`;
  }
  if (/vimeo\.com$/i.test(url.hostname.replace(/^(www|player)\./, ''))) {
    const id = url.pathname.split('/').filter(Boolean).pop();
    if (id) return `https://vimeo.com/${id}`;
  }
  return url.href;
}

export default function parse(element, { document }) {
  // Overlapping selectors (.youtube-video inside section.video): when the inner
  // match was already converted, the outer wrapper only holds the built block
  // table. Unwrap it rather than parsing the block a second time.
  if (!element.matches('.youtube-video')
    && !element.querySelector('.youtube-video, iframe')
    && element.querySelector('table')) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const root = element.matches('.youtube-video')
    ? element
    : element.querySelector('.youtube-video') || element;

  const iframe = root.querySelector('iframe');
  let videoUrl = '';
  if (iframe) {
    videoUrl = toWatchUrl(iframe.getAttribute('src') || iframe.getAttribute('data-src'));
  }
  if (!videoUrl) {
    const linkEl = root.querySelector('link[href], a[href*="youtu"], a[href*="vimeo"]');
    if (linkEl) videoUrl = toWatchUrl(linkEl.getAttribute('href'));
  }
  if (!videoUrl && iframe && /^yt_/.test(iframe.id || '')) {
    videoUrl = `https://www.youtube.com/watch?v=${iframe.id.replace(/^yt_/, '')}`;
  }

  if (!videoUrl) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const title = (iframe && iframe.getAttribute('title')) || '';
  const contentCell = [];

  // Optional poster image authored above the link.
  const poster = root.querySelector('img');
  if (poster && poster.getAttribute('src')) {
    const img = document.createElement('img');
    img.src = poster.getAttribute('src');
    img.alt = poster.getAttribute('alt') || title;
    contentCell.push(img);
  }

  const a = document.createElement('a');
  a.href = videoUrl;
  a.textContent = title || videoUrl;
  contentCell.push(a);

  const cells = [[contentCell]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'embed-video', cells });
  element.replaceWith(block);
}
