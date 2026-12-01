/**
 * Carousel products: a sideways slider of product cards, several visible at
 * once (1 / 2 / 3 by viewport). Prev/next arrows and dots are drawn here; they
 * are not authored content.
 * Content: one row per card. A picture-only cell becomes the card media; the
 * other cell holds title, text and CTA link.
 * @param {Element} block The block element
 */

let carouselId = 0;

function visibleCount(track) {
  const card = track.querySelector('.carousel-products-card');
  if (!card) return 1;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const fit = (track.clientWidth + gap) / (card.getBoundingClientRect().width + gap);
  return Math.max(1, Math.floor(fit));
}

function update(block) {
  const track = block.querySelector('.carousel-products-track');
  const cards = [...track.children];
  if (!cards.length) return;
  const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
  const index = Math.round(track.scrollLeft / (step || 1));
  const maxScroll = track.scrollWidth - track.clientWidth;
  const atEnd = track.scrollLeft >= maxScroll - 2;
  const pages = Math.max(1, cards.length - visibleCount(track) + 1);
  const active = atEnd ? pages - 1 : Math.min(index, pages - 1);

  block.dataset.activeSlide = active;
  const prev = block.querySelector('.carousel-products-prev');
  const next = block.querySelector('.carousel-products-next');
  if (prev) prev.disabled = track.scrollLeft <= 2;
  if (next) next.disabled = atEnd;

  block.querySelectorAll('.carousel-products-dot').forEach((dot, i) => {
    dot.hidden = i >= pages;
    if (i === active) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  block.classList.toggle('carousel-products-static', maxScroll <= 2);
}

function goTo(block, index) {
  const track = block.querySelector('.carousel-products-track');
  const cards = [...track.children];
  const target = cards[Math.max(0, Math.min(index, cards.length - 1))];
  if (target) track.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
}

export default function decorate(block) {
  carouselId += 1;
  const id = `carousel-products-${carouselId}`;
  block.id = id;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'carousel');

  const track = document.createElement('ul');
  track.className = 'carousel-products-track';
  track.id = `${id}-track`;

  const rows = [...block.children];
  rows.forEach((row, i) => {
    const li = document.createElement('li');
    li.className = 'carousel-products-card';
    li.setAttribute('role', 'group');
    li.setAttribute('aria-roledescription', 'slide');
    li.setAttribute('aria-label', `${i + 1} / ${rows.length}`);
    [...row.children].forEach((cell) => {
      const onlyMedia = cell.querySelector('picture') && !cell.textContent.trim();
      cell.className = onlyMedia ? 'carousel-products-card-media' : 'carousel-products-card-body';
      if (cell.children.length || cell.textContent.trim()) li.append(cell);
    });
    track.append(li);
  });

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'carousel-products-prev';
  prev.setAttribute('aria-label', 'Previous');
  prev.setAttribute('aria-controls', track.id);

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'carousel-products-next';
  next.setAttribute('aria-label', 'Next');
  next.setAttribute('aria-controls', track.id);

  const dots = document.createElement('ol');
  dots.className = 'carousel-products-dots';
  rows.forEach((_, i) => {
    const li = document.createElement('li');
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-products-dot';
    dot.setAttribute('aria-label', `Show item ${i + 1}`);
    dot.addEventListener('click', () => goTo(block, i));
    li.append(dot);
    dots.append(li);
  });

  const viewport = document.createElement('div');
  viewport.className = 'carousel-products-viewport';
  viewport.append(prev, track, next);
  block.replaceChildren(viewport, dots);

  prev.addEventListener('click', () => goTo(block, Number(block.dataset.activeSlide) - 1));
  next.addEventListener('click', () => goTo(block, Number(block.dataset.activeSlide) + 1));

  let ticking = false;
  const schedule = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update(block);
    });
  };
  track.addEventListener('scroll', schedule, { passive: true });
  new ResizeObserver(schedule).observe(track);
  update(block);
}
