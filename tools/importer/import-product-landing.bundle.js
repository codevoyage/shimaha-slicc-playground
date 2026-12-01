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

  // tools/importer/import-product-landing.js
  var import_product_landing_exports = {};
  __export(import_product_landing_exports, {
    default: () => import_product_landing_default
  });

  // tools/importer/parsers/hero-banner.js
  var TEXT_SEL = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function absUrl(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function makeImg(imgEl, document) {
    const img = document.createElement("img");
    img.src = absUrl(imgEl.getAttribute("src"));
    img.alt = imgEl.getAttribute("alt") || "";
    return img;
  }
  function cta(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta(el, document) : el);
    });
    return out;
  }
  function parse(element, { document }) {
    const imgs = [...element.querySelectorAll("img")];
    const bgImg = imgs.find((i) => i.getAttribute("data-nimg") === "fill" || /position:\s*absolute/.test(i.getAttribute("style") || ""));
    const imgEl = bgImg || imgs.find((i) => !/(^|\s)md:hidden(\s|$)/.test(i.className)) || imgs[0];
    const textCell = collectText(element, document);
    const imageCell = imgEl ? makeImg(imgEl, document) : "";
    const cells = [[textCell, imageCell]];
    const name = bgImg ? "hero-banner (background-photo)" : "hero-banner";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  var TEXT_SEL2 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function absUrl2(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function makeImg2(imgEl, document) {
    const img = document.createElement("img");
    img.src = absUrl2(imgEl.getAttribute("src"));
    img.alt = imgEl.getAttribute("alt") || "";
    return img;
  }
  function cta2(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText2(root, document, skip) {
    const out = [];
    root.querySelectorAll(TEXT_SEL2).forEach((el) => {
      if (skip && skip.contains(el)) return;
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL2);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta2(el, document) : el);
    });
    return out;
  }
  function has(element, sel) {
    return element.matches(sel) || !!element.querySelector(sel);
  }
  var hasClass = (el, cls) => ` ${el.className || ""} `.includes(` ${cls} `);
  function parse2(element, { document }) {
    let variant = null;
    if (has(element, ".bg-primary-300:not(a):not(span)")) variant = "dark";
    else if (has(element, ".bg-primary-100:not(a):not(span)")) variant = "boxed";
    else if (has(element, ".border.bg-support-100")) variant = "outlined";
    const imgs = [...element.querySelectorAll("img")];
    const imgEl = imgs.find((i) => !hasClass(i, "md:hidden")) || imgs[0];
    let sub = null;
    if (variant === "dark") {
      sub = [...element.querySelectorAll("div")].find((d) => hasClass(d, "md:flex-row") && d.children.length > 1 && !d.querySelector("h1,h2,h3,h4,h5,h6,img"));
    }
    const textCells = [];
    const main = collectText2(element, document, sub);
    if (sub) {
      const parts = [...sub.children].map((c) => collectText2(c, document)).filter((c) => c.length);
      textCells.push([...main, ...parts.shift() || []], ...parts);
    } else {
      textCells.push(main);
    }
    const videoEl = imgEl ? null : [...element.querySelectorAll("video")].find((v) => v.getAttribute("src") || v.querySelector("source[src]"));
    const mediaEl = imgEl || videoEl;
    const row = [...textCells];
    if (mediaEl) {
      let media;
      if (imgEl) media = makeImg2(imgEl, document);
      else {
        const src = absUrl2(videoEl.getAttribute("src") || videoEl.querySelector("source[src]").getAttribute("src"));
        const link = document.createElement("a");
        link.href = src;
        link.textContent = src;
        media = document.createElement("p");
        media.append(link);
      }
      const firstText = element.querySelector("h1,h2,h3,h4,h5,h6,p");
      let imageFirst = !firstText || !!(mediaEl.compareDocumentPosition(firstText) & 4);
      const reversed = [...element.querySelectorAll("div")].concat(element).some((d) => hasClass(d, "lg:flex-row-reverse") || hasClass(d, "md:flex-row-reverse"));
      if (reversed) imageFirst = !imageFirst;
      if (imageFirst) row.unshift(media);
      else row.push(media);
    }
    const name = variant ? `columns-media (${variant})` : "columns-media";
    const block = WebImporter.Blocks.createBlock(document, { name, cells: [row] });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-products.js
  var TEXT_SEL3 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function absUrl3(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function makeImg3(imgEl, document) {
    const img = document.createElement("img");
    img.src = absUrl3(imgEl.getAttribute("src"));
    img.alt = imgEl.getAttribute("alt") || "";
    return img;
  }
  function cta3(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText3(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL3).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL3);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta3(el, document) : el);
    });
    return out;
  }
  function parse3(element, { document }) {
    let cards = [...element.querySelectorAll("article")];
    if (!cards.length) {
      const track = element.querySelector(":scope > div") || element;
      cards = [...track.children];
    }
    const seen = /* @__PURE__ */ new Set();
    const items = [];
    cards.forEach((card) => {
      const key = card.textContent.replace(/\s+/g, " ").trim();
      if (!key || seen.has(key)) return;
      seen.add(key);
      const imgEl = card.querySelector("img");
      items.push({ img: imgEl ? makeImg3(imgEl, document) : null, text: collectText3(card, document) });
    });
    const withMedia = items.some((i) => i.img);
    const cells = items.map((i) => withMedia ? [i.img || "", i.text] : [i.text]);
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-products", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-product.js
  var TEXT_SEL4 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function absUrl4(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function makeImg4(imgEl, document) {
    const img = document.createElement("img");
    img.src = absUrl4(imgEl.getAttribute("src"));
    img.alt = imgEl.getAttribute("alt") || "";
    return img;
  }
  function cta4(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText4(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL4).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL4);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta4(el, document) : el);
    });
    return out;
  }
  function iconName(card) {
    const marked = card.hasAttribute("data-agi-icon") ? card : card.querySelector("[data-agi-icon]");
    if (marked) return marked.getAttribute("data-agi-icon");
    const svg = [...card.querySelectorAll("svg")].find((el) => (el.getAttribute("class") || "").split(/\s+/).includes("h-16"));
    if (!svg) return null;
    const ds = [...svg.querySelectorAll("path")].map((el) => el.getAttribute("d") || "").filter(Boolean);
    if (!ds.length) return null;
    const input = `${ds.join("|")}|${svg.getAttribute("viewBox") || ""}`;
    let h = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return `agi-${h.toString(16).padStart(8, "0")}`;
  }
  function findCards(element) {
    const pick = (sel) => [...element.querySelectorAll(sel)];
    const metric = pick('[data-testid*="metric-card"]');
    if (metric.length) return { variant: "stats", cards: metric };
    const linkTiles = pick("a[href]").filter((a) => a.querySelector("h1,h2,h3,h4,h5,h6"));
    if (linkTiles.length) return { variant: "light", cards: linkTiles };
    const sets = ['[data-testid^="cards_produtos-card-"]', '[class*="--card-bg-color"]', "article"];
    for (let i = 0; i < sets.length; i += 1) {
      const found = pick(sets[i]);
      if (found.length) return { variant: null, cards: found };
    }
    return { variant: null, cards: [] };
  }
  function parse4(element, { document }) {
    const { variant, cards: all } = findCards(element);
    const seen = /* @__PURE__ */ new Set();
    const cards = all.filter((c) => !all.some((o) => o !== c && o.contains(c))).filter((c) => {
      const key = c.textContent.replace(/\s+/g, " ").trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const items = cards.map((card) => {
      const text = collectText4(card, document);
      if (variant === "light") {
        const heading = text.find((el) => /^H[1-6]$/.test(el.tagName));
        if (heading && !heading.querySelector("a")) {
          const link = document.createElement("a");
          link.href = card.getAttribute("href");
          link.textContent = heading.textContent.replace(/\s+/g, " ").trim();
          heading.replaceChildren(link);
        }
      }
      const imgEl = card.querySelector("img");
      let media = imgEl ? makeImg4(imgEl, document) : null;
      const icon = media ? null : iconName(card);
      if (icon) {
        media = document.createElement("p");
        media.textContent = `:${icon}:`;
      }
      return { img: media, text };
    });
    const withMedia = items.some((i) => i.img);
    const cells = items.map((i) => withMedia ? [i.img || "", i.text] : [i.text]);
    const name = variant ? `cards-product (${variant})` : "cards-product";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-comparison.js
  var TEXT_SEL5 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function cta5(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText5(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL5).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL5);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta5(el, document) : el);
    });
    return out;
  }
  function parse5(element, { document }) {
    let panels = [...element.querySelectorAll('[data-testid^="comparison_cards-card-"]')];
    if (!panels.length) panels = [...element.children];
    panels = panels.filter((p) => !panels.some((o) => o !== p && o.contains(p)));
    const row = panels.map((panel) => collectText5(panel, document)).filter((c) => c.length);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-comparison", cells: [row] });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-steps.js
  var TEXT_SEL6 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function cta6(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText6(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL6).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL6);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta6(el, document) : el);
    });
    return out;
  }
  function parse6(element, { document }) {
    const cells = [];
    [...element.children].forEach((step) => {
      const badge = step.firstElementChild;
      const badgeText = badge && !badge.querySelector(TEXT_SEL6) ? badge.textContent.trim() : "";
      const number = /^\S{1,3}$/.test(badgeText) ? badgeText : String(cells.length + 1);
      let text = collectText6(step, document);
      if (!text.length) {
        const rest = [...step.children].filter((c) => c !== badge).map((c) => c.textContent.trim()).join(" ");
        if (!rest) return;
        const p = document.createElement("p");
        p.textContent = rest;
        text = [p];
      }
      cells.push([number, text]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-steps", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/faq-accordion.js
  var TEXT_SEL7 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a,table";
  function cta7(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText7(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL7).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL7);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta7(el, document) : el);
    });
    return out;
  }
  function parse7(element, { document }) {
    const buttons = [...element.querySelectorAll("button")];
    const divider = buttons.some((b) => /(^|\s)border-b/.test(b.className || ""));
    const cells = [];
    buttons.forEach((button) => {
      const question = button.textContent.replace(/\s+/g, " ").trim();
      if (!question) return;
      const panel = button.nextElementSibling;
      const q = document.createElement("p");
      q.textContent = question;
      let answer = panel ? collectText7(panel, document) : [];
      if (!answer.length && panel && panel.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = panel.textContent.replace(/\s+/g, " ").trim();
        answer = [p];
      }
      cells.push([q, answer]);
    });
    const name = divider ? "faq-accordion (divider-lines)" : "faq-accordion";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cta-banner.js
  var TEXT_SEL8 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function absUrl5(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function cta8(a, document) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href") || "#";
    link.textContent = a.textContent.replace(/\s+/g, " ").trim();
    const p = document.createElement("p");
    p.append(link);
    return p;
  }
  function collectText8(root, document) {
    const out = [];
    root.querySelectorAll(TEXT_SEL8).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL8);
      if (anc && anc !== root && root.contains(anc)) return;
      if (!el.textContent.trim()) return;
      out.push(el.tagName === "A" ? cta8(el, document) : el);
    });
    return out;
  }
  var hasClass2 = (el, cls) => ` ${el.className || ""} `.includes(` ${cls} `);
  var BG_URL = /bg-\[url\(['"]?([^'")\]]+)['"]?\)\]/;
  function parse8(element, { document }) {
    const divs = [element, ...element.querySelectorAll("div")];
    const green = divs.some((d) => hasClass2(d, "bg-success-100") || /bg-\[#77df40\]/i.test(d.className || ""));
    const overlay = divs.find((d) => hasClass2(d, "absolute") && hasClass2(d, "inset-0") && d.querySelector("h1,h2,h3,h4,h5,h6"));
    let variant = null;
    if (green) variant = "green";
    else if (overlay) variant = "text-over-photo";
    let image = "";
    let imageSource = null;
    const imgs = [...element.querySelectorAll("img")];
    const imgEl = imgs.find((i) => !hasClass2(i, "md:hidden")) || imgs[0];
    if (imgEl) {
      imageSource = imgEl;
      image = document.createElement("img");
      image.src = absUrl5(imgEl.getAttribute("src"));
      image.alt = imgEl.getAttribute("alt") || "";
    } else {
      const bgEls = divs.filter((d) => BG_URL.test(d.className || ""));
      const bgEl = bgEls.find((d) => !hasClass2(d, "md:hidden")) || bgEls[0];
      if (bgEl) {
        imageSource = bgEl;
        image = document.createElement("img");
        image.src = absUrl5(bgEl.className.match(BG_URL)[1]);
        image.alt = "";
      }
    }
    let imageFirst = true;
    const firstText = element.querySelector("h1,h2,h3,h4,h5,h6,p");
    if (imageSource && firstText && !overlay) {
      imageFirst = !!(imageSource.compareDocumentPosition(firstText) & 4);
      const reversed = divs.some((d) => hasClass2(d, "md:flex-row-reverse") || hasClass2(d, "lg:flex-row-reverse"));
      if (reversed) imageFirst = !imageFirst;
    }
    const text = collectText8(element, document);
    let cells = [[text]];
    if (image) cells = [imageFirst ? [image, text] : [text, image]];
    const name = variant ? `cta-banner (${variant})` : "cta-banner";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-promo.js
  var SEL = "h1,h2,h3,h4,h5,h6,p,ul,ol,a,img";
  function absUrl6(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function makeImg5(imgEl, document) {
    const img = document.createElement("img");
    img.src = absUrl6(imgEl.getAttribute("src"));
    img.alt = imgEl.getAttribute("alt") || "";
    return img;
  }
  function collect(root, document) {
    const out = [];
    root.querySelectorAll(SEL).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(SEL);
      if (anc && anc !== root && root.contains(anc)) return;
      const p = document.createElement("p");
      if (el.tagName === "IMG") {
        p.append(makeImg5(el, document));
        out.push(p);
      } else if (el.tagName === "A") {
        const link = document.createElement("a");
        link.href = el.getAttribute("href") || "#";
        const img = el.querySelector("img");
        const label = el.textContent.replace(/\s+/g, " ").trim();
        if (label) link.textContent = label;
        else if (img) link.append(makeImg5(img, document));
        else return;
        p.append(link);
        out.push(p);
      } else if (el.textContent.trim() || el.querySelector("img")) {
        out.push(el);
      }
    });
    return out;
  }
  function parse9(element, { document }) {
    const article = element.querySelector("article") || element;
    const columns = [...article.children].filter((c) => c.textContent.trim() || c.querySelector("img"));
    const row = columns.map((col) => {
      const imgs = col.querySelectorAll("img");
      if (!col.textContent.trim() && imgs.length === 1) return makeImg5(imgs[0], document);
      return collect(col, document);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-promo", cells: [row] });
    element.replaceWith(block);
  }

  // tools/importer/parsers/fgts-calculator.js
  var clean = (s) => (s || "").replace(/\s+/g, " ").trim();
  function para(document, text) {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }
  function parse10(element, { document }) {
    const labels = [...element.querySelectorAll("label")];
    const monthLabel = element.querySelector('[data-testid="select-label"]') || labels[0];
    const balanceLabel = element.querySelector('[data-testid="input-label"]') || labels.find((l) => l !== monthLabel);
    const hint = element.querySelector('[role="tooltip"], [id$="-hint"]');
    const ctaEl = element.querySelector('a[data-testid="link-cta"]') || element.querySelector("a[href]");
    const resultBox = ctaEl ? ctaEl.parentElement : null;
    const caption = resultBox ? [...resultBox.querySelectorAll(":scope > span, :scope > p")].find((s) => clean(s.textContent) && !/^R\$/.test(clean(s.textContent))) : null;
    const cells = [];
    if (monthLabel) cells.push(["mes", para(document, clean(monthLabel.textContent))]);
    if (balanceLabel) {
      const value = [para(document, clean(balanceLabel.textContent))];
      if (hint && clean(hint.textContent)) value.push(para(document, clean(hint.textContent)));
      cells.push(["saldo", value]);
    }
    if (caption) cells.push(["resultado", para(document, clean(caption.textContent))]);
    if (ctaEl) {
      const link = document.createElement("a");
      link.href = ctaEl.getAttribute("href") || "#";
      link.textContent = clean(ctaEl.textContent);
      const p = document.createElement("p");
      p.append(link);
      cells.push(["botao", p]);
    }
    const min = hint && clean(hint.textContent).match(/R\$\s*([\d.]+(?:,\d+)?)/);
    if (min) cells.push(["minimo", min[1].replace(/\./g, "").replace(",00", "")]);
    const block = WebImporter.Blocks.createBlock(document, { name: "fgts-calculator", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cta-band.js
  var TEXT_SEL9 = "h1,h2,h3,h4,h5,h6,p,ul,ol,a";
  function parse11(element, { document }) {
    const text = [];
    const actions = [];
    element.querySelectorAll(TEXT_SEL9).forEach((el) => {
      const anc = el.parentElement && el.parentElement.closest(TEXT_SEL9);
      if (anc && anc !== element && element.contains(anc)) return;
      if (!el.textContent.trim()) return;
      if (el.tagName === "A") {
        const link = document.createElement("a");
        link.href = el.getAttribute("href") || "#";
        link.textContent = el.textContent.replace(/\s+/g, " ").trim();
        const p = document.createElement("p");
        p.append(link);
        actions.push(p);
      } else {
        text.push(el);
      }
    });
    const cells = [[text, actions]];
    const block = WebImporter.Blocks.createBlock(document, { name: "cta-band", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/lead-form.js
  var clean2 = (s) => (s || "").replace(/\s+/g, " ").trim();
  function absUrl7(src) {
    if (!src) return "";
    if (src.startsWith("//")) return `https:${src}`;
    if (src.startsWith("/")) return `https://agibank.com.br${src}`;
    return src;
  }
  function parse12(element, { document }) {
    const form = element.querySelector("form");
    const cells = [];
    const intro = [];
    const introRoot = form ? form.previousElementSibling : null;
    if (introRoot) {
      introRoot.querySelectorAll("h1,h2,h3,h4,h5,h6,p").forEach((el) => {
        if (el.parentElement.closest("h1,h2,h3,h4,h5,h6,p") || !clean2(el.textContent)) return;
        intro.push(el);
      });
    }
    if (intro.length) cells.push([intro]);
    const imgEl = [...element.querySelectorAll("img")].find((i) => !form || !form.contains(i));
    if (imgEl) {
      const img = document.createElement("img");
      img.src = absUrl7(imgEl.getAttribute("src"));
      img.alt = imgEl.getAttribute("alt") || "";
      cells.push([img]);
    }
    const slices = form ? [...form.querySelectorAll('[data-slice-type^="form_builder_"]')] : [];
    slices.forEach((slice) => {
      const label = slice.querySelector("label");
      if (!label || !clean2(label.textContent)) return;
      const input = slice.querySelector("input, textarea");
      const optionEls = [...slice.querySelectorAll('[role="option"]')];
      let placeholder = input ? input.getAttribute("placeholder") || "" : "";
      if (optionEls.length) placeholder = optionEls.map((o) => clean2(o.textContent)).join(", ");
      const half = /(^|\s)md:col-span-1(\s|$)/.test(slice.className || "");
      cells.push([clean2(label.textContent), clean2(placeholder), half ? "half" : ""]);
    });
    const footer = [];
    if (form) {
      form.querySelectorAll("p").forEach((p) => {
        if (p.closest('[data-slice-type^="form_builder_"]') || !clean2(p.textContent)) return;
        footer.push(p);
      });
      const submit = form.querySelector('button[type="submit"], button');
      if (submit && clean2(submit.textContent)) {
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = clean2(submit.textContent);
        const p = document.createElement("p");
        p.append(link);
        footer.push(p);
      }
    }
    if (footer.length) cells.push([footer]);
    const block = WebImporter.Blocks.createBlock(document, { name: "lead-form", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/agibank-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  var SITE_HOSTS = ["agibank.com.br", "www.agibank.com.br"];
  var CATALOG_RULES = [];
  var CATALOG_LISTED_PAGES = [
    "https://agibank.com.br/beneficio-inss",
    "https://agibank.com.br/conta-corrente",
    "https://agibank.com.br/emprestimo-fgts",
    "https://agibank.com.br/seguros",
    "https://agibank.com.br/pix",
    "https://agibank.com.br/emprestimo-pessoal",
    "https://agibank.com.br/emprestimo"
  ];
  var CONTENT_SECTION = "main > section";
  var TRACKING_PARAM = /^(utm_[a-z_]*|gclid|gclsrc|dclid|fbclid|msclkid|yclid|_ga|_gl|mc_cid|mc_eid|igshid|ttclid|li_fat_id)$/i;
  var DOWNLOAD_EXT = /\.(pdf|zip|apk|docx?|xlsx?|pptx?|csv|txt|rtf|odt|jpe?g|png|gif|svg|webp|mp4|mp3)$/i;
  var TRACKING_SRC = /(doubleclick\.net|googletagmanager|google-analytics|googleadservices|google\.com\/recaptcha|gstatic\.com\/recaptcha|recaptcha|facebook\.com\/tr|connect\.facebook|hotjar|bat\.bing|clarity\.ms|prismic\.io\/prismic-toolbar|tiktok|linkedin\.com\/px|analytics|pixel)/i;
  function normalizeUrl(raw) {
    if (!raw || typeof raw !== "string") return null;
    try {
      const u = new URL(raw);
      const path = u.pathname.replace(/\/+$/, "") || "/";
      return { full: `${u.host.toLowerCase().replace(/^www\./, "")}${path}`, path };
    } catch (e) {
      return null;
    }
  }
  function pageCandidates(payload, document) {
    const raw = [
      payload && payload.params && payload.params.originalURL,
      payload && payload.url,
      document && document.location && document.location.href
    ];
    return raw.filter((c) => typeof c === "string" && !/^about:/.test(c)).map(normalizeUrl).filter(Boolean);
  }
  function findPageKey(keys, candidates) {
    if (!keys || !keys.length || !candidates.length) return null;
    const norm = keys.map((k) => ({ k, n: normalizeUrl(k) })).filter((x) => x.n);
    for (const c of candidates) {
      const hit = norm.find((x) => x.n.full === c.full);
      if (hit) return hit.k;
    }
    for (const c of candidates) {
      if (c.path === "/") continue;
      const hit = norm.find((x) => x.n.path === c.path);
      if (hit) return hit.k;
    }
    for (const c of candidates) {
      const hit = norm.find((x) => x.n.path === c.path);
      if (hit) return hit.k;
    }
    return null;
  }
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
  function inBlock(el) {
    return !!(el.closest && el.closest("table"));
  }
  function isEmptyElement(el) {
    if (!el) return false;
    if ((el.textContent || "").trim()) return false;
    return !el.querySelector("img, picture, video, iframe, table, a[href]");
  }
  function removeIfEmptyUpTo(el, stopSelector) {
    let cur = el;
    while (cur && cur.parentElement && isEmptyElement(cur) && !(cur.matches && cur.matches(stopSelector))) {
      const parent = cur.parentElement;
      cur.remove();
      cur = parent;
    }
  }
  function replayPageCleanup(element, payload, candidates) {
    const pageCleanup = payload && payload.template && payload.template.pageCleanup;
    if (!pageCleanup || typeof pageCleanup !== "object") return;
    const key = findPageKey(Object.keys(pageCleanup), candidates);
    const selectors = key ? pageCleanup[key] : null;
    if (!Array.isArray(selectors)) return;
    selectors.forEach((entry) => {
      const sel = typeof entry === "string" ? entry : entry && (entry.selector || entry.rule);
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
      removeAll(element, sel, (el) => !el.closest(CONTENT_SECTION) && !el.querySelector(CONTENT_SECTION));
    });
  }
  function removeChrome(element, document) {
    const outsideContent = (el) => !inBlock(el) && !el.closest(CONTENT_SECTION);
    removeAll(element, "main > div.mb-20", (el) => !inBlock(el));
    removeAll(element, 'header, nav, [role="banner"], [role="navigation"]', outsideContent);
    removeAll(element, 'body > main > footer, main > footer, footer, [role="contentinfo"]', outsideContent);
    removeAll(element, '[data-slot="dialog-overlay"], [data-slot="dialog-content"], [data-slot="dialog-portal"]', (el) => !inBlock(el));
    removeAll(element, '[role="dialog"], [role="alertdialog"], [aria-modal="true"]', (el) => !inBlock(el) && (/(Vem|Mudar) pro Agibank/i.test(el.textContent || "") || !el.closest(CONTENT_SECTION)));
    removeAll(element, 'section[data-slice-type="popup_notification"]', (el) => !inBlock(el));
    removeAll(element, '#privacytools-banner-consent, #dp_content_preference, [id^="privacytools"]');
    removeAll(element, "div.hide-captcha", (el) => !el.querySelector("section, table, h1, h2, h3, h4, h5, h6, p, ul, ol, img, hr"));
    removeAll(element, '.grecaptcha-badge, #byRemovePortal, [id^="batBeacon"], next-route-announcer');
    removeAll(element, "#whatsapp-float-button");
    removeAll(element, "iframe", (el) => {
      if (inBlock(el)) return false;
      const src = el.getAttribute("src") || "";
      const style = el.getAttribute("style") || "";
      const hidden = el.getAttribute("width") === "0" || el.getAttribute("height") === "0" || /display:\s*none|visibility:\s*hidden/i.test(style) || el.getAttribute("aria-hidden") === "true";
      return !src || /^about:/i.test(src) || TRACKING_SRC.test(src) || hidden || !el.closest(CONTENT_SECTION);
    });
    removeAll(element, "img", (el) => {
      const src = el.getAttribute("src") || "";
      const w = el.getAttribute("width");
      const h = el.getAttribute("height");
      const tiny = (w === "1" || w === "0") && (h === "1" || h === "0");
      return tiny || /(doubleclick\.net|facebook\.com\/tr|bat\.bing|google-analytics|googleadservices)/i.test(src);
    });
    removeAll(element, "script, style, noscript, link, template, meta[http-equiv], object, embed");
    const body = element.ownerDocument ? element.ownerDocument.body : document && document.body;
    if (body && body.querySelector(":scope > main")) {
      Array.from(body.children).forEach((child) => {
        if (child.tagName === "MAIN" || child.querySelector("main")) return;
        child.remove();
      });
    }
    safeQueryAll(element, "#carrousel-container button").forEach((btn) => {
      if (btn.closest("#carrousel-container > div.overflow-hidden")) return;
      const parent = btn.parentElement;
      btn.remove();
      removeIfEmptyUpTo(parent, "#carrousel-container");
    });
    removeAll(element, 'button[aria-label="Anterior"], button[aria-label="Pr\xF3ximo"]', (el) => !inBlock(el) && !el.closest(".overflow-hidden"));
    safeQueryAll(element, 'a[href="#more-products"], button[aria-controls="more-products"], #more-products > div:first-child > a, #more-products button').forEach((el) => {
      const isToggle = el.getAttribute("href") === "#more-products" || el.getAttribute("aria-controls") === "more-products" || /^ver (mais|menos) produtos$/i.test((el.textContent || "").trim());
      if (!isToggle) return;
      const parent = el.parentElement;
      el.remove();
      removeIfEmptyUpTo(parent, "#more-products");
    });
    safeQueryAll(element, "a, button").forEach((el) => {
      if (inBlock(el)) return;
      if (/^ver (mais|menos) produtos$/i.test((el.textContent || "").trim())) {
        const href = el.getAttribute("href") || "";
        if (el.tagName === "BUTTON" || href.startsWith("#")) el.remove();
      }
    });
    safeQueryAll(element, "[data-nscript], [data-precedence], [nonce]").forEach((el) => {
      el.removeAttribute("data-nscript");
      el.removeAttribute("data-precedence");
      el.removeAttribute("nonce");
    });
  }
  function relativizeLinks(element) {
    safeQueryAll(element, "a[href]").forEach((a) => {
      const href = (a.getAttribute("href") || "").trim();
      if (!/^(https?:)?\/\//i.test(href)) return;
      let url;
      try {
        url = new URL(href, "https://agibank.com.br/");
      } catch (e) {
        return;
      }
      if (!SITE_HOSTS.includes(url.hostname.toLowerCase())) return;
      if (DOWNLOAD_EXT.test(url.pathname)) return;
      Array.from(url.searchParams.keys()).forEach((k) => {
        if (TRACKING_PARAM.test(k)) url.searchParams.delete(k);
      });
      const search = url.searchParams.toString();
      const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
      a.setAttribute("href", `${path}${search ? `?${search}` : ""}${url.hash}`);
    });
  }
  function markButtons(element, document) {
    safeQueryAll(element, 'a[data-testid="link-cta"], a[class*="trapezoid"], #more-products a[href]:not([href^="#"]), a.button[href]').forEach((a) => {
      if (inBlock(a) || !a.textContent.trim() || a.closest("strong, em")) return;
      safeQueryAll(a, "button").forEach((b) => b.replaceWith(...Array.from(b.childNodes)));
      safeQueryAll(a, "div").forEach((d) => {
        if (isEmptyElement(d) && !d.querySelector("svg")) d.remove();
      });
      const cls = a.getAttribute("class") || "";
      const style = (a.getAttribute("style") || "").toLowerCase();
      const lime = /(^|\s)bg-success-100(\s|$)/.test(cls) || style.includes("#77df40");
      const light = !lime && /(^|\s)bg-white(\s|$)/.test(cls);
      let wrap = document.createElement(light ? "em" : "strong");
      if (lime) {
        const em = document.createElement("em");
        wrap.append(em);
      }
      a.replaceWith(wrap);
      (wrap.querySelector("em") || wrap).append(a);
      const p = wrap.parentElement && wrap.parentElement.tagName === "P" ? wrap.parentElement : null;
      if (!p) {
        const np = document.createElement("p");
        wrap.replaceWith(np);
        np.append(wrap);
        wrap = np;
      }
    });
  }
  function flightText(document) {
    const fromScripts = [...document.querySelectorAll("script")].map((s) => {
      const parts = [];
      const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
      let m = re.exec(s.textContent || "");
      while (m) {
        try {
          parts.push(JSON.parse(m[1]));
        } catch (e) {
        }
        m = re.exec(s.textContent || "");
      }
      return parts.join("");
    }).join("");
    if (fromScripts.includes('"slice_type"')) return fromScripts;
    const win = document.defaultView;
    const chunks = win && Array.isArray(win.__next_f) ? win.__next_f : [];
    return chunks.map((c) => typeof c[1] === "string" ? c[1] : "").join("");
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
            if (ch === "\\") i += 1;
            else if (ch === '"') inStr = false;
          } else if (ch === '"') inStr = true;
          else if (ch === "[" || ch === "{") depth += 1;
          else if (ch === "]" || ch === "}") {
            depth -= 1;
            if (depth === 0) break;
          }
        }
        try {
          out.push(JSON.parse(text.slice(start + '"cards":'.length, i + 1)));
        } catch (e) {
          out.push(null);
        }
      } else out.push(null);
      at = text.indexOf(marker, at + marker.length);
    }
    return out;
  }
  function richText(value) {
    return Array.isArray(value) ? value.map((v) => v && v.text).filter(Boolean).join(" ") : "";
  }
  var CARD_TITLE_ICON = {
    "Empr\xE9stimo Consignado": "agi-82f50454",
    "Cr\xE9dito do Trabalhador": "agi-c949172c",
    "Empr\xE9stimo Pessoal": "agi-51cc70d6",
    "Empr\xE9stimo FGTS": "agi-b505826c",
    "Conta Corrente": "agi-54f77564"
  };
  function hydrateLazyCards(element, document) {
    const sections = [...element.querySelectorAll('section[data-slice-type="cards_produtos"]')];
    if (!sections.some((s) => s.querySelector(".animate-pulse"))) return;
    const text = flightText(document);
    let all = sliceCards(text, "cards_produtos");
    if (!all.some(Array.isArray)) all = sliceCards(text.replace(/\\\\/g, "\0").replace(/\\"/g, '"').replace(/\u0000/g, "\\"), "cards_produtos");
    sections.forEach((section, n) => {
      const skeletons = [...section.querySelectorAll(".animate-pulse")];
      const cards = all[n];
      if (!skeletons.length || !Array.isArray(cards) || !cards.length) return;
      const holder = skeletons[0].parentElement;
      skeletons.forEach((s) => s.remove());
      cards.forEach((card, i) => {
        const el = document.createElement("div");
        el.setAttribute("data-testid", `cards_produtos-card-${i}`);
        const h3 = document.createElement("h3");
        h3.textContent = richText(card.name);
        const icon = CARD_TITLE_ICON[h3.textContent.trim()];
        if (icon) el.setAttribute("data-agi-icon", icon);
        el.append(h3);
        const desc = richText(card.description);
        if (desc) {
          const p = document.createElement("p");
          p.textContent = desc;
          el.append(p);
        }
        if (card.link && card.link.url) {
          const a = document.createElement("a");
          a.href = card.link.url;
          a.textContent = card.link.text || "Saiba mais";
          el.append(a);
        }
        holder.append(el);
      });
    });
  }
  function markSlideLinks(element) {
    safeQueryAll(element, 'section[data-slice-type="banner_carousel"] figure').forEach((fig) => {
      const overlay = safeQueryAll(fig, "figcaption a[href]").find((a) => /(^|\s)absolute(\s|$)/.test(a.getAttribute("class") || "") && !(a.textContent || "").trim());
      if (overlay) fig.setAttribute("data-slide-href", overlay.getAttribute("href"));
    });
  }
  function keepOnlyBlocksOffSite(element, document) {
    const doc = element.ownerDocument || document;
    if (!doc || element !== doc.body || element.querySelector("main")) return;
    const kept = safeQueryAll(element, "table, hr[data-excat-section-id], div[data-excat-section-end]").filter((el) => !(el.parentElement && el.parentElement.closest("table")));
    if (!kept.some((el) => el.tagName === "TABLE")) return;
    element.replaceChildren(...kept);
    if (doc.head) {
      removeAll(doc.head, 'meta[name="description" i], meta[property^="og:"], meta[name^="twitter:"], meta[itemprop]');
    }
  }
  function embedsToLinks(element, document) {
    safeQueryAll(element, 'section[data-slice-type="embed_script"] embed[src]').forEach((embed) => {
      const src = (embed.getAttribute("src") || "").trim();
      if (!/^https?:\/\//i.test(src)) return;
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.setAttribute("href", src);
      a.textContent = src;
      p.append(a);
      embed.replaceWith(p);
    });
  }
  function titleBarToSection(element, document) {
    safeQueryAll(element, "main > header").forEach((header) => {
      if (!header.querySelector("h1") || header.querySelector("nav, a, img, svg, button, input")) return;
      const section = document.createElement("section");
      section.setAttribute("data-agi-title-bar", "");
      section.append(...Array.from(header.childNodes));
      header.replaceWith(section);
    });
  }
  function transform(hookName, element, payload) {
    const document = payload && payload.document || element.ownerDocument;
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

  // tools/importer/transformers/agibank-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  var START = "data-excat-section-id";
  var END = "data-excat-section-end";
  var FIRST = "data-excat-section-first";
  var STYLE = "data-excat-section-style";
  function safeQueryAll2(root, selector) {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (e) {
      return [];
    }
  }
  function matchSection(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (const sel of selectors) {
      if (!sel) continue;
      const found = safeQueryAll2(root, sel);
      if (found.length) return found;
    }
    return [];
  }
  function docOrder(a, b) {
    if (a === b) return 0;
    return a.compareDocumentPosition(b) & 4 ? -1 : 1;
  }
  function resolveOccurrences(root, sections) {
    const claims = /* @__PURE__ */ new Map();
    sections.forEach((section, index) => {
      if (!section || !section.id) return;
      const els = matchSection(root, section);
      els.forEach((el) => {
        const prev = claims.get(el);
        if (!prev || els.length < prev.count) claims.set(el, { section, count: els.length, index });
      });
    });
    const all = Array.from(claims.keys()).sort(docOrder);
    const kept = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
    return kept.map((el) => ({ el, section: claims.get(el).section }));
  }
  function createSectionMetadata(document, style) {
    return WebImporter.Blocks.createBlock(document, {
      name: "Section Metadata",
      cells: { style }
    });
  }
  function transform2(hookName, element, payload) {
    const sections = payload && payload.template && payload.template.sections;
    if (!Array.isArray(sections) || !sections.length) return;
    if (sections.length < 2 && !sections[0].style) return;
    const document = payload && payload.document || element.ownerDocument;
    if (hookName === TransformHook2.beforeTransform) {
      const occurrences = resolveOccurrences(element, sections);
      occurrences.forEach(({ el, section }, i) => {
        if (!el.parentNode) return;
        const hr = document.createElement("hr");
        hr.setAttribute(START, section.id);
        if (section.style) hr.setAttribute(STYLE, section.style);
        if (i === 0) hr.setAttribute(FIRST, "true");
        el.parentNode.insertBefore(hr, el);
        const end = document.createElement("div");
        end.setAttribute(END, section.id);
        el.parentNode.insertBefore(end, el.nextSibling);
      });
    }
    if (hookName === TransformHook2.afterTransform) {
      const breaks = safeQueryAll2(element, `hr[${START}]`);
      const ends = safeQueryAll2(element, `div[${END}]`);
      breaks.forEach((hr, i) => {
        const style = hr.getAttribute(STYLE);
        if (!style) return;
        const id = hr.getAttribute(START);
        const nextBreak = breaks[i + 1] || null;
        const end = ends.find((e) => e.isConnected !== false && e.parentNode && e.getAttribute(END) === id && docOrder(hr, e) < 0 && (!nextBreak || docOrder(e, nextBreak) < 0));
        const meta = createSectionMetadata(document, style);
        if (end) {
          end.parentNode.insertBefore(meta, end);
        } else if (nextBreak && nextBreak.parentNode) {
          nextBreak.parentNode.insertBefore(meta, nextBreak);
        } else if (hr.parentNode) {
          hr.parentNode.appendChild(meta);
        }
      });
      ends.forEach((e) => {
        if (e.parentNode) e.remove();
      });
      breaks.forEach((hr) => {
        if (!hr.parentNode) return;
        if (hr.hasAttribute(FIRST)) {
          hr.remove();
          return;
        }
        hr.removeAttribute(START);
        hr.removeAttribute(STYLE);
      });
    }
  }

  // tools/importer/import-product-landing.js
  var PAGE_TEMPLATE = {
    "name": "product-landing",
    "urls": [
      "https://agibank.com.br/beneficio-inss",
      "https://agibank.com.br/conta-corrente",
      "https://agibank.com.br/emprestimo-fgts",
      "https://agibank.com.br/seguros",
      "https://agibank.com.br/cartoes",
      "https://agibank.com.br/pix",
      "https://agibank.com.br/emprestimo-pessoal",
      "https://agibank.com.br/emprestimo"
    ],
    "description": "Product landing page: hero banner, product cards, benefit tiles or steps, FAQ accordion, CTA banner, digital/physical promo and related-product cards",
    "blocks": [
      {
        "name": "hero-banner",
        "instances": [
          'main > section[data-slice-type="banner_hero"]'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/emprestimo-fgts": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/seguros": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
          ]
        }
      },
      {
        "name": "columns-media",
        "instances": [
          'main > section[data-slice-type="intro_cta_with_image"]'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.py-8.bg-white"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section.py-8.bg-white"
          ],
          "https://agibank.com.br/seguros": [
            "body > main > section.py-8.bg-white"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section.py-8.bg-white"
          ]
        }
      },
      {
        "name": "carousel-products",
        "instances": [
          "#carrousel-container > div.overflow-hidden"
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "#carrousel-container > div.overflow-hidden"
          ],
          "https://agibank.com.br/emprestimo-fgts": [
            "#carrousel-container > div.overflow-hidden"
          ],
          "https://agibank.com.br/cartoes": [
            "#carrousel-container > div.overflow-hidden"
          ],
          "https://agibank.com.br/emprestimo": [
            "#carrousel-container > div.overflow-hidden"
          ]
        }
      },
      {
        "name": "cards-product",
        "instances": [
          'main > section[data-slice-type="vantagens"] > div > div.mx-4.flex.h-auto.w-auto.flex-col',
          'main > section[data-slice-type="cards_produtos"] > div > div.flex.h-auto.w-auto.flex-col.text-white',
          'main > section[data-slice-type="feature_cards_carousel"]:has(> div > #carrousel-container > div > div.flex-wrap)'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(11) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section:nth-child(3) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(6) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(10) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/emprestimo-fgts": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section.mt-6.flex.flex-col.items-center.justify-center.md\\:mb-4 > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/seguros": [
            "body > main > section.mt-6.flex.flex-col.items-center.justify-center.py-10.md\\:mt-10",
            "body > main > section:nth-child(5) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(7) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(10) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(11) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
            "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
          ]
        }
      },
      {
        "name": "columns-comparison",
        "instances": [
          'main > section[data-slice-type="comparison_cards"] > div > div.mt-16.flex.flex-wrap'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.flex.flex-col.items-center.p-6 > div > div.mt-16.flex.min-h-\\[356px\\].flex-wrap.items-stretch.justify-center.gap-2.md\\:min-h-\\[296px\\].md\\:flex-row"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section.flex.flex-col.items-center.p-6 > div > div.mt-16.flex.min-h-\\[356px\\].flex-wrap.items-stretch.justify-center.gap-2.md\\:min-h-\\[296px\\].md\\:flex-row"
          ]
        }
      },
      {
        "name": "cards-steps",
        "instances": [
          'main > section[data-slice-type="benefit_cards"] > div > div > div.mt-3.flex.flex-col'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
          ],
          "https://agibank.com.br/emprestimo-fgts": [
            "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
          ]
        }
      },
      {
        "name": "faq-accordion",
        "instances": [
          'main > section[data-slice-type="faq"] > div.mx-auto.max-w-\\[768px\\]'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
          ]
        }
      },
      {
        "name": "cta-banner",
        "instances": [
          'main > section[data-slice-type="media_left_cta"]'
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section:nth-child(9)"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section:nth-child(8)"
          ],
          "https://agibank.com.br/seguros": [
            "body > main > section:nth-child(8)"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section:nth-child(9)"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section:nth-child(7)"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section:nth-child(7)"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section:nth-child(7)"
          ]
        }
      },
      {
        "name": "columns-promo",
        "instances": [
          "main > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2)"
        ],
        "pageInstances": {
          "https://agibank.com.br/beneficio-inss": [
            "body > main > section:nth-child(10)"
          ],
          "https://agibank.com.br/conta-corrente": [
            "body > main > section:nth-child(9)"
          ],
          "https://agibank.com.br/emprestimo-fgts": [
            "body > main > section:nth-child(8)"
          ],
          "https://agibank.com.br/seguros": [
            "body > main > section:nth-child(9)"
          ],
          "https://agibank.com.br/cartoes": [
            "body > main > section:nth-child(10)"
          ],
          "https://agibank.com.br/pix": [
            "body > main > section:nth-child(8)"
          ],
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section:nth-child(8)"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section:nth-child(8)"
          ]
        }
      },
      {
        "name": "fgts-calculator",
        "instances": [
          'main > section[data-slice-type="fgts_simulate"] > div.flex.w-full.flex-col.gap-16'
        ],
        "pageInstances": {
          "https://agibank.com.br/emprestimo-fgts": [
            "body > main > section.relative.mt-6.flex.max-w-screen-web.flex-col.items-center.gap-4.justify-self-center > div.flex.w-full.flex-col.justify-center.gap-16.md\\:flex-row"
          ]
        }
      },
      {
        "name": "cta-band",
        "instances": [
          'main > section[data-slice-type="callout_with_button"]:has(> article > div > a)'
        ],
        "pageInstances": {
          "https://agibank.com.br/seguros": [
            "body > main > section.flex.items-center.justify-center.bg-\\[\\#7CE045\\]"
          ]
        }
      },
      {
        "name": "lead-form",
        "instances": [
          'main > section[data-slice-type="form_relacional"] > section > div.w-full.max-w-\\[1400px\\]'
        ],
        "pageInstances": {
          "https://agibank.com.br/emprestimo-pessoal": [
            "body > main > section:nth-child(3) > section > div.w-full.max-w-\\[1400px\\]"
          ],
          "https://agibank.com.br/emprestimo": [
            "body > main > section:nth-child(3) > section > div.w-full.max-w-\\[1400px\\]"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "hero",
        "name": "Hero banner",
        "selector": [
          'main > section[data-slice-type="banner_hero"]'
        ],
        "style": "brand-blue",
        "blocks": [
          "hero-banner"
        ],
        "defaultContent": []
      },
      {
        "id": "intro",
        "name": "Intro text with CTA",
        "selector": [
          'main > section[data-slice-type="what_is"]'
        ],
        "style": "centered",
        "blocks": [],
        "defaultContent": [
          'main > section[data-slice-type="what_is"] > div > div',
          'main > section[data-slice-type="what_is"] > div > a'
        ]
      },
      {
        "id": "fgts-simulator",
        "name": "FGTS simulator",
        "selector": [
          'main > section[data-slice-type="fgts_simulate"]'
        ],
        "style": null,
        "blocks": [
          "fgts-calculator"
        ],
        "defaultContent": [
          'main > section[data-slice-type="fgts_simulate"] > div.mb-8'
        ]
      },
      {
        "id": "loan-lead-form",
        "name": "Loan lead form",
        "selector": [
          'main > section[data-slice-type="form_relacional"]'
        ],
        "style": null,
        "blocks": [
          "lead-form"
        ],
        "defaultContent": [
          'main > section[data-slice-type="form_relacional"] > section > div.mb-\\[60px\\]'
        ]
      },
      {
        "id": "media-text",
        "name": "Text and image panel",
        "selector": [
          'main > section[data-slice-type="intro_cta_with_image"]'
        ],
        "style": null,
        "blocks": [
          "columns-media"
        ],
        "defaultContent": []
      },
      {
        "id": "product-carousel",
        "name": "Product carousel or product grid",
        "selector": [
          'main > section[data-slice-type="feature_cards_carousel"]'
        ],
        "style": null,
        "blocks": [
          "carousel-products",
          "cards-product"
        ],
        "defaultContent": []
      },
      {
        "id": "benefit-cards",
        "name": "Benefit or product cards",
        "selector": [
          'main > section[data-slice-type="vantagens"]'
        ],
        "style": null,
        "blocks": [
          "cards-product"
        ],
        "defaultContent": [
          'main > section[data-slice-type="vantagens"] > div > div.mb-5',
          'main > section[data-slice-type="vantagens"] > div > div.flex.w-full.max-w-\\[1400px\\].items-center.justify-center'
        ]
      },
      {
        "id": "benefit-cards-2",
        "name": "Second benefit or product cards",
        "selector": [
          'main > section[data-slice-type="vantagens"] ~ section[data-slice-type="vantagens"]'
        ],
        "style": null,
        "blocks": [
          "cards-product"
        ],
        "defaultContent": []
      },
      {
        "id": "comparison",
        "name": "Credit comparison",
        "selector": [
          'main > section[data-slice-type="comparison_cards"]'
        ],
        "style": null,
        "blocks": [
          "columns-comparison"
        ],
        "defaultContent": [
          'main > section[data-slice-type="comparison_cards"] > div > div.flex.flex-col.items-center.justify-center.gap-6.text-center'
        ]
      },
      {
        "id": "steps",
        "name": "How-to steps",
        "selector": [
          'main > section[data-slice-type="benefit_cards"]'
        ],
        "style": "light-grey",
        "blocks": [
          "cards-steps"
        ],
        "defaultContent": [
          'main > section[data-slice-type="benefit_cards"] > div > div > h2',
          'main > section[data-slice-type="benefit_cards"] > div > div > div.mt-3.text-center'
        ]
      },
      {
        "id": "green-band",
        "name": "Green promo band",
        "selector": [
          'main > section[data-slice-type="callout_with_button"]'
        ],
        "style": "lime-green",
        "blocks": [
          "cta-band"
        ],
        "defaultContent": [
          'main > section[data-slice-type="callout_with_button"]:not(:has(> article > div > a)) > article > div.text-left > div'
        ]
      },
      {
        "id": "faq",
        "name": "FAQ",
        "selector": [
          'main > section[data-slice-type="faq"]'
        ],
        "style": null,
        "blocks": [
          "faq-accordion"
        ],
        "defaultContent": [
          'main > section[data-slice-type="faq"] > div.text-center.text-primary-100 > div',
          'main > section[data-slice-type="faq"] > div.h-fill',
          'main > section[data-slice-type="faq"] > div.content-center.text-center:not(.h-fill) > div'
        ]
      },
      {
        "id": "cta-banner",
        "name": "CTA banner",
        "selector": [
          'main > section[data-slice-type="media_left_cta"]'
        ],
        "style": null,
        "blocks": [
          "cta-banner"
        ],
        "defaultContent": []
      },
      {
        "id": "app-promo",
        "name": "Digital and physical promo",
        "selector": [
          "main > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2)"
        ],
        "style": null,
        "blocks": [
          "columns-promo"
        ],
        "defaultContent": []
      },
      {
        "id": "related-products",
        "name": "Other products",
        "selector": [
          'main > section[data-slice-type="cards_produtos"]'
        ],
        "style": null,
        "blocks": [
          "cards-product"
        ],
        "defaultContent": [
          'main > section[data-slice-type="cards_produtos"] > div > div.mb-5'
        ]
      },
      {
        "id": "product-disclaimer",
        "name": "Additional product information",
        "selector": [
          'main > section[data-slice-type="informacao_adicional_do_produto"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          'main > section[data-slice-type="informacao_adicional_do_produto"] > div > div > div'
        ]
      }
    ],
    "pageCleanup": {
      "https://agibank.com.br/beneficio-inss": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/conta-corrente": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/emprestimo-fgts": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/seguros": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/pix": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/emprestimo-pessoal": [
        "#privacytools-banner-consent"
      ],
      "https://agibank.com.br/emprestimo": [
        "#privacytools-banner-consent"
      ]
    }
  };
  var parsers = {
    "hero-banner": parse,
    "columns-media": parse2,
    "carousel-products": parse3,
    "cards-product": parse4,
    "columns-comparison": parse5,
    "cards-steps": parse6,
    "faq-accordion": parse7,
    "cta-banner": parse8,
    "columns-promo": parse9,
    "fgts-calculator": parse10,
    "cta-band": parse11,
    "lead-form": parse12
  };
  PAGE_TEMPLATE.blocks.forEach((b) => {
    if (!parsers[b.name]) throw new Error(`Missing parser for block "${b.name}"`);
  });
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var transformers = [transform, ...lateTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_product_landing_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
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
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_product_landing_exports);
})();
