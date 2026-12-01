/**
 * Callout: a single boxed note (heading, text, inline link).
 * Content: one row; every cell's content is merged into one body.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const body = document.createElement('div');
  body.className = 'callout-body';
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    body.append(...cell.childNodes);
  });
  block.replaceChildren(body);
  block.setAttribute('role', 'note');
}
