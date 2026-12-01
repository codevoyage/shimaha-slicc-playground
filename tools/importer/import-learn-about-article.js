/* eslint-disable */
/* global WebImporter */

import heroVideoParser from './parsers/hero-video.js';
import embedVideoParser from './parsers/embed-video.js';
import accordionTranscriptParser from './parsers/accordion-transcript.js';
import latestArticlesParser from './parsers/latest-articles.js';

// Suncorp transformers only: the mayoclinic-* transformers in this folder belong to the
// executive-health migration of a different site and would add their own section breaks.
import cleanupTransformer from './transformers/suncorp-cleanup.js';
import sectionsTransformer from './transformers/suncorp-sections.js';

const PAGE_TEMPLATE = {
  "name": "learn-about-article",
  "urls": [
    "https://www.suncorp.com.au/learn-about/my-car/safe-driving-tips.html"
  ],
  "description": "Learn About article: full-width photo banner, then an article card with the article body (eyebrow, H1, date, headings, lists, video, transcript, CTAs, disclaimer) beside a sidebar of latest articles and related links",
  "representativeUrl": "https://www.suncorp.com.au/learn-about/my-car/safe-driving-tips.html",
  "blocks": [
    {
      "name": "hero-video",
      "instances": [
        "section.canvas--responsive_image",
        ".canvas__bg_image.BgPlaceholder--responsive-image"
      ]
    },
    {
      "name": "embed-video",
      "instances": [
        ".youtube-video",
        "section.video"
      ]
    },
    {
      "name": "accordion-transcript",
      "instances": [
        ".sg-Accordion"
      ]
    },
    {
      "name": "latest-articles",
      "instances": [
        "aside.Articleteaserlist ul.article-teaser-list",
        "ul.article-teaser-list"
      ]
    }
  ],
  "sections": [
    {
      "id": "rc3",
      "name": "Hero banner image",
      "selector": [
        "div.canvas__container:has(section.canvas--responsive_image)"
      ],
      "style": null,
      "blocks": [
        "hero-video"
      ],
      "defaultContent": []
    },
    {
      "id": "rc4",
      "name": "Article body with sidebar",
      "selector": [
        "div.canvas__container:has(aside.Articleteaserlist)"
      ],
      "style": "article-sidebar",
      "blocks": [
        "embed-video",
        "accordion-transcript",
        "latest-articles"
      ],
      "defaultContent": [
        ".default.rte",
        ".text-image",
        ".SplitLine",
        "aside.Articleteaserlist p.section-title"
      ]
    }
  ]
};

const parsers = {
  'hero-video': heroVideoParser,
  'embed-video': embedVideoParser,
  'accordion-transcript': accordionTranscriptParser,
  'latest-articles': latestArticlesParser,
};
const transformers = [cleanupTransformer, sectionsTransformer];

function executeTransformers(hookName, element, payload) {
  const enhancedPayload = { ...payload, template: PAGE_TEMPLATE };
  transformers.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element) => {
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    });
  });
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    executeTransformers('beforeTransform', main, payload);

    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return;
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

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }];
  },
};
