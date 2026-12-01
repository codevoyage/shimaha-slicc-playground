/* eslint-disable */
/* global WebImporter */

// Import script for the Agibank "info-faq" template (agibank.com.br).
// Only the Agibank transformers are imported: the other transformers in this project belong to
// other sites and would strip content these pages need.
import columnsMediaParser from './parsers/columns-media.js';
import calloutParser from './parsers/callout.js';
import faqAccordionParser from './parsers/faq-accordion.js';
import agibankCleanupTransformer from './transformers/agibank-cleanup.js';
import agibankSectionsTransformer from './transformers/agibank-sections.js';

const PAGE_TEMPLATE = {
  "name": "info-faq",
  "urls": [
    "https://agibank.com.br/scr"
  ],
  "description": "Information page with a headed text-and-image card, two text columns and a full-width FAQ accordion",
  "blocks": [
    {
      "name": "columns-media",
      "instances": [
        "main > main > div.hide-captcha > section:has(> h1) > div.grid:has(img)"
      ],
      "pageInstances": {
        "https://agibank.com.br/scr": [
          "body > main > main > div > section.relative.mx-auto.-mt-\\[380px\\].max-w-\\[1100px\\].rounded-md.px-4.py-8.pt-20.md\\:px-0.md\\:px-8 > div"
        ]
      }
    },
    {
      "name": "callout",
      "instances": [
        "main > main > div.hide-captcha > section.centered-section > div:has(> div.border > h3)"
      ],
      "pageInstances": {
        "https://agibank.com.br/scr": [
          "body > main > main > div > section.centered-section.flex.flex-col.\\!pt-6.md\\:flex-row.md\\:flex-wrap.md\\:px-8 > div.order-3.md\\:order-2.md\\:w-2\\/5"
        ]
      }
    },
    {
      "name": "faq-accordion",
      "instances": [
        "main > main > div.hide-captcha > section.centered-section > div:has(> div.group > button)"
      ],
      "pageInstances": {
        "https://agibank.com.br/scr": [
          "body > main > main > div > section.centered-section.flex.flex-col.\\!pt-6.md\\:flex-row.md\\:flex-wrap.md\\:px-8 > div.md\\:full.order-2.mb-6.md\\:order-3.md\\:mb-0"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "intro",
      "name": "Title and SCR explainer card",
      "selector": [
        "main > main > div.hide-captcha > section:has(> h1)"
      ],
      "style": "brand-blue",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": [
        "main > main > div.hide-captcha > section:has(> h1) > h1"
      ]
    },
    {
      "id": "details",
      "name": "Learn more, privacy note and FAQ",
      "selector": [
        "main > main > div.hide-captcha > section.centered-section"
      ],
      "style": "text-aside",
      "blocks": [
        "callout",
        "faq-accordion"
      ],
      "defaultContent": [
        "main > main > div.hide-captcha > section.centered-section > div:not(:has(> div.border)):not(:has(> div.group)) > h3",
        "main > main > div.hide-captcha > section.centered-section > div:not(:has(> div.border)):not(:has(> div.group)) > p"
      ]
    }
  ],
  "pageCleanup": {
    "https://agibank.com.br/scr": [
      "#privacytools-banner-consent"
    ]
  }
};

const parsers = {
  'columns-media': columnsMediaParser,
  'callout': calloutParser,
  'faq-accordion': faqAccordionParser,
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
