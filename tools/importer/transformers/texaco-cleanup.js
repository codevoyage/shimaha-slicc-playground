/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: texaco (se.texacolubricants.com) cleanup.
 *
 * Page shape (migration-work/cleaned.html):
 *   body.texaco-site
 *     (tracking noscript/iframe/img/script)
 *     div.page
 *       div.utility-nav            red top utility bar (x2: desktop + mobile)
 *       div.header-component > header.navbar-header   site header + nav
 *       main#main-content          authorable content (blocks + default content)
 *       div.footer                 site footer
 *       div[tabindex="0"]          empty focus-trap divs
 *       div#contactUs, div.contact-us-button          floating contact button
 *     div.social-sharing__container                    social sharing rail
 *     div.backtotop
 *     div.social-sharing__contactUs--desktop           floating contact button
 *
 * beforeTransform does ONLY the catalog-captured removals (those selectors were
 * recorded with the chrome in place, so removing chrome first could change what
 * they match):
 *   1. payload.template.pageCleanup[<current page URL>] replayed in order; a
 *      selector is applied only when it matches exactly one element.
 *   2. catalog cleanup.rules[] (migration-work/catalog-template.json), outside
 *      #main-content, for rules that apply to this page.
 *
 * afterTransform removes the site chrome. Nothing inside #main-content is removed
 * except script/style/noscript and tracking-only iframes. HTML comments are never
 * touched (XWalk field hints).
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

const MAIN_SELECTOR = '#main-content';

/*
 * Catalog cleanup rules, copied from migration-work/catalog-template.json
 * cleanup.rules[]. `pages` is the number of catalog pages the rule was observed on.
 * cleanup.pages lists 187 pages (every product-detail URL); a rule observed on all
 * listed pages is template-wide and therefore also applies to pages that are not
 * listed (new pages, or a page whose capture missed a late popup).
 * PAGE_RULES holds per-page rule references for rules that are NOT template-wide;
 * there are none for this template, so it is empty.
 */
const CATALOG_LISTED_PAGE_COUNT = 187;
const CATALOG_RULES = [
  { rule: 'body [class*="modal"]:not(nav *)', type: 'popup', pages: 187 },
];
const PAGE_RULES = {};

function normalizeUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const u = new URL(raw);
    const path = u.pathname.replace(/\/+$/, '') || '/';
    return { full: `${u.host.toLowerCase()}${path}`, path };
  } catch (e) {
    return null;
  }
}

function getPageUrl(payload, document) {
  const candidates = [
    payload && payload.params && payload.params.originalURL,
    payload && payload.url,
    document && document.location && document.location.href,
  ];
  for (const c of candidates) {
    const n = normalizeUrl(c);
    if (n && n.path !== '/' && !/^about:/.test(c)) return n;
  }
  for (const c of candidates) {
    const n = normalizeUrl(c);
    if (n) return n;
  }
  return null;
}

/**
 * Find the entry for the current page in a URL-keyed map. Matches on host+path
 * first, then path only (local proxy / localhost URLs), then path case-insensitively.
 */
function findPageEntry(map, page) {
  if (!map || !page) return null;
  const keys = Object.keys(map);
  const norm = keys.map((k) => ({ k, n: normalizeUrl(k) })).filter((x) => x.n);
  let hit = norm.find((x) => x.n.full === page.full);
  if (!hit) hit = norm.find((x) => x.n.path === page.path);
  if (!hit) hit = norm.find((x) => x.n.path.toLowerCase() === page.path.toLowerCase());
  return hit ? map[hit.k] : null;
}

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return null;
  }
}

/** Query a catalog rule, falling back when the DOM engine rejects `:not(nav *)`. */
function queryRule(root, selector) {
  const direct = safeQueryAll(root, selector);
  if (direct) return direct;
  const notNav = /:not\(\s*nav\s+\*\s*\)/g;
  if (notNav.test(selector)) {
    const base = safeQueryAll(root, selector.replace(notNav, ''));
    if (base) return base.filter((el) => !(el.parentElement && el.parentElement.closest('nav')));
  }
  return [];
}

function isOutsideMain(el, main) {
  if (!main) return true;
  return !main.contains(el) && !el.contains(main);
}

function removeOutsideMain(root, selectors) {
  const main = root.querySelector(MAIN_SELECTOR);
  selectors.forEach((sel) => {
    (safeQueryAll(root, sel) || []).forEach((el) => {
      if (el.isConnected !== false && isOutsideMain(el, main)) el.remove();
    });
  });
}

