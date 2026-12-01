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

  // tools/importer/import-product-detail.js
  var import_product_detail_exports = {};
  __export(import_product_detail_exports, {
    default: () => import_product_detail_default
  });

  // tools/importer/parsers/accordion.js
  function parse(element, { document }) {
    const cells = [];
    const panels = [...element.querySelectorAll(".panel")].filter((panel) => !panel.classList.contains("panel-collapse-more"));
    panels.forEach((panel) => {
      var _a;
      const titleEl = panel.querySelector(".panel-heading__title-image--texaco") || panel.querySelector(".panel-title");
      const title = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : "";
      const body = panel.querySelector(".panel-body");
      if (!title && (!body || !body.textContent.trim())) return;
      const content = [];
      if (body) {
        body.querySelectorAll("center").forEach((c) => c.replaceWith(...c.childNodes));
        body.querySelectorAll("table").forEach((table) => {
          const list = document.createElement("ul");
          table.querySelectorAll("tr").forEach((tr) => {
            const texts = [...tr.querySelectorAll("th, td")].map((cell) => {
              cell.querySelectorAll("br").forEach((br) => br.replaceWith(", "));
              return cell.textContent.replace(/\s+/g, " ").replace(/(,\s*)+$/, "").trim();
            }).filter(Boolean);
            if (!texts.length) return;
            const li = document.createElement("li");
            li.textContent = texts.length > 1 ? `${texts[0]}: ${texts.slice(1).join(", ")}` : texts[0];
            list.append(li);
          });
          table.replaceWith(list);
        });
        const inner = [...body.querySelectorAll(".richtext__container > div")];
        const sources = inner.length ? inner : [body];
        sources.forEach((src) => {
          [...src.childNodes].forEach((node) => {
            if (node.nodeType === 3 && !node.textContent.trim()) return;
            content.push(node);
          });
        });
      }
      const label = [];
      const iconSrc = (_a = panel.querySelector(".panel__panel-title-image img")) == null ? void 0 : _a.getAttribute("src");
      if (iconSrc) {
        const icon = document.createElement("img");
        icon.src = iconSrc;
        icon.alt = "";
        label.push(icon);
      }
      if (title) {
        const p = document.createElement("p");
        p.textContent = title;
        label.push(p);
      }
      cells.push([label.length ? label : title, content.length ? content : ""]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-icon-links.js
  var SOURCE_ORIGIN = "https://se.texacolubricants.com";
  function absUrl(url) {
    try {
      return new URL(url, SOURCE_ORIGIN).href;
    } catch (e) {
      return url;
    }
  }
  function parse2(element, { document }) {
    const isCompact = element.matches(".contact-tiles-component__tiles--texaco") || !!element.querySelector(".contact-tiles-component__tile--msdspds-texaco");
    const tiles = [...element.querySelectorAll(".contact-tiles-component__tile")];
    const cells = [];
    tiles.forEach((tile, idx) => {
      const content = tile.querySelector(".content") || tile;
      const link = content.matches("a[href]") ? content : content.querySelector("a[href]");
      const titleEl = tile.querySelector(".contact-tiles-component__tile__title");
      const title = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : "";
      const descEl = tile.querySelector(".contact-tiles-component__tile__description");
      const desc = descEl ? descEl.textContent.replace(/\s+/g, " ").trim() : "";
      const srcImg = tile.querySelector("img");
      if (!title && !srcImg) return;
      let imageCell = "";
      if (srcImg && srcImg.getAttribute("src")) {
        const img = document.createElement("img");
        img.src = absUrl(srcImg.getAttribute("src"));
        img.alt = srcImg.getAttribute("alt") || "";
        imageCell = img;
      }
      const body = [];
      if (title) {
        const heading = document.createElement("h3");
        if (link) {
          const a = document.createElement("a");
          a.href = absUrl(link.getAttribute("href"));
          a.textContent = title;
          heading.append(a);
        } else {
          heading.textContent = title;
        }
        body.push(heading);
      }
      if (desc) {
        const p = document.createElement("p");
        p.textContent = desc;
        body.push(p);
      }
      cells.push([imageCell, body.length ? body : ""]);
      const hasDivider = content.classList && content.classList.contains("border-right");
      if (isCompact && hasDivider && idx < tiles.length - 1) {
        cells.push(["---"]);
      }
    });
    const name = isCompact ? "cards-icon-links (compact)" : "cards-icon-links";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-equipment-types.js
  function parse3(element, { document }) {
    const cells = [];
    const seen = /* @__PURE__ */ new Set();
    const items = [...element.querySelectorAll(".item")].filter((item) => !item.closest(".slick-cloned"));
    items.forEach((item) => {
      const descEl = item.querySelector(".slider-item-description");
      const caption = (descEl ? descEl.textContent : item.getAttribute("data-text") || "").replace(/\s+/g, " ").trim();
      const key = (item.getAttribute("data-text") || caption).trim();
      if (!key || seen.has(key)) return;
      seen.add(key);
      const srcImg = item.querySelector("img");
      let imageCell = "";
      if (srcImg && srcImg.getAttribute("src")) {
        const img = document.createElement("img");
        img.src = new URL(srcImg.getAttribute("src"), "https://se.texacolubricants.com").href;
        img.alt = srcImg.getAttribute("alt") || caption;
        imageCell = img;
      }
      const link = item.querySelector("a[href]");
      let captionCell = caption;
      if (link) {
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = caption;
        captionCell = a;
      }
      cells.push([imageCell, captionCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-equipment-types", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-subnav.js
  function buildTexacoRow(element, document) {
    const nav = element.matches("nav.navbar") ? element : element.querySelector("nav.navbar");
    if (!nav || !nav.querySelector("ul.nav-items")) return null;
    const row = [];
    const titleEl = nav.querySelector(".navbar-title .navbar-text, .navbar-title");
    const title = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : "";
    if (title) {
      const strong = document.createElement("strong");
      strong.textContent = title;
      row.push(strong);
    }
    nav.querySelectorAll("ul.nav-items > li a[href]").forEach((link) => {
      const text = link.textContent.replace(/\s+/g, " ").trim();
      if (!text) return;
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = text;
      row.push(a);
    });
    return row;
  }
  function parse4(element, { document }) {
    const texacoRow = buildTexacoRow(element, document);
    if (texacoRow) {
      if (texacoRow.length === 0) {
        element.replaceWith(...element.childNodes);
        return;
      }
      const texacoBlock = WebImporter.Blocks.createBlock(document, {
        name: "columns-subnav",
        cells: [texacoRow]
      });
      element.replaceWith(texacoBlock);
      return;
    }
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

  // tools/importer/transformers/texaco-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  var MAIN_SELECTOR = "#main-content";
  var CATALOG_LISTED_PAGE_COUNT = 187;
  var CATALOG_RULES = [
    { rule: 'body [class*="modal"]:not(nav *)', type: "popup", pages: 187 }
  ];
  var PAGE_RULES = {};
  function normalizeUrl(raw) {
    if (!raw || typeof raw !== "string") return null;
    try {
      const u = new URL(raw);
      const path = u.pathname.replace(/\/+$/, "") || "/";
      return { full: `${u.host.toLowerCase()}${path}`, path };
    } catch (e) {
      return null;
    }
  }
  function getPageUrl(payload, document) {
    const candidates = [
      payload && payload.params && payload.params.originalURL,
      payload && payload.url,
      document && document.location && document.location.href
    ];
    for (const c of candidates) {
      const n = normalizeUrl(c);
      if (n && n.path !== "/" && !/^about:/.test(c)) return n;
    }
    for (const c of candidates) {
      const n = normalizeUrl(c);
      if (n) return n;
    }
    return null;
  }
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
  function queryRule(root, selector) {
    const direct = safeQueryAll(root, selector);
    if (direct) return direct;
    const notNav = /:not\(\s*nav\s+\*\s*\)/g;
    if (notNav.test(selector)) {
      const base = safeQueryAll(root, selector.replace(notNav, ""));
      if (base) return base.filter((el) => !(el.parentElement && el.parentElement.closest("nav")));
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
      return Array.isArray(listed) && listed.some((entry) => entry.rule === r.rule);
    });
  }
  function transform(hookName, element, payload) {
    const document = element.ownerDocument || payload && payload.document;
    if (hookName === TransformHook.beforeTransform) {
      const page = getPageUrl(payload, document);
      const pageCleanup = payload && payload.template && payload.template.pageCleanup;
      const selectors = findPageEntry(pageCleanup, page);
      if (Array.isArray(selectors)) {
        selectors.forEach((sel) => {
          const matches = safeQueryAll(element, sel);
          if (matches && matches.length === 1) matches[0].remove();
        });
      }
      const main = element.querySelector(MAIN_SELECTOR);
      rulesForPage(PAGE_RULES, page).forEach((r) => {
        queryRule(element, r.rule).forEach((el) => {
          if (isOutsideMain(el, main)) el.remove();
        });
      });
    }
    if (hookName === TransformHook.afterTransform) {
      element.querySelectorAll(".pdp-header__block__product-summary").forEach((summary) => {
        if (summary.querySelector("p, div, ul, ol, table, h1, h2, h3, h4, h5, h6")) return;
        const p = element.ownerDocument.createElement("p");
        p.append(...summary.childNodes);
        summary.append(p);
      });
      element.querySelectorAll('[id^="batBeacon"], img[src*="bat.bing.com"], img[src*="facebook.com/tr"], img[src*="doubleclick.net"]').forEach((el) => {
        const holder = el.closest("p");
        el.remove();
        if (holder && !holder.textContent.trim() && !holder.querySelector("img, picture, a")) holder.remove();
      });
      element.querySelectorAll("a[href]").forEach((a) => {
        let url;
        try {
          url = new URL(a.getAttribute("href"), "https://se.texacolubricants.com/");
        } catch (e) {
          return;
        }
        if (url.hostname !== "se.texacolubricants.com" || !url.pathname.startsWith("/sv_se/")) return;
        const path = url.pathname.replace(/\.html?$/, "").replace(/\/$/, "").toLowerCase().replace(/_/g, "-");
        a.setAttribute("href", `${path}${url.hash}`);
      });
      element.querySelectorAll(".contact-tiles-component__title").forEach((title) => {
        const text = title.textContent.replace(/\s+/g, " ").trim();
        if (!text) return;
        const h2 = element.ownerDocument.createElement("h2");
        h2.textContent = text;
        title.replaceWith(h2);
      });
      removeOutsideMain(element, [
        ".utility-nav",
        ".header-component",
        "header.navbar-header",
        "header",
        ".footer",
        "footer",
        ".social-sharing__container",
        ".social-sharing__item",
        "#contactUs",
        ".social-sharing__contactUs",
        ".contact-us-button",
        ".backtotop",
        'div[tabindex="0"]:empty',
        // modals / cookie and consent banners
        "#country-modal",
        "#search-modal",
        ".modal",
        "#onetrust-consent-sdk",
        "#onetrust-banner-sdk",
        ".optanon-alert-box-wrapper",
        "#truste-consent-track",
        ".cookie-banner",
        ".cookie-consent",
        '[id*="cookie-banner"]',
        '[class*="cookie-notice"]',
        // tracking pixels sitting at body level
        'img[width="1"][height="1"]',
        "iframe"
      ]);
      element.querySelectorAll("iframe").forEach((iframe) => {
        const src = iframe.getAttribute("src") || "";
        if (/googletagmanager|doubleclick|adnxs|facebook\.com\/tr|bat\.bing|demdex|everesttech|analytics/i.test(src) || iframe.getAttribute("width") === "1" && iframe.getAttribute("height") === "1" || src === "") {
          iframe.remove();
        }
      });
      WebImporter.DOMUtils.remove(element, ["script", "style", "noscript", "link"]);
    }
  }

  // tools/importer/transformers/texaco-sections.js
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
            const hrs = [...element.querySelectorAll("hr")];
            const next = hrs[hrs.indexOf(marker) + 1];
            if (next) next.before(meta);
            else element.append(meta);
          }
        }
        if (marker) {
          if (i === 0) marker.remove();
          else marker.removeAttribute(MARKER);
        }
      }
    }
  }

  // tools/importer/import-product-detail.js
  var PAGE_TEMPLATE = {
    "name": "product-detail",
    "urls": [
      "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html",
      "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html",
      "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html",
      "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html",
      "https://se.texacolubricants.com/sv_se/home/products/aries.html",
      "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html",
      "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html",
      "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html",
      "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html",
      "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html",
      "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html",
      "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html",
      "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html",
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html",
      "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html",
      "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html",
      "https://se.texacolubricants.com/sv_se/home/products/e-drive.html",
      "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html",
      "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html",
      "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html",
      "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html",
      "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html",
      "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html",
      "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html",
      "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html",
      "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html",
      "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html",
      "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html",
      "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/hydra.html",
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html",
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html",
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html",
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html",
      "https://se.texacolubricants.com/sv_se/home/products/meropa.html",
      "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html",
      "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html",
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html",
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html",
      "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html",
      "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html",
      "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html",
      "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html",
      "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html",
      "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html",
      "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html",
      "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html",
      "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html",
      "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html",
      "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html",
      "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html",
      "https://se.texacolubricants.com/sv_se/home/products/texatherm.html",
      "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html",
      "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html",
      "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html",
      "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html",
      "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html",
      "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html",
      "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html",
      "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html",
      "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html",
      "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html",
      "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html",
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html"
    ],
    "description": "Product page that opens with a centred red heading over a product image, followed by in-page anchor links, expandable detail panels, PDS/SDS downloads and where-to-buy icon links",
    "blocks": [
      {
        "name": "carousel-equipment-types",
        "instances": [
          ".pdp-header .fast-facts"
        ],
        "pageInstances": {
          "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
            "#features"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
            "#features"
          ]
        }
      },
      {
        "name": "columns-subnav",
        "instances": [
          ".sticky-nav"
        ],
        "pageInstances": {
          "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
          ]
        }
      },
      {
        "name": "accordion",
        "instances": [
          ".applications__list"
        ]
      },
      {
        "name": "cards-icon-links",
        "instances": [
          ".contact-tiles-component__tiles--texaco",
          ".contact-tiles-component--locator-texaco .contact-tiles-component__tiles"
        ],
        "pageInstances": {
          "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
            "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ],
          "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
            "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "product-header",
        "name": "Product header",
        "selector": [
          ".pdp-header"
        ],
        "style": "light-grey",
        "blocks": [
          "carousel-equipment-types"
        ],
        "defaultContent": [
          ".pdp-header__block__logo",
          ".pdp-header__block__title",
          ".pdp-header__block__description",
          ".pdp-header__block__product-image",
          ".pdp-header__block__product-summary"
        ]
      },
      {
        "id": "page-nav",
        "name": "In-page anchor links",
        "selector": [
          ".sticky-nav"
        ],
        "style": "grey-band",
        "blocks": [
          "columns-subnav"
        ],
        "defaultContent": []
      },
      {
        "id": "product-details",
        "name": "Product detail panels",
        "selector": [
          ".applications__container:has(.applications__list)"
        ],
        "style": null,
        "blocks": [
          "accordion"
        ],
        "defaultContent": []
      },
      {
        "id": "downloads",
        "name": "PDS and SDS downloads",
        "selector": [
          ".contact-tiles-component--texaco:not(.contact-tiles-component--locator-texaco)"
        ],
        "style": null,
        "blocks": [
          "cards-icon-links"
        ],
        "defaultContent": [
          ".contact-tiles-component__pds-sds-text"
        ]
      },
      {
        "id": "where-to-buy",
        "name": "Where to buy",
        "selector": [
          ".contact-tiles-component--locator-texaco"
        ],
        "style": null,
        "blocks": [
          "cards-icon-links"
        ],
        "defaultContent": [
          ".contact-tiles-component--locator-texaco .contact-tiles-component__title"
        ]
      }
    ],
    "pageCleanup": {
      "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ],
      "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
        "#country-modal",
        "#search-modal",
        "div.modal.modal-video"
      ]
    }
  };
  var parsers = {
    accordion: parse,
    "cards-icon-links": parse2,
    "carousel-equipment-types": parse3,
    "columns-subnav": parse4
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
  var import_product_detail_default = {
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
  return __toCommonJS(import_product_detail_exports);
})();
