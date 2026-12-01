/**
 * Embed map: an embedded map (e.g. the Google Maps store locator).
 * Content: one row, one cell with a link to the map (or the URL as text).
 * Accepted: a Google Maps embed URL (/maps/embed?...), a Google Maps search or
 * place URL (converted to an embeddable `output=embed` URL), or any other
 * https URL that allows framing. Optional second cell: accessible title.
 * The iframe is created when the block nears the viewport.
 * @param {Element} block The block element
 */

function toEmbedUrl(raw) {
  let url;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

  const isGoogle = /(^|\.)google\.[a-z.]+$/.test(url.hostname) || url.hostname === 'maps.app.goo.gl';
  if (!isGoogle || !url.pathname.startsWith('/maps')) return url.href;
  if (url.pathname.startsWith('/maps/embed') || url.searchParams.get('output') === 'embed') return url.href;

  // /maps/search/<query>/@lat,lng,zoom  or  /maps/place/<name>/...  or  ?q=
  let query = url.searchParams.get('q') || url.searchParams.get('query');
  const match = url.pathname.match(/^\/maps\/(?:search|place)\/([^/]+)/);
  if (!query && match) query = decodeURIComponent(match[1].replace(/\+/g, ' '));
  const at = url.pathname.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*),(\d+\.?\d*)z/);

  const embed = new URL('https://maps.google.com/maps');
  if (query) embed.searchParams.set('q', query);
  else if (at) embed.searchParams.set('q', `${at[1]},${at[2]}`);
  if (at) embed.searchParams.set('z', Math.round(Number(at[3])));
  embed.searchParams.set('output', 'embed');
  return embed.href;
}

export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const link = block.querySelector('a[href]');
  const raw = link ? link.getAttribute('href') : (cells[0]?.textContent.trim() || '');
  const titleCell = cells.find((c) => !c.querySelector('a') && c.textContent.trim()
    && c.textContent.trim() !== raw);
  const title = titleCell?.textContent.trim() || link?.textContent.trim() || 'Map';
  const src = toEmbedUrl(raw);

  const frameWrap = document.createElement('div');
  frameWrap.className = 'embed-map-frame';
  block.replaceChildren(frameWrap);
  if (!src) return;

  const load = () => {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title === raw ? 'Map' : title;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    frameWrap.append(iframe);
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: '200px' });
  observer.observe(block);
}
