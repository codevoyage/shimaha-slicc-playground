/**
 * Video poster: a poster with a play icon and title; clicking it replaces the
 * poster with the video player.
 * Content: one row; cells (any order) hold the poster picture, the video link
 * (YouTube, Vimeo, or a direct .mp4/.webm URL) and the title text. The link
 * text is used as title when no separate title is authored.
 * Without a poster picture, a direct video file plays muted and looped as its
 * own poster (not under prefers-reduced-motion, and only once near the viewport).
 * @param {Element} block The block element
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const PLAY_ICON_PATH = 'M256 18.3c-85.2 0-163.5 45.6-206.1 118.9C7.3 211.5 7.3 301.7 49.9 375C92.5 449.4 170.8 494 256 494c84.2 0 162.5-44.6 205.1-118.9c42.6-73.3 42.6-163.5 0-237.8C418.5 63.9 340.2 18.3 256 18.3zm0 491.5c-91.2 0-174.4-47.6-220-126.8C-9.6 304.7-9.6 208.6 36 129.3C81.6 51 164.8 2.4 256 2.4c90.2 0 173.4 48.6 219 126.8c45.6 79.3 45.6 175.4 0 253.7c-45.6 79.3-128.8 126.8-219 126.8zM196.5 162c-3 2-4 5-4 6.9V343.3c0 3 1 5.9 4 6.9c2 2 5 2 7.9 0l142.7-87.2c2-1 4-4 4-6.9c0-2-2-5-4-5.9L204.5 163c-3-2-5.9-2-7.9-1zm15.9-12.9l142.7 87.2c6.9 4 11.9 11.9 11.9 19.8c0 8.9-5 15.9-11.9 20.8L212.4 364.1c-6.9 4-16.8 4-23.8 0c-7.9-4-12.9-11.9-12.9-20.8V168.9c0-7.9 5-15.9 12.9-20.8c6.9-4 16.8-4 23.8 1z';

function embedFor(href) {
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be' || host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    const vid = host === 'youtu.be'
      ? url.pathname.slice(1)
      : url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop();
    if (!vid) return null;
    return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0` };
  }
  if (host.endsWith('vimeo.com')) {
    const vid = url.pathname.split('/').filter(Boolean).pop();
    if (!vid) return null;
    return { kind: 'iframe', src: `https://player.vimeo.com/video/${encodeURIComponent(vid)}?autoplay=1` };
  }
  if (/\.(mp4|webm|ogg|m3u8)$/i.test(url.pathname)) return { kind: 'video', src: url.href };
  if (url.protocol === 'https:') return { kind: 'iframe', src: url.href };
  return null;
}

function playIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('class', 'video-poster-icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', PLAY_ICON_PATH);
  svg.append(path);
  return svg;
}

/** Muted looping inline preview of a direct video file, used as its own poster. */
function previewVideo(src) {
  const video = document.createElement('video');
  video.className = 'video-poster-preview';
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const play = () => {
    if (!video.src) video.src = src;
    if (reduced.matches || video.dataset.stopped) return;
    video.play().catch(() => {});
  };
  if ('IntersectionObserver' in window) {
    // lazy: load and start only near the viewport, pause when scrolled away
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) play();
        else if (!video.dataset.stopped) video.pause();
      });
    }, { rootMargin: '200px 0px' });
    io.observe(video);
    video.addEventListener('video-poster:stop', () => io.disconnect(), { once: true });
  } else {
    play();
  }
  reduced.addEventListener?.('change', () => {
    if (video.dataset.stopped || !video.src) return;
    if (reduced.matches) video.pause();
    else play();
  });
  return video;
}

export default function decorate(block) {
  const picture = block.querySelector('picture');
  const link = block.querySelector('a[href]');
  const href = link?.getAttribute('href');

  let title = '';
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    if (title) return;
    const clone = cell.cloneNode(true);
    clone.querySelectorAll('a, picture').forEach((el) => el.remove());
    title = clone.textContent.trim();
  });
  if (!title && link && link.textContent.trim() !== href) title = link.textContent.trim();

  const embed = href ? embedFor(href) : null;

  const poster = document.createElement('div');
  poster.className = 'video-poster-poster';
  let preview = null;
  if (picture) {
    poster.append(picture);
    const img = picture.querySelector('img');
    if (img) img.loading = 'lazy';
  } else if (embed?.kind === 'video') {
    preview = previewVideo(embed.src);
    poster.append(preview);
  }

  // visual overlay: play icon + title (the button below is the accessible target)
  const overlay = document.createElement('div');
  overlay.className = 'video-poster-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  const row = document.createElement('div');
  row.className = 'video-poster-label';
  row.append(playIcon());
  if (title) {
    const label = document.createElement('span');
    label.className = 'video-poster-title';
    label.textContent = title;
    row.append(label);
  }
  overlay.append(row);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'video-poster-play';
  button.setAttribute('aria-label', title ? `Play video: ${title}` : 'Play video');

  const stage = document.createElement('div');
  stage.className = 'video-poster-stage';
  stage.append(poster);
  if (embed) stage.append(overlay, button);
  else if (link) {
    // unknown source: keep the authored link as a fallback
    link.classList.add('video-poster-link');
    stage.append(link);
  }

  button.addEventListener('click', () => {
    let player;
    if (embed.kind === 'video') {
      if (preview) {
        // reuse the preview element: restart it with sound and controls
        preview.dataset.stopped = 'true';
        preview.dispatchEvent(new Event('video-poster:stop'));
        player = preview;
        player.removeAttribute('aria-hidden');
        player.removeAttribute('tabindex');
        if (!player.src) player.src = embed.src;
        player.loop = false;
        player.muted = false;
        player.currentTime = 0;
      } else {
        player = document.createElement('video');
        player.src = embed.src;
        player.playsInline = true;
      }
      player.controls = true;
      player.autoplay = true;
    } else {
      player = document.createElement('iframe');
      player.src = embed.src;
      player.title = title || 'Video';
      player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      player.allowFullscreen = true;
    }
    player.className = 'video-poster-player';
    stage.replaceChildren(player);
    if (player.localName === 'video') player.play().catch(() => {});
    block.classList.add('video-poster-playing');
    player.focus();
  });

  block.replaceChildren(stage);
}
