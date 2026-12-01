/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: agibank (agibank.com.br) cleanup. Shared by every Agibank template;
 * behaviour is keyed off payload.template (pageCleanup), never template specifics.
 *
 * Captured DOM (migration-work/cleaned.html): every page is
 *   body > main > [div.mb-20 (header) | section[data-slice-type=...] ... |
 *                  section[popup_notification] | a#whatsapp-float-button |
 *                  div.hide-captcha | footer]
 *   body > [noscript | script | iframe (doubleclick/hotjar/prismic) | div#byRemovePortal |
 *           div#batBeacon* | next-route-announcer | #privacytools-banner-consent ...]
 *
 * beforeTransform (removals only; catalog selectors were captured with chrome in place):
 *   1. payload.template.pageCleanup[<current page>] replayed in order. Each selector
 *      removes the element it matches; selectors matching none or more than one are
 *      skipped. Page matching mirrors pageInstances matching: host+path, query/hash and
 *      trailing slash ignored. All candidate URLs are tried (params.originalURL, url,
 *      document.location) because /agibank redirects to /sobre on the live site while
 *      the catalog key is the original URL.
 *   2. catalog-template.json cleanup.rules[] (copied below; it is empty for agibank at
 *      the time of writing) applied outside the content sections, only for pages NOT
 *      listed in cleanup.pages (listed pages already got their exact selectors in 1).
 *
 * afterTransform (parsers have run; blocks are tables):
 *   - header (main > div.mb-20, header/nav chrome), site footer (main > footer; migrated
 *     separately), "Vem pro Agibank!" dialog + overlay, popup_notification section,
 *     cookie banner, div.hide-captcha, #byRemovePortal, tracking iframes/pixels,
 *     WhatsApp floating button, script/style/noscript/link, every non-main body child.
 *   - slider prev/next arrows outside #carrousel-container > div.overflow-hidden and the
 *     "Ver mais produtos" toggle (a[href="#more-products"]); the "Mais soluções" product
 *     links inside section#more-products are content and are kept.
 *   - default-content CTA buttons wrapped in <strong>/<em> (see markButtons)
 *   - agibank.com.br links made site-relative (hash kept, utm_* and other tracking
 *     params dropped); other hosts, downloads, tel:/mailto: untouched.
 *   HTML comments are never removed (XWalk field hints).
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

const SITE_HOSTS = ['agibank.com.br', 'www.agibank.com.br'];

// Copied from migration-work/catalog-template.json cleanup.rules[] (empty for agibank).
// Shape: { selector: string, type: string }
const CATALOG_RULES = [];
// Pages listed in cleanup.pages (they get exact selectors via template.pageCleanup).
const CATALOG_LISTED_PAGES = [
  'https://agibank.com.br/beneficio-inss',
  'https://agibank.com.br/conta-corrente',
  'https://agibank.com.br/emprestimo-fgts',
  'https://agibank.com.br/seguros',
  'https://agibank.com.br/pix',
  'https://agibank.com.br/emprestimo-pessoal',
  'https://agibank.com.br/emprestimo',
];

const CONTENT_SECTION = 'main > section';

const TRACKING_PARAM = /^(utm_[a-z_]*|gclid|gclsrc|dclid|fbclid|msclkid|yclid|_ga|_gl|mc_cid|mc_eid|igshid|ttclid|li_fat_id)$/i;
const DOWNLOAD_EXT = /\.(pdf|zip|apk|docx?|xlsx?|pptx?|csv|txt|rtf|odt|jpe?g|png|gif|svg|webp|mp4|mp3)$/i;
const TRACKING_SRC = /(doubleclick\.net|googletagmanager|google-analytics|googleadservices|google\.com\/recaptcha|gstatic\.com\/recaptcha|recaptcha|facebook\.com\/tr|connect\.facebook|hotjar|bat\.bing|clarity\.ms|prismic\.io\/prismic-toolbar|tiktok|linkedin\.com\/px|analytics|pixel)/i;

/* ---------- URL helpers ---------- */

function normalizeUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const u = new URL(raw);
    const path = u.pathname.replace(/\/+$/, '') || '/';
    return { full: `${u.host.toLowerCase().replace(/^www\./, '')}${path}`, path };
  } catch (e) {
    return null;
  }
}

