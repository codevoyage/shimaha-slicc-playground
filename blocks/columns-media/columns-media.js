/**
 * Columns media: text beside an image or illustration.
 * Content: one or more rows; one cell per column. A cell holding only a
 * picture becomes the media column; others are text columns. A text cell may
 * be split further into sub-columns by authoring extra cells (e.g. the dark
 * careers box: photo | heading + figure | text | CTA).
 * A cell holding only a link to a video file (.mp4/.webm) becomes a muted,
 * looping video in the media column (loaded when it nears the viewport).
 * Options: `boxed` (blue slanted panel; a full-width band in a brand-blue
 * section), `dark` (dark panel), `outlined` (bordered card).
 * @param {Element} block The block element
 */
const VIDEO_FILE = /\.(mp4|webm)(\?.*)?$/i;

function videoLink(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1 || cell.querySelector('picture')) return null;
  const [link] = links;
  if (!VIDEO_FILE.test(new URL(link.href, window.location.href).pathname)) return null;
  return cell.textContent.trim() === link.textContent.trim() ? link : null;
}

function buildVideo(cell, link) {
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.preload = 'none';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) video.autoplay = true;
  const { href } = link;
  cell.replaceChildren(video);
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    observer.disconnect();
    video.src = href;
    if (!reduceMotion) video.play().catch(() => {});
  }, { rootMargin: '200px' });
  observer.observe(cell);
}

export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-media-row');
    const cells = [...row.children];
    row.style.setProperty('--columns-media-count', cells.length);
    cells.forEach((cell) => {
      const link = videoLink(cell);
      if (link) {
        buildVideo(cell, link);
        cell.classList.add('columns-media-media', 'columns-media-video');
        return;
      }
      const pic = cell.querySelector('picture');
      const onlyMedia = pic && !cell.textContent.trim();
      cell.classList.add(onlyMedia ? 'columns-media-media' : 'columns-media-text');
    });
    const textCells = cells.filter((c) => c.classList.contains('columns-media-text'));
    if (textCells.length > 1) row.classList.add('columns-media-row-multi');
  });
}
