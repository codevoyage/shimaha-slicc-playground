/* eslint-disable */
/* global WebImporter */

// Import script for the Agibank "homepage" template (agibank.com.br).
// Only the Agibank transformers are imported: the other transformers in this project belong to
// other sites and would strip content these pages need.
import carouselHeroParser from './parsers/carousel-hero.js';
import ctaBannerParser from './parsers/cta-banner.js';
import cardsProductParser from './parsers/cards-product.js';
import columnsPromoParser from './parsers/columns-promo.js';
import columnsMediaParser from './parsers/columns-media.js';
import agibankCleanupTransformer from './transformers/agibank-cleanup.js';
import agibankSectionsTransformer from './transformers/agibank-sections.js';

const PAGE_TEMPLATE = {
  "name": "homepage",
  "urls": [
    "https://agibank.com.br/"
  ],
  "description": "Homepage: promo slider, product cards, digital/physical promo, CTA banners and a careers panel",
  "blocks": [
    {
      "name": "carousel-hero",
      "instances": [
        "main > section > section[data-slice-type=\"banner_carousel\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/": [
          "body > main > section > section:nth-child(1)"
        ]
      }
    },
    {
      "name": "cta-banner",
      "instances": [
        "main > section > section:not([data-slice-type]):has(div.bg-success-100):has(h2)",
        "main > section > section:not([data-slice-type]):has(div.bg-primary-100 h2):has(img)"
      ],
      "pageInstances": {
        "https://agibank.com.br/": [
          "body > main > section > section:nth-child(2)",
          "body > main > section > section:nth-child(7)"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "main > section > section[data-slice-type=\"cards_produtos\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/": [
          "body > main > section > section.mt-6.flex.flex-col.items-center.justify-center.md\\:mb-4"
        ]
      }
    },
    {
      "name": "columns-promo",
      "instances": [
        "main > section > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2):not(:has(video))"
      ],
      "pageInstances": {
        "https://agibank.com.br/": [
          "body > main > section > section:nth-child(5)"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "main > section > section:not([data-slice-type]):has(> div > article video)",
        "main > section > section:not([data-slice-type]):has(div.bg-primary-300 h2)"
      ],
      "pageInstances": {
        "https://agibank.com.br/": [
          "body > main > section > section:nth-child(6)",
          "body > main > section > section.-mb-\\[clamp\\(0px\\,5vw\\,80px\\)\\].mt-6.flex.flex-col.items-center.justify-center.desktop\\:-mb-24"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "hero-carousel",
      "name": "Promo slider",
      "selector": [
        "main > section > section[data-slice-type=\"banner_carousel\"]"
      ],
      "style": null,
      "blocks": [
        "carousel-hero"
      ],
      "defaultContent": []
    },
    {
      "id": "intro-banner",
      "name": "Green intro banner",
      "selector": [
        "main > section > section:not([data-slice-type]):has(div.bg-success-100):has(h2)"
      ],
      "style": null,
      "blocks": [
        "cta-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "products",
      "name": "Product cards",
      "selector": [
        "main > section > section[data-slice-type=\"cards_produtos\"]"
      ],
      "style": null,
      "blocks": [
        "cards-product"
      ],
      "defaultContent": []
    },
    {
      "id": "more-products",
      "name": "More products links",
      "selector": [
        "main > section > section#more-products"
      ],
      "style": "centered",
      "blocks": [],
      "defaultContent": [
        "main > section > section#more-products > div.overflow-hidden > p",
        "main > section > section#more-products > div.overflow-hidden > div > a"
      ]
    },
    {
      "id": "digital-promo",
      "name": "Digital always promo",
      "selector": [
        "main > section > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2):not(:has(video))"
      ],
      "style": null,
      "blocks": [
        "columns-promo"
      ],
      "defaultContent": []
    },
    {
      "id": "physical-promo",
      "name": "Physical stores promo",
      "selector": [
        "main > section > section:not([data-slice-type]):has(> div > article video)"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "about-banner",
      "name": "About Agibank banner",
      "selector": [
        "main > section > section:not([data-slice-type]):has(div.bg-primary-100 h2):has(img)"
      ],
      "style": null,
      "blocks": [
        "cta-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "careers",
      "name": "Careers panel",
      "selector": [
        "main > section > section:not([data-slice-type]):has(div.bg-primary-300 h2)"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://agibank.com.br/": [
      "#privacytools-banner-consent"
    ]
  }
};

const parsers = {
  'carousel-hero': carouselHeroParser,
  'cta-banner': ctaBannerParser,
  'cards-product': cardsProductParser,
  'columns-promo': columnsPromoParser,
  'columns-media': columnsMediaParser,
};

PAGE_TEMPLATE.blocks.forEach((b) => {
  if (!parsers[b.name]) throw new Error(`Missing parser for block "${b.name}"`);
});

// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [agibankSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
const transformers = [agibankCleanupTransformer, ...lateTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