function pageCandidates(payload, document) {
  const raw = [
    payload && payload.params && payload.params.originalURL,
    payload && payload.url,
    document && document.location && document.location.href,
  ];
  return raw
    .filter((c) => typeof c === 'string' && !/^about:/.test(c))
    .map(normalizeUrl)
    .filter(Boolean);
}

/** host+path match against any candidate, then path-only (localhost / proxy URLs). */
function findPageKey(keys, candidates) {
  if (!keys || !keys.length || !candidates.length) return null;
  const norm = keys.map((k) => ({ k, n: normalizeUrl(k) })).filter((x) => x.n);
  for (const c of candidates) {
    const hit = norm.find((x) => x.n.full === c.full);
    if (hit) return hit.k;
  }
  for (const c of candidates) {
    if (c.path === '/') continue;
    const hit = norm.find((x) => x.n.path === c.path);
    if (hit) return hit.k;
  }
  // Root page: only by path when nothing else matched.
  for (const c of candidates) {
    const hit = norm.find((x) => x.n.path === c.path);
    if (hit) return hit.k;
  }
  return null;
}

/* ---------- DOM helpers ---------- */

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return [];
  }
}

function removeAll(root, selector, filter) {
  safeQueryAll(root, selector).forEach((el) => {
    if (!el.isConnected && el.parentNode == null) return;
    if (filter && !filter(el)) return;
    el.remove();
  });
}

/** True when el is inside an imported block (table) or is one. */
function inBlock(el) {
  return !!(el.closest && el.closest('table'));
}

function isEmptyElement(el) {
  if (!el) return false;
  if ((el.textContent || '').trim()) return false;
  return !el.querySelector('img, picture, video, iframe, table, a[href]');
}

function removeIfEmptyUpTo(el, stopSelector) {
  let cur = el;
  while (cur && cur.parentElement && isEmptyElement(cur)
    && !(cur.matches && cur.matches(stopSelector))) {
    const parent = cur.parentElement;
    cur.remove();
    cur = parent;
  }
}

/* ---------- beforeTransform ---------- */

function replayPageCleanup(element, payload, candidates) {
  const pageCleanup = payload && payload.template && payload.template.pageCleanup;
  if (!pageCleanup || typeof pageCleanup !== 'object') return;
  const key = findPageKey(Object.keys(pageCleanup), candidates);
  const selectors = key ? pageCleanup[key] : null;
  if (!Array.isArray(selectors)) return;
  selectors.forEach((entry) => {
    const sel = typeof entry === 'string' ? entry : entry && (entry.selector || entry.rule);
    if (!sel) return;
    const matches = safeQueryAll(element, sel);
    if (matches.length === 1) matches[0].remove();
  });
}

function applyCatalogRules(element, candidates) {
  if (!CATALOG_RULES.length) return;
  if (findPageKey(CATALOG_LISTED_PAGES, candidates)) return;
  CATALOG_RULES.forEach((r) => {
    const sel = r && (r.selector || r.rule);
    if (!sel) return;
    removeAll(element, sel, (el) => !el.closest(CONTENT_SECTION)
      && !el.querySelector(CONTENT_SECTION));
  });
}

/* ---------- afterTransform ---------- */

