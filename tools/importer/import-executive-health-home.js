/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import cardsLocationsParser from './parsers/cards-locations.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import columnsHeaderParser from './parsers/columns-header.js';
import columnsSubnavParser from './parsers/columns-subnav.js';
import heroVideoParser from './parsers/hero-video.js';
import supportCtaBlueParser from './parsers/support-cta-blue.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/mayoclinic-cleanup.js';
import sectionsTransformer from './transformers/mayoclinic-sections.js';

// PARSER REGISTRY
const parsers = {
  'cards-locations': cardsLocationsParser,
  'columns-feature': columnsFeatureParser,
  'columns-header': columnsHeaderParser,
  'columns-subnav': columnsSubnavParser,
  'hero-video': heroVideoParser,
  'support-cta-blue': supportCtaBlueParser,
};

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'executive-health-home',
  description: 'Mayo Clinic Executive Health landing page: video hero, intro text, alternating image+text feature sections, a four-location card grid, and a closing CTA.',
  urls: [
    'https://www.mayoclinic.org/executive-health',
  ],
  blocks: [
    {
      name: 'columns-subnav',
      instances: [
        '.cmp-sub-header',
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(1)',
      ],
    },
    {
      name: 'hero-video',
      instances: [
        '#hero',
        '.cmp-video-hero',
      ],
    },
    {
      name: 'columns-feature',
      instances: [
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(4)',
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(5)',
      ],
    },
    {
      name: 'columns-header',
      instances: [
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(6)',
      ],
    },
    {
      name: 'cards-locations',
      instances: [
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(7)',
      ],
    },
    {
      name: 'support-cta-blue',
      instances: [
        '#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(8)',
      ],
    },
  ],
  sections: [
    { id: 'rc5', name: 'section-subnav', style: 'light', blocks: ['columns-subnav'], defaultContent: [] },
    { id: 'rc6', name: 'section-hero', style: null, blocks: ['hero-video'], defaultContent: [] },
    { id: 'rc7', name: 'section-intro', style: 'intro', blocks: [], defaultContent: ['h2', 'p'] },
    { id: 'rc8', name: 'section-feature-1', style: 'light', blocks: ['columns-feature'], defaultContent: [] },
    { id: 'rc9', name: 'section-feature-2', style: 'grey', blocks: ['columns-feature'], defaultContent: [] },
    { id: 'rc10', name: 'section-locations-header', style: 'light', blocks: ['columns-header'], defaultContent: [] },
    { id: 'rc11', name: 'section-locations', style: 'light', blocks: ['cards-locations'], defaultContent: [] },
    { id: 'rc12', name: 'section-cta', style: null, blocks: ['support-cta-blue'], defaultContent: [] },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration.
 * Deduplicates by element so multiple matching selectors don't double-parse.
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  const seen = new Set();

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const {
      document, url, html, params,
    } = payload;

    const main = document.body;

    // 1. beforeTransform (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // already replaced by an earlier parser
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
