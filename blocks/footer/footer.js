/*
 * Footer block.
 * Reads every label, link and image from the footer fragment (content/footer.plain.html).
 * Each top-level fragment section is classified by its content, not its position:
 *   - image without links           -> illustration (overlaps the bottom of the panel)
 *   - h3 groups of links            -> link columns (static on desktop, accordions on mobile),
 *                                      led by an optional heading + quick-link list
 *   - list of image links           -> contact row (titled entries such as phone numbers)
 *                                      plus the social icon row
 *   - heading + list (no h3)        -> highlighted contact card
 *   - anything else                 -> legal band (paragraphs + bottom links)
 * Contact card + contact row form the first column; links + legal the second.
 */

const DESKTOP_MQ = window.matchMedia('(width >= 900px)');

/**
 * Fetches the footer fragment. Metadata-independent dual fetch:
 * /content/footer.plain.html (local preview) first, then /footer.plain.html (DA/EDS).
 * @returns {Promise<HTMLElement|null>} fragment wrapper (data-base = folder it was served from)
 */
async function fetchFooter() {
  let base = '/content/';
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) {
    base = '/';
    resp = await fetch('/footer.plain.html');
  }
  if (!resp.ok) return null;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = await resp.text();
  wrapper.dataset.base = base;
  return wrapper;
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/** Rewrites fragment-relative image paths (images/x.png) so they resolve from any page. */
function fixImages(root, base) {
  root.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:|\/|data:)/.test(src)) img.setAttribute('src', `${base}${src}`);
    img.loading = 'lazy';
  });
}

/** Links to other hosts and documents open in a new tab. */
function decorateLinks(root) {
  root.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (/^(tel:|mailto:|#)/.test(href)) return;
    const url = new URL(href, window.location.href);
    const isDocument = /\.(pdf|docx?|xlsx?)$/i.test(url.pathname);
    if (url.host !== window.location.host || isDocument) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
  });
}

/** True when every item of the list is a link wrapping an image. */
function isImageLinkList(list) {
  const items = [...list.children];
  return items.length > 0 && items.every((li) => li.querySelector('a img'));
}

function classify(section) {
  const hasImage = !!section.querySelector('img');
  const hasLink = !!section.querySelector('a');
  if (hasImage && !hasLink) return 'illustration';
  if (section.querySelector(':scope > h3')) return 'links';
  const lists = [...section.querySelectorAll(':scope > ul')];
  if (lists.some(isImageLinkList)) return 'contact';
  if (section.querySelector(':scope > h2') && lists.length) return 'card';
  return 'legal';
}

/** Heading + list of titled entries in a white card. */
function buildCard(section) {
  const card = el('div', 'footer-card');
  [...section.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) child.className = 'footer-card-title';
    if (child.tagName === 'UL') child.className = 'footer-card-list';
    card.append(child);
  });
  return card;
}

/**
 * Titled entries (e.g. phone numbers) + social icons.
 * tel: links get a plain-text twin: the number is a link on mobile and text on desktop.
 */
function buildContact(section) {
  const row = el('div', 'footer-contact');
  const social = el('div', 'footer-social');
  [...section.children].forEach((child) => {
    if (child.tagName === 'UL' && isImageLinkList(child)) {
      child.className = 'footer-social-list';
      child.querySelectorAll('a').forEach((a) => {
        const img = a.querySelector('img');
        if (img && img.alt && !a.getAttribute('aria-label')) a.setAttribute('aria-label', img.alt);
      });
      social.append(child);
    } else if (child.tagName === 'UL') {
      child.className = 'footer-contact-list';
      child.querySelectorAll('a[href^="tel:"]').forEach((a) => {
        a.classList.add('footer-phone-link');
        const text = el('span', 'footer-phone-text');
        [...a.childNodes].forEach((n) => text.append(n.cloneNode(true)));
        a.after(text);
      });
      row.append(child);
    } else {
      child.classList.add('footer-social-title');
      social.append(child);
    }
  });
  if (social.children.length) row.append(social);
  return row;
}

