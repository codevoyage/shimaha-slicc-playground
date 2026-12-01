/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: texaco (se.texacolubricants.com) section breaks + Section Metadata.
 *
 * Driven by payload.template.sections (tools/importer/page-templates.json), template
 * product-detail: product-header (.pdp-header, style light-grey), page-nav
 * (.sticky-nav), product-details (.applications__container:has(.applications__list)),
 * downloads (.contact-tiles-component--texaco:not(.contact-tiles-component--locator-texaco)),
 * where-to-buy (.contact-tiles-component--locator-texaco). Selectors are tried in order.
 *
 * beforeTransform (section containers still exist, parsers have not run):
 *   walk sections in reverse; insert an <hr> before every non-first section. A styled
 *   section's <hr> carries a temporary data-excat-section-id marker; a styled first
 *   section gets a temporary marked <hr> too.
 *
 * afterTransform (parsers may have replaced section containers):
 *   walk sections in reverse; for styled sections append a Section Metadata block after
 *   the surviving section element, or at the end of the section (just before the next
 *   <hr>) when the element was replaced. Markers are stripped; the first section's
 *   temporary <hr> is removed so it does not open an empty section.
 *   style null = no Section Metadata.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

const MARKER = 'data-excat-section-id';

function findSection(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // selector unsupported by this DOM engine; try the next one
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const sections = (payload && payload.template && payload.template.sections) || [];
  if (sections.length < 2) return;
  const doc = element.ownerDocument || payload.document;

  if (hookName === TransformHook.beforeTransform) {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = findSection(element, section);
      if (!el) continue;
      if (i > 0 || section.style) {
        const hr = doc.createElement('hr');
        if (section.style) hr.setAttribute(MARKER, section.id);
        el.before(hr);
      }
    }
  }

  if (hookName === TransformHook.afterTransform) {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
      if (section.style) {
        const meta = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        const el = findSection(element, section);
        if (el) {
          el.after(meta);
        } else if (marker) {
          // The section element was replaced by its block: close the section just before the
          // next section break in document order (it can sit deeper in the tree than the marker).
          const hrs = [...element.querySelectorAll('hr')];
          const next = hrs[hrs.indexOf(marker) + 1];
          if (next) next.before(meta);
          else element.append(meta);
        }
      }
      if (marker) {
        if (i === 0) marker.remove();
        else marker.removeAttribute(MARKER);
      }
    }
  }
}
