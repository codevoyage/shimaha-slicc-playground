/*
 * Embed Video block (variant of embed)
 * Embeds a YouTube or Vimeo video in a responsive 16:9 frame.
 *
 * Authored structure (one row, one cell):
 *   - optional <picture> placeholder (click-to-play)
 *   - a link to the video (youtube.com/watch?v=, youtube.com/embed/, youtu.be/, vimeo.com/)
 *     The link text, when it isn't the URL itself, is used as the iframe title.
 */

const getYoutubeId = (url) => {
  if (url.hostname.includes('youtu.be')) return url.pathname.split('/')[1] || '';
  const v = url.searchParams.get('v');
  if (v) return v;
  const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
  return match ? match[1] : '';
};

const getEmbedSrc = (url, autoplay) => {
  if (url.hostname.includes('youtube') || url.hostname.includes('youtu.be')) {
    const vid = encodeURIComponent(getYoutubeId(url));
    if (!vid) return null;
    return { provider: 'youtube', src: `https://www.youtube.com/embed/${vid}?rel=0${autoplay ? '&mute=1&autoplay=1' : ''}` };
  }
  if (url.hostname.includes('vimeo')) {
    const vid = url.pathname.split('/').filter(Boolean).pop();
    if (!vid) return null;
    return { provider: 'vimeo', src: `https://player.vimeo.com/video/${encodeURIComponent(vid)}${autoplay ? '?muted=1&autoplay=1' : ''}` };
  }
  return { provider: 'other', src: url.href };
};

const loadEmbed = (block, url, title, autoplay = false) => {
  if (block.classList.contains('embed-video-is-loaded')) return;
  const embed = getEmbedSrc(url, autoplay);
  if (!embed) return;

  const frame = document.createElement('div');
  frame.className = 'embed-video-frame';
  const iframe = document.createElement('iframe');
  iframe.src = embed.src;
  iframe.title = title || `Content from ${url.hostname}`;
  iframe.loading = 'lazy';
  iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope';
  iframe.allowFullscreen = true;
  frame.append(iframe);

  block.replaceChildren(frame);
  block.classList.add(`embed-video-${embed.provider}`, 'embed-video-is-loaded');
};

export default function decorate(block) {
  const anchor = block.querySelector('a');
  if (!anchor) return;

  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch (e) {
    return;
  }
  const text = anchor.textContent.trim();
  const title = text && !/^(https?:)?\/\//i.test(text) ? text : '';
  const placeholder = block.querySelector('picture');
  block.textContent = '';

  if (placeholder) {
    const wrapper = document.createElement('div');
    wrapper.className = 'embed-video-placeholder';
    const play = document.createElement('div');
    play.className = 'embed-video-placeholder-play';
    const button = document.createElement('button');
    button.type = 'button';
    button.title = title ? `Play: ${title}` : 'Play video';
    button.setAttribute('aria-label', button.title);
    play.append(button);
    wrapper.append(placeholder, play);
    wrapper.addEventListener('click', () => loadEmbed(block, url, title, true));
    block.append(wrapper);
  } else {
    // Reserve the 16:9 frame up front: an emptied block has no height, and a
    // zero-height target never reports as intersecting, so the embed would never load.
    const frame = document.createElement('div');
    frame.className = 'embed-video-frame';
    block.append(frame);
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        loadEmbed(block, url, title);
      }
    }, { rootMargin: '200px' });
    observer.observe(block);
  }
}
