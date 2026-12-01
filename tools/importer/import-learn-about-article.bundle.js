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

  // tools/importer/import-learn-about-article.js
  var import_learn_about_article_exports = {};
  __export(import_learn_about_article_exports, {
    default: () => import_learn_about_article_default
  });

  // tools/importer/parsers/hero-video.js
  function getBgImageSrc(container) {
    const img = container.querySelector("img");
    if (img) {
      const src = img.getAttribute("src") || img.getAttribute("data-src") || (img.getAttribute("srcset") || img.getAttribute("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0];
      if (src && !src.startsWith("data:")) return src;
    }
    const source = container.querySelector("picture source[srcset]");
    if (source) {
      const src = source.getAttribute("srcset").split(",")[0].trim().split(/\s+/)[0];
      if (src) return src;
    }
    const styled = [container, ...container.querySelectorAll('[style*="background"]')];
    for (let i = 0; i < styled.length; i += 1) {
      const style = styled[i].getAttribute("style") || "";
      const m = style.match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i);
      if (m) return m[1];
    }
    const dataSrc = container.getAttribute("data-src") || container.getAttribute("data-bg") || container.getAttribute("data-background-image");
    return dataSrc || "";
  }
  function parseResponsiveImageBanner(element, document) {
    const section = element.closest("section.canvas--responsive_image") || (element.matches("section.canvas--responsive_image") ? element : null) || element.querySelector("section.canvas--responsive_image") || element;
    const bg = section.matches(".canvas__bg_image") ? section : section.querySelector(".canvas__bg_image, .BgPlaceholder--responsive-image") || section;
    const cells = [];
    const src = getBgImageSrc(bg);
    if (src) {
      const srcImg = bg.querySelector("img");
      const img = document.createElement("img");
      img.src = src;
      img.alt = srcImg && srcImg.getAttribute("alt") || bg.getAttribute("title") || section.getAttribute("title") || "";
      cells.push([img]);
    }
    const contentCell = [];
    const overlay = section.querySelector(".canvas__content_with_image");
    if (overlay) {
      overlay.querySelectorAll("h1, h2, h3, h4, h5, h6, p, a").forEach((el) => {
        if (!el.textContent.trim()) return;
        if (el.tagName === "A" && el.closest("h1, h2, h3, h4, h5, h6, p")) return;
        contentCell.push(el);
      });
    }
    if (contentCell.length) {
      if (!cells.length) cells.push([""]);
      cells.push([contentCell]);
    }
    if (!cells.length) {
      section.replaceWith(...section.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-video", cells });
    section.replaceWith(block);
  }
  function parse(element, { document }) {
    if (element.matches("section.canvas--responsive_image, .BgPlaceholder--responsive-image") || element.closest("section.canvas--responsive_image") || !element.querySelector(".cmp-video-hero, video") && element.querySelector("section.canvas--responsive_image, .BgPlaceholder--responsive-image")) {
      parseResponsiveImageBanner(element, document);
      return;
    }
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

  // tools/importer/parsers/embed-video.js
  function toWatchUrl(raw) {
    if (!raw) return "";
    let src = raw.trim();
    if (src.startsWith("//")) src = `https:${src}`;
    let url;
    try {
      url = new URL(src, "https://www.youtube.com");
    } catch (e) {
      return "";
    }
    if (/youtube(-nocookie)?\.com$/i.test(url.hostname.replace(/^www\./, ""))) {
      const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
      const id = m ? m[1] : url.searchParams.get("v");
      if (id) return `https://www.youtube.com/watch?v=${id}`;
    }
    if (/youtu\.be$/i.test(url.hostname)) {
      const id = url.pathname.split("/")[1];
      if (id) return `https://www.youtube.com/watch?v=${id}`;
    }
    if (/vimeo\.com$/i.test(url.hostname.replace(/^(www|player)\./, ""))) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://vimeo.com/${id}`;
    }
    return url.href;
  }
  function parse2(element, { document }) {
    if (!element.matches(".youtube-video") && !element.querySelector(".youtube-video, iframe") && element.querySelector("table")) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const root = element.matches(".youtube-video") ? element : element.querySelector(".youtube-video") || element;
    const iframe = root.querySelector("iframe");
    let videoUrl = "";
    if (iframe) {
      videoUrl = toWatchUrl(iframe.getAttribute("src") || iframe.getAttribute("data-src"));
    }
    if (!videoUrl) {
      const linkEl = root.querySelector('link[href], a[href*="youtu"], a[href*="vimeo"]');
      if (linkEl) videoUrl = toWatchUrl(linkEl.getAttribute("href"));
    }
    if (!videoUrl && iframe && /^yt_/.test(iframe.id || "")) {
      videoUrl = `https://www.youtube.com/watch?v=${iframe.id.replace(/^yt_/, "")}`;
    }
    if (!videoUrl) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const title = iframe && iframe.getAttribute("title") || "";
    const contentCell = [];
    const poster = root.querySelector("img");
    if (poster && poster.getAttribute("src")) {
      const img = document.createElement("img");
      img.src = poster.getAttribute("src");
      img.alt = poster.getAttribute("alt") || title;
      contentCell.push(img);
    }
    const a = document.createElement("a");
    a.href = videoUrl;
    a.textContent = title || videoUrl;
    contentCell.push(a);
    const cells = [[contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "embed-video", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-transcript.js
  function parse3(element, { document }) {
    const root = element.matches(".sg-Accordion") ? element : element.querySelector(".sg-Accordion") || element;
    const labels = [...root.querySelectorAll(".sg-Accordion-label")];
    const contents = [...root.querySelectorAll(".sg-Accordion-content")];
    const cells = [];
    const count = Math.max(labels.length, contents.length);
    for (let i = 0; i < count; i += 1) {
      const labelEl = labels[i];
      const contentEl = contents[i];
      const labelText = labelEl && labelEl.textContent.trim() || "Transcript";
      const body = [];
      if (contentEl) {
        const inner = contentEl.querySelector(":scope > .rte, :scope > .default") || contentEl;
        [...inner.children].forEach((child) => {
          const text = child.textContent.replace(/ /g, " ").trim();
          if (!text && !child.querySelector("img, picture, iframe, video")) return;
          body.push(child);
        });
      }
      if (!body.length && !labelEl) continue;
      cells.push([labelText, body.length ? body : ""]);
    }
    if (!cells.length) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-transcript", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/latest-articles.js
  function parse4(element, { document, params }) {
    const list = element.matches("ul.article-teaser-list") ? element : element.querySelector("ul.article-teaser-list") || element;
    let category = "";
    try {
      const { pathname } = new URL(params.originalURL);
      category = pathname.split("/").slice(0, -1).join("/");
    } catch (e) {
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "latest-articles",
      cells: [[category]]
    });
    list.replaceWith(block);
  }

  // tools/importer/transformers/suncorp-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      element.querySelectorAll("ol.breadcrumb").forEach((ol) => {
        const wrapper = ol.closest("div.Middle-column");
        if (wrapper && !wrapper.closest(".canvas__container")) {
          wrapper.remove();
        } else {
          (ol.closest("nav") || ol).remove();
        }
      });
      element.querySelectorAll("#suncorp-chatbot").forEach((bot) => {
        const article = bot.closest("article");
        if (article && !article.closest(".Main-content")) {
          article.remove();
        } else {
          bot.remove();
        }
      });
      element.querySelectorAll("div.Footer").forEach((footer) => {
        const parent = footer.parentElement;
        if (parent && parent.matches("div.Page > div") && parent.children.length === 1) {
          parent.remove();
        } else {
          footer.remove();
        }
      });
      WebImporter.DOMUtils.remove(element, [
        "header.Header",
        "header",
        "footer",
        "div.qualtrics-survey",
        "div.error-msg",
        "#secureapp",
        "#suncorp-chatbot",
        "#privacy-optout-banner",
        ".sg-Modal",
        ".c-target-global-mbox",
        ".mboxDefault",
        "#cboxOverlay",
        "#colorbox",
        ".im_iframe_overlay",
        ".intercept-section",
        "iframe.aamIframeLoaded",
        'iframe[id^="destination_publishing_iframe"]',
        "script",
        "style",
        "noscript"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      const attrs = ["data-sly-resource", "data-sly-test", "data-sly-unwrap", "onclick", "onload"];
      attrs.forEach((attr) => {
        element.querySelectorAll(`[${attr}]`).forEach((el) => el.removeAttribute(attr));
      });
      WebImporter.DOMUtils.remove(element, ['iframe[src=""]', "link", "meta"]);
    }
  }

  // tools/importer/transformers/suncorp-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  var MARKER = "data-excat-section-id";
  function findSection(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (const sel of selectors) {
      if (!sel) continue;
      try {
        const el = root.querySelector(sel);
        if (el) return el;
      } catch (e) {
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    const sections = payload && payload.template && payload.template.sections || [];
    if (sections.length < 2) return;
    const doc = element.ownerDocument || payload.document;
    if (hookName === TransformHook2.beforeTransform) {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSection(element, section);
        if (!el) continue;
        if (i > 0 || section.style) {
          const hr = doc.createElement("hr");
          if (section.style) hr.setAttribute(MARKER, section.id);
          el.before(hr);
        }
      }
    }
    if (hookName === TransformHook2.afterTransform) {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
        if (section.style) {
          const meta = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          const el = findSection(element, section);
          if (el) {
            el.after(meta);
          } else if (marker) {
            let end = marker.nextElementSibling;
            while (end && end.nextElementSibling && end.nextElementSibling.tagName !== "HR") {
              end = end.nextElementSibling;
            }
            (end || marker).after(meta);
          }
        }
        if (marker) {
          if (i === 0) marker.remove();
          else marker.removeAttribute(MARKER);
        }
      }
    }
  }

  // tools/importer/import-learn-about-article.js
  var PAGE_TEMPLATE = {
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
  var parsers = {
    "hero-video": parse,
    "embed-video": parse2,
    "accordion-transcript": parse3,
    "latest-articles": parse4
  };
  var transformers = [transform, transform2];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: PAGE_TEMPLATE });
    transformers.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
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
  var import_learn_about_article_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }];
    }
  };
  return __toCommonJS(import_learn_about_article_exports);
})();
