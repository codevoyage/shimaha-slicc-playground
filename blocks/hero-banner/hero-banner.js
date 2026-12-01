/**
 * Hero banner: page-opening heading, subtitle and CTA beside an illustration.
 * Content: one row, two cells: text | image (either order). A single cell
 * holding text and a picture also works (the picture is moved out).
 * Options: `background-photo` (the image fills the banner behind the text).
 * Images keep the authored <picture>; the first image loads eagerly (LCP).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const media = document.createElement('div');
  media.className = 'hero-banner-media';
  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  cells.forEach((cell) => {
    const onlyMedia = cell.querySelector('picture') && !cell.textContent.trim();
    if (onlyMedia) {
      media.append(...cell.querySelectorAll('picture'));
      return;
    }
    // pictures mixed into the text cell (single-cell authoring) become the media
    cell.querySelectorAll(':scope > p > picture:only-child').forEach((pic) => {
      if (pic.parentElement.textContent.trim()) return;
      const p = pic.parentElement;
      media.append(pic);
      p.remove();
    });
    content.append(...cell.childNodes);
  });

  const backgroundPhoto = block.classList.contains('background-photo');
  // background-photo with more than a title (contacts, links) fills the viewport
  if (backgroundPhoto && content.children.length > 1) block.classList.add('hero-banner-tall');

  // the hero CTA is always a white "trapezoid-inverted" button on the source,
  // even when authored as a plain link; background-photo keeps plain links as text
  const plainLinks = backgroundPhoto ? [] : content.querySelectorAll(':scope > p > a:only-child:not(.button)');
  plainLinks.forEach((a) => {
    const p = a.parentElement;
    if (a.querySelector('img') || p.textContent.trim() !== a.textContent.trim()) return;
    p.className = 'button-wrapper';
    a.classList.add('button', 'secondary');
  });

  const img = media.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }

  block.replaceChildren(content);
  if (media.children.length) {
    if (backgroundPhoto) block.prepend(media);
    else block.append(media);
  } else {
    block.classList.add('hero-banner-no-media');
  }
}