function removeChrome(element, document) {
  // Header / nav chrome (never inside a block or a content section).
  const outsideContent = (el) => !inBlock(el) && !el.closest(CONTENT_SECTION);
  removeAll(element, 'main > div.mb-20', (el) => !inBlock(el));
  removeAll(element, 'header, nav, [role="banner"], [role="navigation"]', outsideContent);

  // Site footer (migrated separately).
  removeAll(element, 'body > main > footer, main > footer, footer, [role="contentinfo"]', outsideContent);

  // "Vem pro Agibank!" pop-up dialog and overlay.
  removeAll(element, '[data-slot="dialog-overlay"], [data-slot="dialog-content"], [data-slot="dialog-portal"]', (el) => !inBlock(el));
  removeAll(element, '[role="dialog"], [role="alertdialog"], [aria-modal="true"]', (el) => !inBlock(el)
    && (/(Vem|Mudar) pro Agibank/i.test(el.textContent || '') || !el.closest(CONTENT_SECTION)));
  removeAll(element, 'section[data-slice-type="popup_notification"]', (el) => !inBlock(el));

  // Cookie banner, captcha, portals, floating buttons.
  removeAll(element, '#privacytools-banner-consent, #dp_content_preference, [id^="privacytools"]');
  // div.hide-captcha is an empty captcha holder on most pages, but on /scr it wraps the whole page
  // content (main > main > div.hide-captcha > section ...): remove it only when it holds no content.
  removeAll(element, 'div.hide-captcha', (el) => !el.querySelector('section, table, h1, h2, h3, h4, h5, h6, p, ul, ol, img, hr'));
  removeAll(element, '.grecaptcha-badge, #byRemovePortal, [id^="batBeacon"], next-route-announcer');
  removeAll(element, '#whatsapp-float-button');

  // Tracking iframes and pixels (keep embeds inside blocks).
  removeAll(element, 'iframe', (el) => {
    if (inBlock(el)) return false;
    const src = el.getAttribute('src') || '';
    const style = el.getAttribute('style') || '';
    const hidden = el.getAttribute('width') === '0' || el.getAttribute('height') === '0'
      || /display:\s*none|visibility:\s*hidden/i.test(style) || el.getAttribute('aria-hidden') === 'true';
    return !src || /^about:/i.test(src) || TRACKING_SRC.test(src) || hidden || !el.closest(CONTENT_SECTION);
  });
  removeAll(element, 'img', (el) => {
    const src = el.getAttribute('src') || '';
    const w = el.getAttribute('width');
    const h = el.getAttribute('height');
    const tiny = (w === '1' || w === '0') && (h === '1' || h === '0');
    return tiny || /(doubleclick\.net|facebook\.com\/tr|bat\.bing|google-analytics|googleadservices)/i.test(src);
  });

  // Non-authorable elements.
  removeAll(element, 'script, style, noscript, link, template, meta[http-equiv], object, embed');

  // Everything directly under body other than main (all chrome on agibank pages).
  const body = element.ownerDocument ? element.ownerDocument.body : document && document.body;
  if (body && body.querySelector(':scope > main')) {
    Array.from(body.children).forEach((child) => {
      if (child.tagName === 'MAIN' || child.querySelector('main')) return;
      child.remove();
    });
  }

  // Slider prev/next arrows outside the carousel track (the carousel block draws its own).
  safeQueryAll(element, '#carrousel-container button').forEach((btn) => {
    if (btn.closest('#carrousel-container > div.overflow-hidden')) return;
    const parent = btn.parentElement;
    btn.remove();
    removeIfEmptyUpTo(parent, '#carrousel-container');
  });
  removeAll(element, 'button[aria-label="Anterior"], button[aria-label="Próximo"]', (el) => !inBlock(el)
    && !el.closest('.overflow-hidden'));

  // "Ver mais produtos" show-more toggle (keep the product links it reveals).
  safeQueryAll(element, 'a[href="#more-products"], button[aria-controls="more-products"], #more-products > div:first-child > a, #more-products button')
    .forEach((el) => {
      const isToggle = el.getAttribute('href') === '#more-products'
        || el.getAttribute('aria-controls') === 'more-products'
        || /^ver (mais|menos) produtos$/i.test((el.textContent || '').trim());
      if (!isToggle) return;
      const parent = el.parentElement;
      el.remove();
      removeIfEmptyUpTo(parent, '#more-products');
    });
  safeQueryAll(element, 'a, button').forEach((el) => {
    if (inBlock(el)) return;
    if (/^ver (mais|menos) produtos$/i.test((el.textContent || '').trim())) {
      const href = el.getAttribute('href') || '';
      if (el.tagName === 'BUTTON' || href.startsWith('#')) el.remove();
    }
  });

  // Tracking / framework attributes.
  safeQueryAll(element, '[data-nscript], [data-precedence], [nonce]').forEach((el) => {
    el.removeAttribute('data-nscript');
    el.removeAttribute('data-precedence');
    el.removeAttribute('nonce');
  });
}

