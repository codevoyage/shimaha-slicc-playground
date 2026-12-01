/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: mayoclinic section breaks + section metadata.
 *
 * The executive-health-home template defines 8 sections (see
 * tools/importer/page-templates.json). This transformer turns those template
 * sections into EDS authoring structure:
 *   - a horizontal rule (<hr>) before every section except the first, so each
 *     maps to its own EDS section, and
 *   - a "Section Metadata" block appended after each section that carries a
 *     non-null `style` (light / intro / grey), per
 *     https://www.aem.live/developer/block-collection/section-metadata
 *
 * Runs in beforeTransform (after the cleanup transformer isolates #main-content)
 * — i.e. BEFORE block parsers replace the section containers. If this ran in
 * afterTransform, the per-section block parsers would already have swapped each
 * section container for a block <div>, so the template's section selectors would
 * no longer match and no breaks/metadata would be inserted.
 *
 * The <hr> and Section Metadata nodes are inserted as *siblings* of each section
 * container, so they survive when the parser later replaces the container with a
 * block. Sections are processed in reverse order so inserted nodes don't shift
 * the nth-of-type positions of sections not yet handled.
 *
 * Selectors are NOT hard-coded: each section's selector comes from
 * payload.template.sections, keeping the transformer in sync with the template.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.beforeTransform) return;

  const sections = (payload && payload.template && payload.template.sections) || [];
  if (sections.length < 2) return;

  const doc = element.ownerDocument;

  // The page's content sections are the direct .aem-GridColumn children of the
  // inner grid under #main-content. The brittle compound-class selectors stored
  // on each template section don't survive between the captured DOM and the live
  // render (some cmp-container-* classes differ), so resolve the section grid
  // structurally and index into it. Template section order (rc5..rc12) maps 1:1
  // to grid children 1..8; any further children (e.g. the footer/embed region)
  // are ignored.
  const grid = element.querySelector('#main-content > div > div > div');
  const gridCols = grid ? [...grid.children].filter((c) => c.matches('div.aem-GridColumn')) : [];

  for (let i = sections.length - 1; i >= 0; i -= 1) {
    const section = sections[i];
    if (!section) continue;

    // Prefer the original selector if it still matches; otherwise fall back to
    // the structural grid-column index.
    let sectionEl = section.selector ? element.querySelector(section.selector) : null;
    if (!sectionEl) sectionEl = gridCols[i] || null;
    if (!sectionEl) {
      // eslint-disable-next-line no-console
      console.warn('Section did not resolve, skipping:', section.name);
      continue;
    }

    // Section Metadata block for sections that declare a style.
    if (section.style) {
      const metaBlock = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      sectionEl.after(metaBlock);
    }

    // Section break before every section except the first.
    if (i > 0) {
      sectionEl.before(doc.createElement('hr'));
    }
  }
}
