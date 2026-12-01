/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-executive-health-home.js
  var import_executive_health_home_exports = {};
  __export(import_executive_health_home_exports, {
    default: () => import_executive_health_home_default
  });

  // tools/importer/parsers/cards-locations.js
  function parse(element, { document }) {
    const cards = element.matches(".cmp-locations-card") ? [element] : Array.from(element.querySelectorAll(".cmp-locations-card"));
    const cells = [];
    cards.forEach((card) => {
      const imgEl = card.querySelector(".cmp-locations-card__media img, picture img, img");
      let imageCell = "";
      if (imgEl) {
        const img = document.createElement("img");
        img.src = imgEl.getAttribute("src") || "";
        img.alt = imgEl.getAttribute("alt") || "";
        imageCell = img;
      }
      const bodyCell = [];
      const headingEl = card.querySelector('.cmp-locations-card__heading, p[class*="heading"]');
      if (headingEl) {
        const subheaderEl = headingEl.querySelector(".cmp-title__subheader, span");
        const subText = subheaderEl ? subheaderEl.textContent.trim() : "";
        let cityText = headingEl.textContent.trim();
        if (subText && cityText.endsWith(subText)) {
          cityText = cityText.slice(0, cityText.length - subText.length).trim();
        }
        cityText = cityText.replace(/,\s*$/, "").trim();
        const h = document.createElement("h3");
        h.textContent = cityText;
        bodyCell.push(h);
        if (subText) {
          const p = document.createElement("p");
          p.textContent = subText;
          bodyCell.push(p);
        }
      }
      const ctaEl = card.querySelector(".cmp-link a, a.cmp-button, a.button, a");
      if (ctaEl) {
        const a = document.createElement("a");
        a.href = ctaEl.getAttribute("href") || "#";
        a.textContent = ctaEl.textContent.trim();
        bodyCell.push(a);
      }
      if (imageCell || bodyCell.length) {
        cells.push([imageCell, bodyCell]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-locations", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse2(element, { document }) {
    const root = element.matches(".cmp-column-control") ? element : element.querySelector(".cmp-column-control") || element;
    const imgEl = root.querySelector(".cmp-image img, img");
    let imageCell = null;
    if (imgEl) {
      const img = document.createElement("img");
      img.src = imgEl.getAttribute("src") || "";
      img.alt = imgEl.getAttribute("alt") || "";
      imageCell = img;
    }
    const textCell = [];
    const headingEl = root.querySelector(
      ".cmp-title h2, .cmp-title__text--h2, h2, h3"
    );
    if (headingEl) {
      const h = document.createElement("h2");
      h.innerHTML = headingEl.innerHTML;
      textCell.push(h);
    }
    const richParas = Array.from(
      root.querySelectorAll(".cmp-text__rich-content p, .cmp-text p")
    );
    richParas.forEach((p) => {
      const np = document.createElement("p");
      np.innerHTML = p.innerHTML;
      textCell.push(np);
    });
    const ctaEl = root.querySelector(".cmp-link a, a.cmp-button, a.button");
    if (ctaEl) {
      const a = document.createElement("a");
      a.href = ctaEl.getAttribute("href") || "#";
      a.className = "button";
      a.textContent = ctaEl.textContent.trim();
      textCell.push(a);
    }
    if (!imageCell && textCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    let imageFirst = true;
    if (imgEl && headingEl) {
      const pos = imgEl.compareDocumentPosition(headingEl);
      imageFirst = !!(pos & 4);
    }
    let row;
    if (imageCell && textCell.length) {
      row = imageFirst ? [imageCell, textCell] : [textCell, imageCell];
    } else if (imageCell) {
      row = [imageCell, ""];
    } else {
      row = [textCell, ""];
    }
    const cells = [row];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-header.js
  function parse3(element, { document }) {
    const root = element.matches(".cmp-column-control") ? element : element.querySelector(".cmp-column-control") || element;
    const headingEl = root.querySelector(
      ".cmp-text__rich-content h2, .cmp-text h2, h2, h3"
    );
    let headingCell = "";
    if (headingEl) {
      const h = document.createElement("h2");
      h.innerHTML = headingEl.innerHTML;
      headingCell = h;
    }
    const ctaEl = root.querySelector(".cmp-link a, a.cmp-button, a.button");
    let ctaCell = "";
    if (ctaEl) {
      const a = document.createElement("a");
      a.href = ctaEl.getAttribute("href") || "#";
      a.className = "button";
      a.textContent = ctaEl.textContent.trim();
      ctaCell = a;
    }
    if (!headingCell && !ctaCell) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[headingCell, ctaCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-header", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-subnav.js
  function parse4(element, { document }) {
    const subHeader = element.matches(".cmp-sub-header") ? element : element.querySelector(".cmp-sub-header") || element;
    const cells = [];
    const row = [];
    const logoImg = subHeader.querySelector("img.cmp-sub-header__image, img");
    if (logoImg) {
      const logoAnchor = logoImg.closest("a");
      const img = document.createElement("img");
      img.src = logoImg.getAttribute("src") || "";
      img.alt = logoImg.getAttribute("alt") || "";
      if (logoAnchor && logoAnchor.getAttribute("href")) {
        const a = document.createElement("a");
        a.href = logoAnchor.getAttribute("href");
        a.append(img);
        row.push(a);
      } else {
        row.push(img);
      }
    }
    const navLinks = Array.from(
      subHeader.querySelectorAll(".cmp-sub-header__links a, nav ul a")
    );
    navLinks.forEach((link) => {
      const text = link.textContent.trim();
      if (!text) return;
      const a = document.createElement("a");
      a.href = link.getAttribute("href") || "#";
      a.textContent = text;
      row.push(a);
    });
    const ctaAnchor = subHeader.querySelector(
      '[data-testid="cmp-button"] a, a.cmp-button'
    );
    if (ctaAnchor) {
      const a = document.createElement("a");
      a.href = ctaAnchor.getAttribute("href") || "#";
      a.className = "button";
      a.textContent = ctaAnchor.textContent.trim();
      row.push(a);
    }
    if (row.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    cells.push(row);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-subnav", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-video.js
  function parse5(element, { document }) {
    const hero = element.matches(".cmp-video-hero") ? element : element.querySelector(".cmp-video-hero") || element;
    const titleEl = hero.querySelector("h1, .cmp-video-hero__hero-title, h2");
    const subtitleEl = hero.querySelector(
      ".cmp-video-hero__cta-text, .cmp-video-hero__subtitle, p:not(.sr-only)"
    );
    const video = hero.querySelector("video");
    let videoSrc = "";
    let posterSrc = "";
    if (video) {
      const source = video.querySelector("source");
      videoSrc = source && source.getAttribute("src") || video.getAttribute("src") || "";
      posterSrc = video.getAttribute("poster") || "";
      if (!posterSrc) {
        const fallbackImg = video.querySelector("img");
        if (fallbackImg) posterSrc = fallbackImg.getAttribute("src") || "";
      }
    }
    const cells = [];
    if (posterSrc) {
      const img = document.createElement("img");
      img.src = posterSrc;
      img.alt = titleEl && titleEl.textContent.trim() || "Hero background";
      cells.push([img]);
    }
    const contentCell = [];
    if (videoSrc) {
      const a = document.createElement("a");
      a.href = videoSrc;
      a.textContent = videoSrc;
      const p = document.createElement("p");
      p.append(a);
      contentCell.push(p);
    }
    if (titleEl) {
      const h = document.createElement("h1");
      h.textContent = titleEl.textContent.trim();
      contentCell.push(h);
    }
    if (subtitleEl) {
      const text = subtitleEl.textContent.trim();
      if (text) {
        const p = document.createElement("p");
        p.textContent = text;
        contentCell.push(p);
      }
    }
    if (contentCell.length === 0 && !posterSrc) {
      element.replaceWith(...element.childNodes);
      return;
    }
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-video", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/support-cta-blue.js
  function parse6(element, { document }) {
    const root = element.matches(".cmp-support-cta-blue") ? element : element.querySelector(".cmp-support-cta-blue") || element;
    const contentCell = [];
    const headingEl = root.querySelector("h2, h3, h1");
    if (headingEl) {
      const h = document.createElement("h2");
      h.textContent = headingEl.textContent.trim();
      contentCell.push(h);
    }
    let paras = Array.from(root.querySelectorAll(":scope > p"));
    if (paras.length === 0) paras = Array.from(root.querySelectorAll("p"));
    paras.forEach((p) => {
      const text = p.textContent.trim();
      if (!text) return;
      const np = document.createElement("p");
      np.innerHTML = p.innerHTML;
      contentCell.push(np);
    });
    const ctaEl = root.querySelector(".cmp-link a, a.cmp-button, a.button, a");
    if (ctaEl) {
      const a = document.createElement("a");
      a.href = ctaEl.getAttribute("href") || "#";
      a.className = "button";
      a.textContent = ctaEl.textContent.trim();
      contentCell.push(a);
    }
    if (contentCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "support-cta-blue", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/mayoclinic-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName !== TransformHook.beforeTransform) return;
    const mainContent = element.querySelector("#main-content");
    if (mainContent) {
      element.replaceChildren(mainContent);
    }
    WebImporter.DOMUtils.remove(element, [
      "header",
      "footer#cmp-footer",
      "footer.cmp-footer",
      ".cmp-embed"
    ]);
    element.querySelectorAll("*").forEach((el) => {
      [
        "data-di-id",
        "data-di-res-id",
        "data-di-rand",
        "data-cmp-data-layer",
        "data-testid"
      ].forEach((attr) => el.removeAttribute(attr));
      [...el.attributes].filter((a) => a.name.startsWith("kameleoonlistener-")).forEach((a) => el.removeAttribute(a.name));
      if (el.classList.length) {
        [...el.classList].filter((c) => c.startsWith("jsx-")).forEach((c) => el.classList.remove(c));
        if (el.classList.length === 0) el.removeAttribute("class");
      }
    });
  }

  // tools/importer/transformers/mayoclinic-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform2(hookName, element, payload) {
    if (hookName !== TransformHook2.beforeTransform) return;
    const sections = payload && payload.template && payload.template.sections || [];
    if (sections.length < 2) return;
    const doc = element.ownerDocument;
    const grid = element.querySelector("#main-content > div > div > div");
    const gridCols = grid ? [...grid.children].filter((c) => c.matches("div.aem-GridColumn")) : [];
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section) continue;
      let sectionEl = section.selector ? element.querySelector(section.selector) : null;
      if (!sectionEl) sectionEl = gridCols[i] || null;
      if (!sectionEl) {
        console.warn("Section did not resolve, skipping:", section.name);
        continue;
      }
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        sectionEl.after(metaBlock);
      }
      if (i > 0) {
        sectionEl.before(doc.createElement("hr"));
      }
    }
  }

  // tools/importer/import-executive-health-home.js
  var parsers = {
    "cards-locations": parse,
    "columns-feature": parse2,
    "columns-header": parse3,
    "columns-subnav": parse4,
    "hero-video": parse5,
    "support-cta-blue": parse6
  };
  var PAGE_TEMPLATE = {
    name: "executive-health-home",
    description: "Mayo Clinic Executive Health landing page: video hero, intro text, alternating image+text feature sections, a four-location card grid, and a closing CTA.",
    urls: [
      "https://www.mayoclinic.org/executive-health"
    ],
    blocks: [
      {
        name: "columns-subnav",
        instances: [
          ".cmp-sub-header",
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(1)"
        ]
      },
      {
        name: "hero-video",
        instances: [
          "#hero",
          ".cmp-video-hero"
        ]
      },
      {
        name: "columns-feature",
        instances: [
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(4)",
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(5)"
        ]
      },
      {
        name: "columns-header",
        instances: [
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(6)"
        ]
      },
      {
        name: "cards-locations",
        instances: [
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(7)"
        ]
      },
      {
        name: "support-cta-blue",
        instances: [
          "#main-content > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12 > div.aem-container.cmp-container--column-padding-0x.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.aem-GridColumn.aem-GridColumn--default--12:nth-of-type(8)"
        ]
      }
    ],
    sections: [
      { id: "rc5", name: "section-subnav", style: "light", blocks: ["columns-subnav"], defaultContent: [] },
      { id: "rc6", name: "section-hero", style: null, blocks: ["hero-video"], defaultContent: [] },
      { id: "rc7", name: "section-intro", style: "intro", blocks: [], defaultContent: ["h2", "p"] },
      { id: "rc8", name: "section-feature-1", style: "light", blocks: ["columns-feature"], defaultContent: [] },
      { id: "rc9", name: "section-feature-2", style: "grey", blocks: ["columns-feature"], defaultContent: [] },
      { id: "rc10", name: "section-locations-header", style: "light", blocks: ["columns-header"], defaultContent: [] },
      { id: "rc11", name: "section-locations", style: "light", blocks: ["cards-locations"], defaultContent: [] },
      { id: "rc12", name: "section-cta", style: null, blocks: ["support-cta-blue"], defaultContent: [] }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    const seen = /* @__PURE__ */ new Set();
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_executive_health_home_default = {
    transform: (payload) => {
      const {
        document,
        url,
        html,
        params
      } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_executive_health_home_exports);
})();