function setGroupOpen(group, open) {
  group.classList.toggle('open', open);
  const button = group.querySelector('.footer-link-toggle');
  if (!DESKTOP_MQ.matches) button.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/** Desktop: static columns (headings are labels). Mobile: one accordion per column. */
function syncAccordions(nav) {
  nav.querySelectorAll('.footer-link-group').forEach((group) => {
    const button = group.querySelector('.footer-link-toggle');
    if (DESKTOP_MQ.matches) {
      button.disabled = true;
      button.removeAttribute('aria-expanded');
    } else {
      button.disabled = false;
      button.setAttribute('aria-expanded', group.classList.contains('open') ? 'true' : 'false');
    }
  });
}

/** Optional heading + quick links, then h3-titled link groups. */
function buildLinks(section, uid) {
  const wrap = el('div', 'footer-links');
  const nav = el('nav', 'footer-link-columns');
  let group = null;
  let listId = '';
  [...section.children].forEach((child) => {
    if (child.tagName === 'H3') {
      group = el('div', 'footer-link-group');
      listId = `${uid}-links-${nav.children.length}`;
      const heading = el('h3', 'footer-link-heading');
      const button = el('button', 'footer-link-toggle');
      button.type = 'button';
      button.setAttribute('aria-controls', listId);
      const label = el('span', 'footer-link-label');
      label.append(...child.childNodes);
      button.append(label, el('span', 'footer-link-icon'));
      heading.append(button);
      group.append(heading);
      nav.append(group);
      button.addEventListener('click', () => {
        const g = button.closest('.footer-link-group');
        setGroupOpen(g, !g.classList.contains('open'));
      });
    } else if (child.tagName === 'UL' && group) {
      child.className = 'footer-link-list';
      child.id = listId;
      group.append(child);
      group = null;
    } else if (child.tagName === 'UL') {
      child.className = 'footer-quick-links';
      wrap.append(child);
    } else {
      if (/^H[1-6]$/.test(child.tagName)) child.className = 'footer-links-title';
      wrap.append(child);
    }
  });
  if (nav.children.length) {
    nav.setAttribute('aria-label', wrap.querySelector('.footer-links-title')?.textContent || 'Footer');
    wrap.append(nav);
    syncAccordions(nav);
    DESKTOP_MQ.addEventListener('change', () => syncAccordions(nav));
  }
  return wrap;
}

/** Paragraphs + bottom links. */
function buildLegal(section) {
  const legal = el('div', 'footer-legal');
  [...section.children].forEach((child) => {
    if (child.tagName === 'P') child.className = 'footer-legal-text';
    if (child.tagName === 'UL') child.className = 'footer-legal-links';
    legal.append(child);
  });
  return legal;
}

function buildIllustration(section) {
  const wrap = el('div', 'footer-illustration');
  const img = section.querySelector('img');
  img.removeAttribute('loading');
  img.loading = 'lazy';
  wrap.append(img);
  return wrap;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await fetchFooter();
  block.textContent = '';
  if (!fragment) return;
  fixImages(fragment, fragment.dataset.base);
  decorateLinks(fragment);

  const uid = `footer-${Math.random().toString(36).slice(2, 8)}`;
  const outer = el('div', 'footer-outer');
  const panel = el('div', 'footer-panel');
  const main = el('div', 'footer-main');
  const colContact = el('div', 'footer-col footer-col-contact');
  const colLinks = el('div', 'footer-col footer-col-links');
  const extras = [];

  [...fragment.children].forEach((section) => {
    if (section.tagName !== 'DIV') return;
    const kind = classify(section);
    if (kind === 'card') colContact.append(buildCard(section));
    else if (kind === 'contact') colContact.append(buildContact(section));
    else if (kind === 'links') colLinks.append(buildLinks(section, uid));
    else if (kind === 'legal') colLinks.append(buildLegal(section));
    else extras.push(buildIllustration(section));
  });

  [colContact, colLinks].forEach((col) => { if (col.children.length) main.append(col); });
  panel.append(main);
  outer.append(panel, ...extras);
  block.append(outer);
}
