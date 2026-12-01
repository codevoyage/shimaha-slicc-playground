/**
 * Columns (subnav) variant.
 * Renders an in-page anchor navigation bar: a horizontal row of links with an
 * optional trailing call-to-action button.
 *
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-subnav-${cols.length}-cols`);

  // Product anchor bar: the first cell holds a plain <strong> product name
  // (no link or image), followed by in-page anchor links.
  const [firstCol] = cols;
  if (firstCol && firstCol.querySelector('strong')
    && !firstCol.querySelector('a, picture, img')) {
    block.classList.add('columns-subnav-product');
    firstCol.classList.add('columns-subnav-title');
  }

  // Flatten authored rows/cells into a single inline list of nav items.
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      col.classList.add('columns-subnav-item');
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-subnav-img-col');
        }
      }
    });
  });
}
