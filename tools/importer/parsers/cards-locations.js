/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-locations. Base: cards.
 * Source: https://www.mayoclinic.org/executive-health (.cmp-locations-card-from-model)
 *
 * Grid of location cards. The cards block is 2 columns, one row per card:
 *   Cell 1: card image (mandatory)
 *   Cell 2: text content — location name heading (city + state/country subheader)
 *           and an "Explore <city>" link.
 */
export default function parse(element, { document }) {
  // element is the section container holding all four location cards. Collect
  // every card within it (each rendered as a .cmp-locations-card). Fall back to
  // the element itself if it is already a single card.
  const cards = element.matches('.cmp-locations-card')
    ? [element]
    : Array.from(element.querySelectorAll('.cmp-locations-card'));

  const cells = [];

  cards.forEach((card) => {
    // --- Image cell ---
    const imgEl = card.querySelector('.cmp-locations-card__media img, picture img, img');
    let imageCell = '';
    if (imgEl) {
      const img = document.createElement('img');
      img.src = imgEl.getAttribute('src') || '';
      img.alt = imgEl.getAttribute('alt') || '';
      imageCell = img;
    }

    // --- Text cell ---
    const bodyCell = [];

    // Location name. Source: <p class="...heading">City,<span class="subheader">State</span></p>
    const headingEl = card.querySelector('.cmp-locations-card__heading, p[class*="heading"]');
    if (headingEl) {
      const subheaderEl = headingEl.querySelector('.cmp-title__subheader, span');
      const subText = subheaderEl ? subheaderEl.textContent.trim() : '';
      // City text is the heading content excluding the subheader span.
      let cityText = headingEl.textContent.trim();
      if (subText && cityText.endsWith(subText)) {
        cityText = cityText.slice(0, cityText.length - subText.length).trim();
      }
      cityText = cityText.replace(/,\s*$/, '').trim();

      const h = document.createElement('h3');
      h.textContent = cityText;
      bodyCell.push(h);

      if (subText) {
        const p = document.createElement('p');
        p.textContent = subText;
        bodyCell.push(p);
      }
    }

    // "Explore <city>" link.
    const ctaEl = card.querySelector('.cmp-link a, a.cmp-button, a.button, a');
    if (ctaEl) {
      const a = document.createElement('a');
      a.href = ctaEl.getAttribute('href') || '#';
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

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-locations', cells });
  element.replaceWith(block);
}
