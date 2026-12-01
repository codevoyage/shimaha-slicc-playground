/**
 * Latest articles (placeholder).
 * Authored structure: one cell holding the article category folder, e.g. /learn-about/my-car.
 * The dynamic version will list the newest articles of that category from the query index;
 * until then the block keeps the category as a data attribute and renders nothing.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const category = block.textContent.trim();
  if (category) block.dataset.category = category;
  block.textContent = '';
}
