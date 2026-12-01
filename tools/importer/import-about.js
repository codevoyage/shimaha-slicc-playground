/* eslint-disable */
/* global WebImporter */

// Import script for the Agibank "about" template (agibank.com.br).
// Only the Agibank transformers are imported: the other transformers in this project belong to
// other sites and would strip content these pages need.
import videoPosterParser from './parsers/video-poster.js';
import columnsMediaParser from './parsers/columns-media.js';
import ctaBannerParser from './parsers/cta-banner.js';
import cardsProductParser from './parsers/cards-product.js';
import heroBannerParser from './parsers/hero-banner.js';
import timelineParser from './parsers/timeline.js';
import agibankCleanupTransformer from './transformers/agibank-cleanup.js';
import agibankSectionsTransformer from './transformers/agibank-sections.js';

const PAGE_TEMPLATE = {
  "name": "about",
  "urls": [
    "https://agibank.com.br/agibank",
    "https://agibank.com.br/sobre/premiacoes",
    "https://agibank.com.br/imprensa"
  ],
  "description": "Company pages (about, awards, press): a photo or video banner followed by one-off content such as boxed text-and-image panels, stats and a timeline",
  "blocks": [
    {
      "name": "video-poster",
      "instances": [
        "main > section > section[data-slice-type=\"banner_hero_video\"] > div > div:has(> video)"
      ],
      "pageInstances": {
        "https://agibank.com.br/agibank": [
          "body > main > section > section.mb-6.mt-24.w-full.items-center.justify-center.overflow-hidden.p-5.md\\:mb-14.md\\:mt-32 > div > div.relative.mt-10.cursor-pointer.overflow-hidden.md\\:mt-\\[50px\\]"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "main > section > section[data-slice-type=\"text_image_split\"]",
        "main > section > section[data-slice-type=\"text_video_split\"]",
        "main > section > section[data-slice-type=\"highlighted_content_dual_visual\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/agibank": [
          "body > main > section > section.mx-0.h-\\[742px\\].w-full.flex-col.items-center.bg-primary-100.px-0.align-middle.desktop\\:flex.desktop\\:h-\\[719px\\].desktop\\:py-0",
          "body > main > section > section.max-w-desktop.mx-auto.h-\\[680px\\].content-center.items-center.justify-center.pl-6.desktop\\:flex.desktop\\:h-\\[850px\\].desktop\\:pl-0",
          "body > main > section > section.mx-auto.my-10.px-4.desktop\\:w-auto"
        ]
      }
    },
    {
      "name": "cta-banner",
      "instances": [
        "main > section > section[data-slice-type=\"highlighted_metrics\"] > div > div:has(> img)"
      ],
      "pageInstances": {
        "https://agibank.com.br/agibank": [
          "body > main > section > section.mt-14.flex.flex-col.items-center.justify-center > div > div.relative.mx-5.mb-5.overflow-hidden.rounded-2xl"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "main > section > section[data-slice-type=\"highlighted_metrics\"] > div > div:has([data-testid*=\"metric-card\"])"
      ],
      "pageInstances": {
        "https://agibank.com.br/agibank": [
          "body > main > section > section.mt-14.flex.flex-col.items-center.justify-center > div > div.mx-5.flex.h-auto.flex-wrap.gap-x-6.text-white.md\\:flex-nowrap"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "main > main > section > div.relative:has(h1)",
        "main > main > main > section.contrast-gradient"
      ],
      "pageInstances": {
        "https://agibank.com.br/sobre/premiacoes": [
          "body > main > main > section > div.relative.flex.h-\\[300px\\].items-center.overflow-hidden.\\[clip-path\\:polygon\\(0_0\\,100\\%_0\\,100\\%_100\\%\\,0_85\\%\\)\\].md\\:h-\\[400px\\].lg\\:h-\\[500px\\]"
        ],
        "https://agibank.com.br/imprensa": [
          "body > main > main > main > section.contrast-gradient"
        ]
      }
    },
    {
      "name": "timeline",
      "instances": [
        "main > main > section > div.container > div:has([data-testid=\"container-award-desktop\"])"
      ],
      "pageInstances": {
        "https://agibank.com.br/sobre/premiacoes": [
          "body > main > main > section > div.container.mx-auto.max-w-7xl.px-4.pt-10.md\\:px-6.lg\\:px-8 > div.space-y-0"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "video-hero",
      "name": "Video manifesto hero",
      "selector": [
        "main > section > section[data-slice-type=\"banner_hero_video\"]"
      ],
      "style": null,
      "blocks": [
        "video-poster"
      ],
      "defaultContent": [
        "main > section > section[data-slice-type=\"banner_hero_video\"] > div > div:has(h1)"
      ]
    },
    {
      "id": "text-image",
      "name": "Blue text and image band",
      "selector": [
        "main > section > section[data-slice-type=\"text_image_split\"]"
      ],
      "style": "brand-blue",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "metrics",
      "name": "Customers banner and metrics",
      "selector": [
        "main > section > section[data-slice-type=\"highlighted_metrics\"]"
      ],
      "style": null,
      "blocks": [
        "cta-banner",
        "cards-product"
      ],
      "defaultContent": []
    },
    {
      "id": "text-video",
      "name": "Text and video",
      "selector": [
        "main > section > section[data-slice-type=\"text_video_split\"]"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "why-agibank",
      "name": "Why Agibank panel",
      "selector": [
        "main > section > section[data-slice-type=\"highlighted_content_dual_visual\"]"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "download-app",
      "name": "Download the app",
      "selector": [
        "main > section > section[data-slice-type=\"download_app\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "main > section > section[data-slice-type=\"download_app\"] article > div"
      ]
    },
    {
      "id": "photo-hero",
      "name": "Photo hero",
      "selector": [
        "main > main > section > div.relative:has(h1)",
        "main > main > main > section.contrast-gradient"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "awards-timeline",
      "name": "Awards timeline",
      "selector": [
        "main > main > section > div.container"
      ],
      "style": null,
      "blocks": [
        "timeline"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://agibank.com.br/agibank": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/sobre/premiacoes": [
      "#privacytools-banner-consent"
    ]
  }
};

const parsers = {
  'video-poster': videoPosterParser,
  'columns-media': columnsMediaParser,
  'cta-banner': ctaBannerParser,
  'cards-product': cardsProductParser,
  'hero-banner': heroBannerParser,
  'timeline': timelineParser,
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
