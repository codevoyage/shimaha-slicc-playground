/**
 * Cards steps: numbered step cards ("1 Download the app", "2 ...").
 * Content: one row per step. One cell = step text (number added automatically
 * from the row position); two cells with a short first cell (e.g. "1") = the
 * authored number, then the step text.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ol = document.createElement('ol');

  [...block.children].forEach((row, i) => {
    const cells = [...row.children];
    const li = document.createElement('li');
    li.className = 'cards-steps-step';

    let number = String(i + 1);
    let bodyCells = cells;
    if (cells.length > 1 && /^\S{1,3}$/.test(cells[0].textContent.trim())) {
      number = cells[0].textContent.trim();
      bodyCells = cells.slice(1);
    }

    const marker = document.createElement('span');
    marker.className = 'cards-steps-number';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = number;

    const body = document.createElement('div');
    body.className = 'cards-steps-body';
    bodyCells.forEach((cell) => body.append(...cell.childNodes));

    li.append(marker, body);
    ol.append(li);
  });

  block.replaceChildren(ol);
}
