/**
 * Timeline: a vertical timeline of dated entries (e.g. awards by year), each
 * with a logo, a year marker on the line, and a card.
 * Content: one row per entry. Cells are detected, any order:
 *   - a cell holding only a picture -> logo
 *   - a short text cell without heading (e.g. "2020") -> year marker
 *   - the remaining cell(s) -> card (heading + text)
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ol = document.createElement('ol');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'timeline-entry';

    const logo = document.createElement('div');
    logo.className = 'timeline-logo';
    const marker = document.createElement('div');
    marker.className = 'timeline-marker';
    const card = document.createElement('div');
    card.className = 'timeline-card';

    [...row.children].forEach((cell) => {
      const text = cell.textContent.trim();
      if (cell.querySelector('picture') && !text) {
        logo.append(...cell.childNodes);
      } else if (!marker.textContent && text && text.length <= 12
        && !cell.querySelector('h1, h2, h3, h4, h5, h6, picture')) {
        const span = document.createElement('span');
        span.textContent = text;
        marker.append(span);
      } else {
        card.append(...cell.childNodes);
      }
    });

    if (!marker.textContent) marker.classList.add('timeline-marker-empty');
    li.append(logo, marker, card);
    ol.append(li);
  });

  block.replaceChildren(ol);
}
