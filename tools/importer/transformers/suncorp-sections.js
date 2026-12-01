/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: suncorp section breaks + Section Metadata.
 *
 * Driven entirely by payload.template.sections (tools/importer/page-templates.json).
 * Each section has a selector array; selectors are tried in order.
 *
 * beforeTransform (while the section containers still exist, before parsers run):
 *   walk sections in reverse, insert an <hr> before every non-first section. For
 *   styled sections the <hr> carries a temporary data-excat-section-id marker; a
 *   styled first section gets a temporary marked <hr> too (removed later).
 *
 * afterTransform (parsers may have replaced the section containers):
 *   walk sections in reverse again and append a Section Metadata block after the
 *   surviving section element, or else just before the next marker (end of the
 *   section). Markers are removed; the first section's temporary <hr> is deleted.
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
      // invalid selector in this environment; try the next one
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
          // Place metadata at the end of this section: before the next <hr>.
          let end = marker.nextElementSibling;
          while (end && end.nextElementSibling && end.nextElementSibling.tagName !== 'HR') {
            end = end.nextElementSibling;
          }
          (end || marker).after(meta);
        }
      }
      if (marker) {
        if (i === 0) marker.remove();
        else marker.removeAttribute(MARKER);
      }
    }
  }
}