function relativizeLinks(element) {
  safeQueryAll(element, 'a[href]').forEach((a) => {
    const href = (a.getAttribute('href') || '').trim();
    if (!/^(https?:)?\/\//i.test(href)) return; // relative, #hash, tel:, mailto:, etc.
    let url;
    try {
      url = new URL(href, 'https://agibank.com.br/');
    } catch (e) {
      return;
    }
    if (!SITE_HOSTS.includes(url.hostname.toLowerCase())) return;
    if (DOWNLOAD_EXT.test(url.pathname)) return;
    Array.from(url.searchParams.keys()).forEach((k) => {
      if (TRACKING_PARAM.test(k)) url.searchParams.delete(k);
    });
    const search = url.searchParams.toString();
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
    a.setAttribute('href', `${path}${search ? `?${search}` : ''}${url.hash}`);
  });
}

/*
 * Source CTA buttons in default content (a[data-testid="link-cta"], trapezoid-shaped links) become
 * authored buttons: a link alone in its paragraph, wrapped in <strong> (primary, blue), <em>
 * (secondary, white/light) or both (accent, lime), which is what scripts.js decorateButtons reads.
 * Links inside blocks are left alone: the block code styles its own CTAs.
 */
function markButtons(element, document) {
  // #more-products: the homepage "Mais soluções" product links (lime bordered buttons in a grid).
  // a.button: the privacy page's document links (<a class="button"><button><span>label</span></button></a>).
  safeQueryAll(element, 'a[data-testid="link-cta"], a[class*="trapezoid"], #more-products a[href]:not([href^="#"]), a.button[href]').forEach((a) => {
    if (inBlock(a) || !a.textContent.trim() || a.closest('strong, em')) return;
    // a <button> nested in the link is not authorable: keep only its label
    safeQueryAll(a, 'button').forEach((b) => b.replaceWith(...Array.from(b.childNodes)));
    // decorative shape layers (div.shape-torto-borda) inside the link would split it in two on
    // conversion (block element inside an inline one): drop empty, image-less descendants
    safeQueryAll(a, 'div').forEach((d) => { if (isEmptyElement(d) && !d.querySelector('svg')) d.remove(); });
    const cls = a.getAttribute('class') || '';
    const style = (a.getAttribute('style') || '').toLowerCase();
    // plain class only: `hover:bg-success-100` (white secondary buttons) is not a lime button
    const lime = /(^|\s)bg-success-100(\s|$)/.test(cls) || style.includes('#77df40');
    const light = !lime && /(^|\s)bg-white(\s|$)/.test(cls);
    let wrap = document.createElement(light ? 'em' : 'strong');
    if (lime) {
      const em = document.createElement('em');
      wrap.append(em);
    }
    a.replaceWith(wrap);
    (wrap.querySelector('em') || wrap).append(a);
    const p = wrap.parentElement && wrap.parentElement.tagName === 'P' ? wrap.parentElement : null;
    if (!p) {
      const np = document.createElement('p');
      wrap.replaceWith(np);
      np.append(wrap);
      wrap = np;
    }
  });
}

/*
 * The "Conheça outras opções" product cards (cards_produtos slice) render only when scrolled into
 * view; the import reads the page before that, so they are loading skeletons (div.animate-pulse).
 * Their content is in the Next.js flight payload (self.__next_f), still present before transform:
 * rebuild each skeleton section's cards from it, in page order.
 */
function flightText(document) {
  // The inline <script> pushes hold the whole payload; window.__next_f can already be drained by
  // React, so it is only the fallback.
  const fromScripts = [...document.querySelectorAll('script')].map((s) => {
    const parts = [];
    const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
    let m = re.exec(s.textContent || '');
    while (m) {
      try { parts.push(JSON.parse(m[1])); } catch (e) { /* not a string chunk */ }
      m = re.exec(s.textContent || '');
    }
    return parts.join('');
  }).join('');
  if (fromScripts.includes('"slice_type"')) return fromScripts;
  const win = document.defaultView;
  const chunks = win && Array.isArray(win.__next_f) ? win.__next_f : [];
  return chunks.map((c) => (typeof c[1] === 'string' ? c[1] : '')).join('');
}

function sliceCards(text, sliceType) {
  const out = [];
  const marker = `"slice_type":"${sliceType}"`;
  let at = text.indexOf(marker);
  while (at >= 0) {
    const start = text.lastIndexOf('"cards":[', at);
    if (start >= 0) {
      let i = start + '"cards":'.length;
      let depth = 0;
      let inStr = false;
      for (; i < text.length; i += 1) {
        const ch = text[i];
        if (inStr) {
          if (ch === '\\') i += 1;
          else if (ch === '"') inStr = false;
        } else if (ch === '"') inStr = true;
        else if (ch === '[' || ch === '{') depth += 1;
        else if (ch === ']' || ch === '}') {
          depth -= 1;
          if (depth === 0) break;
        }
      }
      try { out.push(JSON.parse(text.slice(start + '"cards":'.length, i + 1))); } catch (e) { out.push(null); }
    } else out.push(null);
    at = text.indexOf(marker, at + marker.length);
  }
  return out;
}

function richText(value) {
  return Array.isArray(value) ? value.map((v) => v && v.text).filter(Boolean).join(' ') : '';
}

// Product card title -> icon file (icons/agi-<hash>.svg), from migration-work/tools/extract-agibank-icons.js.
const CARD_TITLE_ICON = {
  'Empréstimo Consignado': 'agi-82f50454',
  'Crédito do Trabalhador': 'agi-c949172c',
  'Empréstimo Pessoal': 'agi-51cc70d6',
  'Empréstimo FGTS': 'agi-b505826c',
  'Conta Corrente': 'agi-54f77564',
};

function hydrateLazyCards(element, document) {
  const sections = [...element.querySelectorAll('section[data-slice-type="cards_produtos"]')];
  if (!sections.some((s) => s.querySelector('.animate-pulse'))) return;
  const text = flightText(document);
  let all = sliceCards(text, 'cards_produtos');
  // Slice props can sit one JSON-string level deeper (escaped quotes): read that level too.
  if (!all.some(Array.isArray)) all = sliceCards(text.replace(/\\\\/g, '\u0000').replace(/\\"/g, '"').replace(/\u0000/g, '\\'), 'cards_produtos');
  sections.forEach((section, n) => {
    const skeletons = [...section.querySelectorAll('.animate-pulse')];
    const cards = all[n];
    if (!skeletons.length || !Array.isArray(cards) || !cards.length) return;
    const holder = skeletons[0].parentElement;
    skeletons.forEach((s) => s.remove());
    cards.forEach((card, i) => {
      const el = document.createElement('div');
      el.setAttribute('data-testid', `cards_produtos-card-${i}`);
      const h3 = document.createElement('h3');
      h3.textContent = richText(card.name);
      const icon = CARD_TITLE_ICON[h3.textContent.trim()];
      if (icon) el.setAttribute('data-agi-icon', icon);
      el.append(h3);
      const desc = richText(card.description);
      if (desc) {
        const p = document.createElement('p');
        p.textContent = desc;
        el.append(p);
      }
      if (card.link && card.link.url) {
        const a = document.createElement('a');
        a.href = card.link.url;
        a.textContent = card.link.text || 'Saiba mais';
        el.append(a);
      }
      holder.append(el);
    });
  });
}

/*
 * Homepage banner_carousel slides are linked by an empty overlay <a class="absolute ..."> in the
 * figcaption. The importer drops empty inline elements before the parsers run (only attributes
 * survive preprocess), so copy that href onto the figure as data-slide-href for the
 * carousel-hero parser (image-only slides keep their link).
 */
function markSlideLinks(element) {
  safeQueryAll(element, 'section[data-slice-type="banner_carousel"] figure').forEach((fig) => {
    const overlay = safeQueryAll(fig, 'figcaption a[href]')
      .find((a) => /(^|\s)absolute(\s|$)/.test(a.getAttribute('class') || '') && !(a.textContent || '').trim());
    if (overlay) fig.setAttribute('data-slide-href', overlay.getAttribute('href'));
  });
}

/*
 * Off-site page: agibank.com.br/onde-encontrar redirects to https://www.google.com/maps/search/agibank,
 * so the imported document is Google Maps (no <main>). Nothing outside the imported blocks is
 * Agibank content there (search box, category chips, live result list, map controls, "Google
 * apps"): keep only the block tables and section markers. Google's description and share image
 * (boilerplate text, a keyed static-map URL) are dropped so the metadata keeps only the title.
 * Agibank pages always have body > main, and fragment holders are not the body: both untouched.
 */
function keepOnlyBlocksOffSite(element, document) {
  const doc = element.ownerDocument || document;
  if (!doc || element !== doc.body || element.querySelector('main')) return;
  const kept = safeQueryAll(element, 'table, hr[data-excat-section-id], div[data-excat-section-end]')
    .filter((el) => !(el.parentElement && el.parentElement.closest('table')));
  if (!kept.some((el) => el.tagName === 'TABLE')) return;
  element.replaceChildren(...kept);
  if (doc.head) {
    removeAll(doc.head, 'meta[name="description" i], meta[property^="og:"], meta[name^="twitter:"], meta[itemprop]');
  }
}

/*
 * embed_script slices (privacy page: the privacytools data-subject request form) hold an
 * <embed src>, which is not authorable and is removed with the other non-content elements: keep
 * it as a link to the form, in its own paragraph.
 */
function embedsToLinks(element, document) {
  safeQueryAll(element, 'section[data-slice-type="embed_script"] embed[src]').forEach((embed) => {
    const src = (embed.getAttribute('src') || '').trim();
    if (!/^https?:\/\//i.test(src)) return;
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.setAttribute('href', src);
    a.textContent = src;
    p.append(a);
    embed.replaceWith(p);
  });
}

/*
 * Legal pages without the site header (/politicas-de-privacidade) show their h1 in a fixed title
 * bar, <main><header><h1>...</h1></header>. That header is page content, not site chrome: turn
 * a main > header holding only a heading (no nav, links, images or buttons) into
 * section[data-agi-title-bar] so removeChrome keeps it. Site headers (main > div.mb-20) untouched.
 */
function titleBarToSection(element, document) {
  safeQueryAll(element, 'main > header').forEach((header) => {
    if (!header.querySelector('h1') || header.querySelector('nav, a, img, svg, button, input')) return;
    const section = document.createElement('section');
    section.setAttribute('data-agi-title-bar', '');
    section.append(...Array.from(header.childNodes));
    header.replaceWith(section);
  });
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument;

  if (hookName === TransformHook.beforeTransform) {
    const candidates = pageCandidates(payload, document);
    replayPageCleanup(element, payload, candidates);
    applyCatalogRules(element, candidates);
    titleBarToSection(element, document);
    hydrateLazyCards(element, document);
    markSlideLinks(element);
    embedsToLinks(element, document);
  }

  if (hookName === TransformHook.afterTransform) {
    removeChrome(element, document);
    keepOnlyBlocksOffSite(element, document);
    markButtons(element, document);
    relativizeLinks(element);
  }
}
