/**
 * Carousel hero: full-width promo slides with one control bar
 * (prev arrow, dots, next arrow). The arrows and dots are drawn here; they are
 * not authored content.
 * Content: one row per slide. A cell holding only a picture is the slide image
 * (a second picture-only cell is used as the mobile image); the other cell holds
 * heading, text and CTA button(s).
 * @param {Element} block The block element
 */

let carouselId = 0;

function setActive(block, index) {
  const slides = block.querySelectorAll('.carousel-hero-slide');
  const dots = block.querySelectorAll('.carousel-hero-dot');
  block.dataset.activeSlide = index;
  slides.forEach((slide, i) => {
    const active = i === index;
    slide.setAttribute('aria-hidden', !active);
    slide.querySelectorAll('a, button').forEach((el) => {
      if (active) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
  });
  dots.forEach((dot, i) => {
    if (i === index) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}

function showSlide(block, index) {
  const slides = block.querySelectorAll('.carousel-hero-slide');
  const target = (index + slides.length) % slides.length;
  const track = block.querySelector('.carousel-hero-slides');
  // relative to the first slide so the track's inline padding (desktop peek) is respected
  track.scrollTo({ top: 0, left: slides[target].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
  setActive(block, target);
}

function buildControls(block, count) {
  const nav = document.createElement('div');
  nav.className = 'carousel-hero-controls';

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'carousel-hero-prev';
  prev.setAttribute('aria-label', 'Banner anterior');

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'carousel-hero-next';
  next.setAttribute('aria-label', 'Próximo banner');

  const dots = document.createElement('ol');
  dots.className = 'carousel-hero-dots';
  for (let i = 0; i < count; i += 1) {
    const li = document.createElement('li');
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-hero-dot';
    dot.setAttribute('aria-label', `Ir para slide ${i + 1}`);
    dot.addEventListener('click', () => showSlide(block, i));
    li.append(dot);
    dots.append(li);
  }

  prev.addEventListener('click', () => showSlide(block, Number(block.dataset.activeSlide) - 1));
  next.addEventListener('click', () => showSlide(block, Number(block.dataset.activeSlide) + 1));

  nav.append(prev, dots, next);
  return nav;
}

export default function decorate(block) {
  carouselId += 1;
  const id = `carousel-hero-${carouselId}`;
  const rows = [...block.children];

  block.id = id;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'carousel');

  const track = document.createElement('ul');
  track.className = 'carousel-hero-slides';

  rows.forEach((row, i) => {
    const slide = document.createElement('li');
    slide.className = 'carousel-hero-slide';
    slide.id = `${id}-slide-${i}`;
    slide.dataset.slideIndex = i;
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${i + 1} / ${rows.length}`);

    let mediaCount = 0;
    [...row.children].forEach((cell) => {
      const onlyMedia = cell.querySelector('picture') && !cell.textContent.trim();
      if (onlyMedia) {
        cell.className = mediaCount === 0 ? 'carousel-hero-slide-image' : 'carousel-hero-slide-image-mobile';
        mediaCount += 1;
      } else {
        cell.className = 'carousel-hero-slide-content';
      }
      if (cell.children.length || cell.textContent.trim()) slide.append(cell);
    });
    if (mediaCount > 1) slide.classList.add('carousel-hero-slide-has-mobile');
    if (!slide.querySelector('.carousel-hero-slide-content')) slide.classList.add('carousel-hero-slide-image-only');

    // first slide image is the LCP candidate
    if (i === 0) slide.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
    else slide.querySelectorAll('img').forEach((img) => { img.loading = 'lazy'; });

    track.append(slide);
  });

  block.replaceChildren(track);

  if (rows.length > 1) {
    block.append(buildControls(block, rows.length));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(block, Number(entry.target.dataset.slideIndex));
      });
    }, { root: track, threshold: 0.6 });
    track.querySelectorAll('.carousel-hero-slide').forEach((s) => observer.observe(s));
  }
  setActive(block, 0);
}
