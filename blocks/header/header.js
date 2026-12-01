/*
 * Header block.
 * Reads every label, link and image from the nav fragment (content/nav.plain.html):
 *   section 1 - brand (logo link)
 *   section 2 - menu list; an item with a nested list opens a panel, an item that is a
 *               plain link stays a link. Inside a panel, an item with its own nested
 *               list is a category that shows its sub-list; a trailing paragraph in a
 *               top-level item is the panel's intro text.
 *   section 3 - tools (language link, CTA)
 * Desktop: click-to-open full-width panels. Mobile: hamburger drawer with accordions.
 */

const DESKTOP = window.matchMedia('(width >= 900px)');

/**
 * Fetches the nav fragment. Metadata-independent dual fetch:
 * /content/nav.plain.html (local preview) first, then /nav.plain.html (DA/EDS).
 * @returns {Promise<HTMLElement|null>} fragment wrapper (data-base = folder it was served from)
 */
async function fetchNav() {
  let base = '/content/';
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) {
    base = '/';
    resp = await fetch('/nav.plain.html');
  }
  if (!resp.ok) return null;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = await resp.text();
  wrapper.dataset.base = base;
  return wrapper;
}

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/** Rewrites fragment-relative image paths (images/x.svg) so they resolve from any page. */
function fixImages(root, base) {
  root.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:|\/|data:)/.test(src)) img.setAttribute('src', `${base}${src}`);
  });
}

/** Links to other hosts open in a new tab, as on the source. */
function decorateLinks(root) {
  root.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.href, window.location.href);
    if (url.host !== window.location.host && /^https?:$/.test(url.protocol)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
  });
}

/** Returns the label element of a list item (first child that is not a list). */
function itemLabel(li) {
  return [...li.children].find((c) => c.tagName !== 'UL' && c.tagName !== 'P')
    || [...li.children].find((c) => c.tagName === 'P');
}

function labelText(li) {
  const label = itemLabel(li);
  return (label ? label.textContent : li.firstChild?.textContent || '').trim();
}

function chevron(className) {
  return el('span', `nav-chevron ${className || ''}`.trim(), { 'aria-hidden': 'true' });
}

/** Turns an item label into a toggle button. */
function makeToggle(li, className, controlsId) {
  const text = labelText(li);
  const label = [...li.children].find((c) => c.tagName !== 'UL');
  const button = el('button', className, {
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': controlsId,
  });
  const span = el('span');
  span.textContent = text;
  button.append(span, chevron());
  if (label) label.replaceWith(button);
  else li.prepend(button);
  return button;
}

let panelCount = 0;

/** Builds the panel for one top-level item (its nested list + optional intro text). */
function buildPanel(li) {
  panelCount += 1;
  const id = `nav-panel-${panelCount}`;
  const list = li.querySelector(':scope > ul');
  const intro = [...li.querySelectorAll(':scope > p')].filter((p) => p !== itemLabel(li));
  const trigger = makeToggle(li, 'nav-trigger', id);

  const panel = el('div', 'nav-panel', { id });
  const inner = el('div', 'nav-panel-inner');
  list.className = 'nav-panel-list';
  inner.append(list);

  if (intro.length) {
    panel.classList.add('nav-panel-has-intro');
    const text = el('div', 'nav-panel-intro');
    text.append(...intro);
    inner.append(text);
  }

  [...list.children].forEach((sub, i) => {
    sub.className = 'nav-panel-item';
    const subList = sub.querySelector(':scope > ul');
    if (subList) {
      const subId = `${id}-sub-${i}`;
      sub.classList.add('nav-category');
      subList.className = 'nav-sublist';
      subList.id = subId;
      makeToggle(sub, 'nav-subtrigger', subId);
    }
  });

  panel.append(inner);
  li.append(panel);
  li.classList.add('nav-drop');
  return trigger;
}

