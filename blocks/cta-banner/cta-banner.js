/**
 * CTA banner: a panel with heading (+ optional subtitle) and a CTA link beside a
 * photo.
 * Content: one row, two cells: text | image (either order; the authored order
 * is kept on desktop).
 * Options: `text-over-photo` (the photo fills the banner, text sits on it),
 * `green` (colour modifier for the design pass; same layout).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const media = document.createElement('div');
  media.className = 'cta-banner-media';
  const content = document.createElement('div');
  content.className = 'cta-banner-content';

  cells.forEach((cell) => {
    const onlyMedia = cell.querySelector('picture') && !cell.textContent.trim();
    if (onlyMedia) {
      if (!content.childNodes.length) block.classList.add('cta-banner-media-first');
      media.append(...cell.childNodes);
    } else {
      content.append(...cell.childNodes);
    }
  });

  const parts = [];
  if (media.children.length) parts.push(media);
  if (content.childNodes.length) parts.push(content);
  if (!block.classList.contains('cta-banner-media-first')) parts.reverse();
  block.replaceChildren(...parts);
  if (!media.children.length) block.classList.add('cta-banner-no-media');

  // a link alone in its paragraph is the CTA: render it as the site button
  content.querySelectorAll(':scope > p').forEach((p) => {
    const link = p.querySelector(':scope > a');
    const alone = link && p.children.length === 1
      && p.textContent.trim() === link.textContent.trim();
    if (!alone) return;
    p.classList.add('cta-banner-cta');
    link.classList.add('button', 'secondary');
  });
}
