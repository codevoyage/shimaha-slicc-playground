/**
 * Columns (header) variant.
 * A section-intro header row: a heading on one side and a single call-to-action
 * button on the other. Used to introduce the content (e.g. a card grid) below.
 *
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-header-${cols.length}-cols`);

  // setup image columns (rarely used, kept for parity with base columns)
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-header-img-col');
        }
      }
    });
  });
}
