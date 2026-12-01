/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-subnav. Base: columns.
 * Source: https://www.mayoclinic.org/executive-health (.cmp-sub-header)
 * Renders an in-page nav bar: logo + nav links + a trailing "Next Steps" CTA button.
 * The block flattens every cell of the (single) content row into an inline nav item,
 * so each piece of content (logo, each link, CTA) becomes its own cell in one row.
 */
/**
 * Texaco PDP sticky nav (https://se.texacolubricants.com, `.sticky-nav`):
 * nav.navbar > .navbar-title .navbar-text (product name) + ul.nav-items li a (anchor links).
 * Produces one row: [product name] [anchor link] [anchor link] ...
 * Returns null when the element is not Texaco sticky-nav markup.
 */
function buildTexacoRow(element, document) {
  const nav = element.matches('nav.navbar')
    ? element
    : element.querySelector('nav.navbar');
  if (!nav || !nav.querySelector('ul.nav-items')) return null;

  const row = [];
  const titleEl = nav.querySelector('.navbar-title .navbar-text, .navbar-title');
  const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '';
  if (title) {
    const strong = document.createElement('strong');
    strong.textContent = title;
    row.push(strong);
  }

  nav.querySelectorAll('ul.nav-items > li a[href]').forEach((link) => {
    const text = link.textContent.replace(/\s+/g, ' ').trim();
    if (!text) return;
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = text;
    row.push(a);
  });

  return row;
}

export default function parse(element, { document }) {
  // Texaco markup branch; other sites fall through to the original logic below.
  const texacoRow = buildTexacoRow(element, document);
  if (texacoRow) {
    if (texacoRow.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const texacoBlock = WebImporter.Blocks.createBlock(document, {
      name: 'columns-subnav',
      cells: [texacoRow],
    });
    element.replaceWith(texacoBlock);
    return;
  }

  // The block root may be the wrapper or the .cmp-sub-header itself.
  const subHeader = element.matches('.cmp-sub-header')
    ? element
    : element.querySelector('.cmp-sub-header') || element;

  const cells = [];

  // Single content row: logo, each nav link, trailing CTA button.
  const row = [];

  // Logo: a freshly-built anchor wrapping a freshly-built image so the cell
  // never references detached/moved live DOM nodes.
  const logoImg = subHeader.querySelector('img.cmp-sub-header__image, img');
  if (logoImg) {
    const logoAnchor = logoImg.closest('a');
    const img = document.createElement('img');
    img.src = logoImg.getAttribute('src') || '';
    img.alt = logoImg.getAttribute('alt') || '';
    if (logoAnchor && logoAnchor.getAttribute('href')) {
      const a = document.createElement('a');
      a.href = logoAnchor.getAttribute('href');
      a.append(img);
      row.push(a);
    } else {
      row.push(img);
    }
  }

  // Nav links (Home, Our Expertise, Your Experience, Locations, FAQs).
  const navLinks = Array.from(
    subHeader.querySelectorAll('.cmp-sub-header__links a, nav ul a'),
  );
  navLinks.forEach((link) => {
    const text = link.textContent.trim();
    if (!text) return;
    const a = document.createElement('a');
    a.href = link.getAttribute('href') || '#';
    a.textContent = text;
    row.push(a);
  });

  // Trailing CTA button ("Next Steps"). It lives outside the <nav> list.
  const ctaAnchor = subHeader.querySelector(
    '[data-testid="cmp-button"] a, a.cmp-button',
  );
  if (ctaAnchor) {
    const a = document.createElement('a');
    a.href = ctaAnchor.getAttribute('href') || '#';
    a.className = 'button';
    a.textContent = ctaAnchor.textContent.trim();
    row.push(a);
  }

  if (row.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  cells.push(row);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-subnav', cells });
  element.replaceWith(block);
}
