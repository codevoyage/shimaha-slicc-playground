/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-product (Agibank). Base: cards.
 * Roots (product-landing):
 *   section[vantagens] > div > div.mx-4.flex...        cards: div[class*="--card-bg-color"]
 *   section[cards_produtos] > div > div...text-white   cards: [data-testid^="cards_produtos-card-"]
 *   section[feature_cards_carousel]:has(...flex-wrap)  cards: article
 * Other templates: help tiles (a[href] tiles with a heading) and metric tiles
 * ([data-testid*="metric-card"]).
 *
 * Content model (blocks/cards-product/README.md): one row per card:
 * icon/image cell (optional) | title + text + CTA link.
 * Icons on the source are inline <svg> with no asset URL. They are saved as icons/agi-<hash>.svg
 * (migration-work/tools/extract-agibank-icons.js, same hash) and referenced as :agi-<hash>: (the authoring icon syntax).
 * Cards the cleanup transformer rebuilt from page data carry [data-agi-icon] instead.
 *
 * Variant (structure/colour, never URLs):
 *   stats - green figure tiles ([data-testid*="metric-card"] / .bg-success-100 tiles)
 *   light - white help tiles where the whole tile is a link (<a> card with a heading);
 *           the tile link is rebuilt on the title so it survives empty-inline cleanup
 *   (none) - product cards
 */
const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,ul,ol,a';

function absUrl(src) {
  if (!src) return '';
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `https://agibank.com.br${src}`;
  return src;
}

function makeImg(imgEl, document) {
  const img = document.createElement('img');
  img.src = absUrl(imgEl.getAttribute('src'));
  img.alt = imgEl.getAttribute('alt') || '';
  return img;
}

function cta(a, document) {
  const link = document.createElement('a');
  link.href = a.getAttribute('href') || '#';
  link.textContent = a.textContent.replace(/\s+/g, ' ').trim();
  const p = document.createElement('p');
  p.append(link);
  return p;
}

function collectText(root, document) {
  const out = [];
  root.querySelectorAll(TEXT_SEL).forEach((el) => {
    const anc = el.parentElement && el.parentElement.closest(TEXT_SEL);
    if (anc && anc !== root && root.contains(anc)) return;
    if (!el.textContent.trim()) return;
    out.push(el.tagName === 'A' ? cta(el, document) : el);
  });
  return out;
}

// FNV-1a over the icon paths' d attributes and viewBox: must match extract-agibank-icons.js.
function iconName(card) {
  const marked = card.hasAttribute('data-agi-icon') ? card : card.querySelector('[data-agi-icon]');
  if (marked) return marked.getAttribute('data-agi-icon');
  const svg = [...card.querySelectorAll('svg')]
    .find((el) => (el.getAttribute('class') || '').split(/\s+/).includes('h-16'));
  if (!svg) return null;
  const ds = [...svg.querySelectorAll('path')].map((el) => el.getAttribute('d') || '').filter(Boolean);
  if (!ds.length) return null;
  const input = `${ds.join('|')}|${svg.getAttribute('viewBox') || ''}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `agi-${h.toString(16).padStart(8, '0')}`;
}

function findCards(element) {
  const pick = (sel) => [...element.querySelectorAll(sel)];
  const metric = pick('[data-testid*="metric-card"]');
  if (metric.length) return { variant: 'stats', cards: metric };
  const linkTiles = pick('a[href]').filter((a) => a.querySelector('h1,h2,h3,h4,h5,h6'));
  if (linkTiles.length) return { variant: 'light', cards: linkTiles };
  const sets = ['[data-testid^="cards_produtos-card-"]', '[class*="--card-bg-color"]', 'article'];
  for (let i = 0; i < sets.length; i += 1) {
    const found = pick(sets[i]);
    if (found.length) return { variant: null, cards: found };
  }
  return { variant: null, cards: [] };
}

export default function parse(element, { document }) {
  const { variant, cards: all } = findCards(element);
  // keep outermost matches only; drop looped/cloned slides (same text twice)
  const seen = new Set();
  const cards = all.filter((c) => !all.some((o) => o !== c && o.contains(c))).filter((c) => {
    const key = c.textContent.replace(/\s+/g, ' ').trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const items = cards.map((card) => {
    const text = collectText(card, document);
    if (variant === 'light') {
      const heading = text.find((el) => /^H[1-6]$/.test(el.tagName));
      if (heading && !heading.querySelector('a')) {
        const link = document.createElement('a');
        link.href = card.getAttribute('href');
        link.textContent = heading.textContent.replace(/\s+/g, ' ').trim();
        heading.replaceChildren(link);
      }
    }
    const imgEl = card.querySelector('img');
    let media = imgEl ? makeImg(imgEl, document) : null;
    const icon = media ? null : iconName(card);
    if (icon) {
      media = document.createElement('p');
      media.textContent = `:${icon}:`;
    }
    return { img: media, text };
  });

  // cards_produtos renders div.animate-pulse loading skeletons until hydrated: those
  // carry no content, so no rows can be made from them (import needs the hydrated DOM)
  const withMedia = items.some((i) => i.img);
  const cells = items.map((i) => (withMedia ? [i.img || '', i.text] : [i.text]));

  const name = variant ? `cards-product (${variant})` : 'cards-product';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