function closeCategories(scope, except) {
  scope.querySelectorAll('.nav-subtrigger[aria-expanded="true"]').forEach((b) => {
    if (b !== except) b.setAttribute('aria-expanded', 'false');
  });
}

function closePanels(nav, except) {
  nav.querySelectorAll('.nav-trigger[aria-expanded="true"]').forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    closeCategories(b.parentElement);
  });
  nav.classList.toggle('nav-panel-open', !!except);
}

function toggleMenu(nav, hamburger, force) {
  const open = typeof force === 'boolean' ? force : nav.getAttribute('aria-expanded') !== 'true';
  nav.setAttribute('aria-expanded', open ? 'true' : 'false');
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  hamburger.setAttribute('aria-label', open ? hamburger.dataset.close : hamburger.dataset.open);
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await fetchNav();
  block.textContent = '';
  if (!fragment) return;
  fixImages(fragment, fragment.dataset.base);
  decorateLinks(fragment);

  const [brandSrc, menuSrc, toolsSrc] = [...fragment.children];
  const nav = el('nav', '', { id: 'nav', 'aria-expanded': 'false', 'aria-label': 'Menu principal' });

  const brand = el('div', 'nav-brand');
  if (brandSrc) brand.append(...brandSrc.childNodes);

  const sections = el('div', 'nav-sections', { id: 'nav-sections' });
  const menu = menuSrc?.querySelector(':scope > ul');
  if (menu) {
    menu.className = 'nav-menu';
    [...menu.children].forEach((li) => {
      li.className = 'nav-item';
      if (li.querySelector(':scope > ul')) buildPanel(li);
    });
    sections.append(menu);
  }

  const tools = el('div', 'nav-tools');
  if (toolsSrc) {
    tools.append(...toolsSrc.childNodes);
    tools.querySelectorAll('strong > a, em > a').forEach((a) => a.classList.add('nav-cta'));
    tools.querySelectorAll('a:not(.nav-cta)').forEach((a) => a.classList.add('nav-tool-link'));
  }

  const hamburgerWrap = el('div', 'nav-hamburger');
  const hamburger = el('button', '', {
    type: 'button',
    'aria-controls': 'nav-sections',
    'aria-expanded': 'false',
    'aria-label': 'Abrir menu',
  });
  hamburger.dataset.open = 'Abrir menu';
  hamburger.dataset.close = 'Fechar menu';
  hamburger.append(el('span', 'nav-hamburger-icon', { 'aria-hidden': 'true' }));
  hamburgerWrap.append(hamburger);

  nav.append(brand, sections, tools, hamburgerWrap);
  const wrapper = el('div', 'nav-wrapper');
  wrapper.append(nav);
  block.append(wrapper);

  // top-level panels: click toggles, another trigger swaps, click outside closes
  nav.querySelectorAll('.nav-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      if (DESKTOP.matches) closePanels(nav, open ? null : trigger);
      trigger.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (open) closeCategories(trigger.parentElement);
    });
  });

  // categories inside a panel: one open at a time
  nav.querySelectorAll('.nav-subtrigger').forEach((sub) => {
    sub.addEventListener('click', () => {
      const open = sub.getAttribute('aria-expanded') === 'true';
      closeCategories(sub.closest('.nav-panel'), sub);
      sub.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  document.addEventListener('click', (e) => {
    if (DESKTOP.matches && !nav.contains(e.target)) closePanels(nav, null);
  });

  // keyboard users can dismiss an open panel
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !DESKTOP.matches) return;
    const open = nav.querySelector('.nav-trigger[aria-expanded="true"]');
    if (open) {
      closePanels(nav, null);
      open.focus();
    }
  });

  hamburger.addEventListener('click', () => toggleMenu(nav, hamburger));

  // crossing the breakpoint resets both menus so neither layout inherits the other's state
  DESKTOP.addEventListener('change', () => {
    toggleMenu(nav, hamburger, false);
    closePanels(nav, null);
  });
}
