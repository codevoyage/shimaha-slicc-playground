/**
 * Hero (video) variant.
 * Full-bleed background media (autoplaying video or poster image) with
 * overlaid heading / subtitle content.
 *
 * Expected authored structure (single cell):
 *   - an optional <picture> (poster / fallback image)
 *   - an optional link whose href ends in a video extension (.mp4/.webm) or
 *     points at a streaming source -> used as the background video
 *   - heading(s) and paragraph(s) -> overlaid text
 *
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const poster = block.querySelector('picture');
  // A bare link to a video file is treated as the background video source.
  const videoLink = [...block.querySelectorAll('a')].find((a) => /\.(mp4|webm|m3u8)(\?|$)/i.test(a.href));

  if (videoLink) {
    const video = document.createElement('video');
    video.className = 'hero-video-media';
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    if (poster) {
      const posterImg = poster.querySelector('img');
      if (posterImg) video.poster = posterImg.src;
    }
    const source = document.createElement('source');
    source.src = videoLink.href;
    source.type = videoLink.href.endsWith('.webm') ? 'video/webm' : 'video/mp4';
    video.append(source);
    // Remove the authored link (it only carried the URL) and the poster picture
    // wrapper, replacing them with the background video.
    videoLink.closest('p')?.remove();
    if (poster) {
      const posterWrapper = poster.closest('p');
      if (posterWrapper) posterWrapper.remove();
      else poster.remove();
    }
    block.prepend(video);
  }

  // No background media authored at all -> fall back to plain text styling.
  if (!block.querySelector(':scope > div:first-child picture') && !videoLink) {
    block.classList.add('no-image');
  }
}