function rulesForPage(cleanupPages, page) {
  const listed = findPageEntry(cleanupPages, page);
  return CATALOG_RULES.filter((r) => {
    const templateWide = r.pages >= CATALOG_LISTED_PAGE_COUNT;
    if (templateWide) return true;
    // Page-specific rule: applies only where the catalog observed it.
    return Array.isArray(listed) && listed.some((entry) => entry.rule === r.rule);
  });
}

export default function transform(hookName, element, payload) {
  const document = element.ownerDocument || (payload && payload.document);

  if (hookName === TransformHook.beforeTransform) {
    const page = getPageUrl(payload, document);

    // 1. Replay the template's per-page cleanup selectors in order.
    const pageCleanup = payload && payload.template && payload.template.pageCleanup;
    const selectors = findPageEntry(pageCleanup, page);
    if (Array.isArray(selectors)) {
      selectors.forEach((sel) => {
        const matches = safeQueryAll(element, sel);
        if (matches && matches.length === 1) matches[0].remove();
      });
    }

    // 2. Catalog rules: remove whatever still matches outside main.
    const main = element.querySelector(MAIN_SELECTOR);
    rulesForPage(PAGE_RULES, page).forEach((r) => {
      queryRule(element, r.rule).forEach((el) => {
        if (isOutsideMain(el, main)) el.remove();
      });
    });
  }

  if (hookName === TransformHook.afterTransform) {
    // The product summary is bare text with inline marks (DEXRON<sup>®</sup>-III); without a <p>
    // the importer splits each inline node into its own paragraph.
    element.querySelectorAll('.pdp-header__block__product-summary').forEach((summary) => {
      if (summary.querySelector('p, div, ul, ol, table, h1, h2, h3, h4, h5, h6')) return;
      const p = element.ownerDocument.createElement('p');
      p.append(...summary.childNodes);
      summary.append(p);
    });

    // Tracking pixels (Bing UET beacons and similar) are never content, wherever they ended up.
    element.querySelectorAll('[id^="batBeacon"], img[src*="bat.bing.com"], img[src*="facebook.com/tr"], img[src*="doubleclick.net"]').forEach((el) => {
      const holder = el.closest('p');
      el.remove();
      if (holder && !holder.textContent.trim() && !holder.querySelector('img, picture, a')) holder.remove();
    });

    // Links to migrated (sv_se) pages become site-relative, matching the import paths and the
    // header: /sv_se/home/products/equipment_type/x.html -> /sv-se/home/products/equipment-type/x.
    element.querySelectorAll('a[href]').forEach((a) => {
      let url;
      try { url = new URL(a.getAttribute('href'), 'https://se.texacolubricants.com/'); } catch (e) { return; }
      if (url.hostname !== 'se.texacolubricants.com' || !url.pathname.startsWith('/sv_se/')) return;
      const path = url.pathname.replace(/\.html?$/, '').replace(/\/$/, '').toLowerCase().replace(/_/g, '-');
      a.setAttribute('href', `${path}${url.hash}`);
    });

    // The where-to-buy tiles' title ("Var köper man dem?") is a heading on the source.
    element.querySelectorAll('.contact-tiles-component__title').forEach((title) => {
      const text = title.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      const h2 = element.ownerDocument.createElement('h2');
      h2.textContent = text;
      title.replaceWith(h2);
    });

    // Site chrome (never inside #main-content: the in-page .sticky-nav <nav> is a block).
    removeOutsideMain(element, [
      '.utility-nav',
      '.header-component',
      'header.navbar-header',
      'header',
      '.footer',
      'footer',
      '.social-sharing__container',
      '.social-sharing__item',
      '#contactUs',
      '.social-sharing__contactUs',
      '.contact-us-button',
      '.backtotop',
      'div[tabindex="0"]:empty',
      // modals / cookie and consent banners
      '#country-modal',
      '#search-modal',
      '.modal',
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '.optanon-alert-box-wrapper',
      '#truste-consent-track',
      '.cookie-banner',
      '.cookie-consent',
      '[id*="cookie-banner"]',
      '[class*="cookie-notice"]',
      // tracking pixels sitting at body level
      'img[width="1"][height="1"]',
      'iframe',
    ]);

    // Tracking-only iframes anywhere (GTM, DoubleClick, etc.); keep content embeds.
    element.querySelectorAll('iframe').forEach((iframe) => {
      const src = iframe.getAttribute('src') || '';
      if (/googletagmanager|doubleclick|adnxs|facebook\.com\/tr|bat\.bing|demdex|everesttech|analytics/i.test(src)
        || (iframe.getAttribute('width') === '1' && iframe.getAttribute('height') === '1')
        || src === '') {
        iframe.remove();
      }
    });

    WebImporter.DOMUtils.remove(element, ['script', 'style', 'noscript', 'link']);
  }
}
