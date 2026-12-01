/*
 * Carousel Equipment Types Block
 * Arrow-driven slider of application / equipment icons with captions.
 * Each row: [icon image] [caption, optionally linked]. Several slides are visible at once;
 * the arrows move the track by one slide and, like the source slider, wrap around at either end.
 */

import { createOptimizedPicture } from '../../scripts/aem.js';

let carouselId = 0;

function scrollBySlide(track, direction) {
  const slide = track.querySelector('.carousel-equipment-types-slide');
  if (!slide) return;
  const max = track.scrollWidth - track.clientWidth;
  if (direction > 0 && track.scrollLeft >= max - 1) {
    track.scrollTo({ left: 0, behavior: 'smooth' });
    return;
  }
  if (direction < 0 && track.scrollLeft <= 1) {
    track.scrollTo({ left: max, behavior: 'smooth' });
    return;
  }
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  track.scrollBy({ left: direction * (slide.offsetWidth + gap), behavior: 'smooth' });
}

export default function decorate(block) {
  carouselId += 1;
  const id = `carousel-equipment-types-${carouselId}`;
  block.id = id;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'Carousel');

  const track = document.createElement('ul');
  track.className = 'carousel-equipment-types-slides';
  track.id = `${id}-slides`;
  track.tabIndex = 0;

  const rows = [...block.children];
  rows.forEach((row, idx) => {
    const slide = document.createElement('li');
    slide.className = 'carousel-equipment-types-slide';
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${idx + 1} / ${rows.length}`);

    [...row.children].forEach((cell) => {
      if (!cell.textContent.trim() && !cell.querySelector('picture, img')) return;
      const isImage = cell.querySelector('picture, img') && !cell.textContent.trim();
      cell.className = isImage
        ? 'carousel-equipment-types-slide-image'
        : 'carousel-equipment-types-slide-content';
      slide.append(cell);
    });

    // make the whole slide clickable through its first link
    const link = slide.querySelector('a[href]');
    if (link) {
      link.classList.add('carousel-equipment-types-slide-link');
      slide.classList.add('has-link');
    }

    track.append(slide);
  });

  track.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]));
  });

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'slide-prev';
  prev.setAttribute('aria-label', 'Previous');
  prev.setAttribute('aria-controls', track.id);

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'slide-next';
  next.setAttribute('aria-label', 'Next');
  next.setAttribute('aria-controls', track.id);

  block.replaceChildren(prev, track, next);

  prev.addEventListener('click', () => scrollBySlide(track, -1));
  next.addEventListener('click', () => scrollBySlide(track, 1));

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollBySlide(track, -1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollBySlide(track, 1); }
  });

  const resizeObserver = new ResizeObserver(() => {
    block.classList.toggle('is-static', track.scrollWidth <= track.clientWidth + 1);
  });
  resizeObserver.observe(track);
}
