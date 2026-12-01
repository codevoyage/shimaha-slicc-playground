/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-video. Base: hero.
 * Source: https://www.mayoclinic.org/executive-health (#hero / .cmp-video-hero)
 *
 * Full-bleed background video hero. The block is 1-column / 3-row:
 *   Row 1: block name
 *   Row 2: background poster image (optional)
 *   Row 3: a bare link to the video file (.mp4 — the block JS turns it into the
 *          background <video>), the H1 title, and a subtitle paragraph.
 *
 * Also handles (https://www.suncorp.com.au/learn-about/...):
 *   section.canvas--responsive_image / .canvas__bg_image.BgPlaceholder--responsive-image
 *   A full-width background photo banner with no text. Emits the image row
 *   only (plus a content row if the overlay column ever carries text).
 */

/** Resolve the best image URL from an <img>, srcset, data-* or inline background. */
function getBgImageSrc(container) {
  const img = container.querySelector('img');
  if (img) {
    const src = img.getAttribute('src')
      || img.getAttribute('data-src')
      || (img.getAttribute('srcset') || img.getAttribute('data-srcset') || '')
        .split(',')[0].trim().split(/\s+/)[0];
    if (src && !src.startsWith('data:')) return src;
  }
  const source = container.querySelector('picture source[srcset]');
  if (source) {
    const src = source.getAttribute('srcset').split(',')[0].trim().split(/\s+/)[0];
    if (src) return src;
  }
  const styled = [container, ...container.querySelectorAll('[style*="background"]')];
  for (let i = 0; i < styled.length; i += 1) {
    const style = styled[i].getAttribute('style') || '';
    const m = style.match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i);
    if (m) return m[1];
  }
  const dataSrc = container.getAttribute('data-src')
    || container.getAttribute('data-bg')
    || container.getAttribute('data-background-image');
  return dataSrc || '';
}

function parseResponsiveImageBanner(element, document) {
  const section = element.closest('section.canvas--responsive_image')
    || (element.matches('section.canvas--responsive_image') ? element : null)
    || element.querySelector('section.canvas--responsive_image')
    || element;
  const bg = section.matches('.canvas__bg_image')
    ? section
    : section.querySelector('.canvas__bg_image, .BgPlaceholder--responsive-image') || section;

  const cells = [];

  const src = getBgImageSrc(bg);
  if (src) {
    const srcImg = bg.querySelector('img');
    const img = document.createElement('img');
    img.src = src;
    img.alt = (srcImg && srcImg.getAttribute('alt'))
      || bg.getAttribute('title')
      || section.getAttribute('title')
      || '';
    cells.push([img]);
  }

  // Overlay column: empty on the reference page, but keep any authored text.
  const contentCell = [];
  const overlay = section.querySelector('.canvas__content_with_image');
  if (overlay) {
    overlay.querySelectorAll('h1, h2, h3, h4, h5, h6, p, a').forEach((el) => {
      if (!el.textContent.trim()) return;
      // Skip links already captured inside a heading/paragraph.
      if (el.tagName === 'A' && el.closest('h1, h2, h3, h4, h5, h6, p')) return;
      contentCell.push(el);
    });
  }
  if (contentCell.length) {
    if (!cells.length) cells.push(['']);
    cells.push([contentCell]);
  }

  if (!cells.length) {
    section.replaceWith(...section.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-video', cells });
  section.replaceWith(block);
}

export default function parse(element, { document }) {
  // Suncorp image-only banner (no video, no text).
  if (
    element.matches('section.canvas--responsive_image, .BgPlaceholder--responsive-image')
    || element.closest('section.canvas--responsive_image')
    || (!element.querySelector('.cmp-video-hero, video')
      && element.querySelector('section.canvas--responsive_image, .BgPlaceholder--responsive-image'))
  ) {
    parseResponsiveImageBanner(element, document);
    return;
  }

  const hero = element.matches('.cmp-video-hero')
    ? element
    : element.querySelector('.cmp-video-hero') || element;

  // Heading.
  const titleEl = hero.querySelector('h1, .cmp-video-hero__hero-title, h2');

  // Subtitle / CTA text (the source uses the modal button text as the subtitle).
  const subtitleEl = hero.querySelector(
    '.cmp-video-hero__cta-text, .cmp-video-hero__subtitle, p:not(.sr-only)',
  );

  // Background video source + poster.
  const video = hero.querySelector('video');
  let videoSrc = '';
  let posterSrc = '';
  if (video) {
    const source = video.querySelector('source');
    videoSrc = (source && source.getAttribute('src'))
      || video.getAttribute('src')
      || '';
    posterSrc = video.getAttribute('poster') || '';
    if (!posterSrc) {
      const fallbackImg = video.querySelector('img');
      if (fallbackImg) posterSrc = fallbackImg.getAttribute('src') || '';
    }
  }

  const cells = [];

  // Row 2: background poster image (optional).
  if (posterSrc) {
    const img = document.createElement('img');
    img.src = posterSrc;
    img.alt = (titleEl && titleEl.textContent.trim()) || 'Hero background';
    cells.push([img]);
  }

  // Row 3: content cell — video link + heading + subtitle.
  const contentCell = [];

  // Video link: a bare anchor whose href is the .mp4 so the block JS detects it.
  if (videoSrc) {
    const a = document.createElement('a');
    a.href = videoSrc;
    a.textContent = videoSrc;
    const p = document.createElement('p');
    p.append(a);
    contentCell.push(p);
  }

  if (titleEl) {
    const h = document.createElement('h1');
    h.textContent = titleEl.textContent.trim();
    contentCell.push(h);
  }

  if (subtitleEl) {
    const text = subtitleEl.textContent.trim();
    if (text) {
      const p = document.createElement('p');
      p.textContent = text;
      contentCell.push(p);
    }
  }

  if (contentCell.length === 0 && !posterSrc) {
    element.replaceWith(...element.childNodes);
    return;
  }

  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-video', cells });
  element.replaceWith(block);
}
