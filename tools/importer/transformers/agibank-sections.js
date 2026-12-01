/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: agibank (agibank.com.br) section breaks + Section Metadata.
 * Generic: driven entirely by payload.template.sections ({ id, selector[], style }),
 * so every Agibank template reuses it.
 *
 * Section resolution (beforeTransform, parsers have not run yet):
 *   - for each section the first selector (in order) that matches anything wins, and
 *     ALL its matches are taken (templates may repeat a section, e.g. vantagens).
 *   - an element claimed by several sections goes to the most specific one (fewest
 *     matches; ties -> first listed), so `[vantagens]` and `[vantagens] ~ [vantagens]`
 *     split the two vantagens sections instead of double counting.
 *   - matches nested inside another claimed element are ignored.
 *   - occurrences are ordered by document position, not template order.
 *   - an <hr data-excat-section-id> is inserted before every occurrence (the first
 *     one's is temporary), and a <div data-excat-section-end> sibling after it, so the
 *     section boundaries survive parsers replacing the section element with its block.
 *
 *   - a template with a single section is only processed when that section has a style.
 *
 * afterTransform:
 *   - for styled occurrences (style not null) a Section Metadata block is inserted just
 *     before the end marker; if the end marker was lost it goes just before the next
 *     section break in document order (or after the start break's last sibling run when
 *     it is the last section).
 *   - end markers are removed, the first occurrence's temporary <hr> is removed, the
 *     other breaks keep their <hr> with the marker attribute stripped.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

const START = 'data-excat-section-id';
const END = 'data-excat-section-end';
const FIRST = 'data-excat-section-first';
const STYLE = 'data-excat-section-style';

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return [];
  }
}

function matchSection(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    const found = safeQueryAll(root, sel);
    if (found.length) return found;
  }
  return [];
}

function docOrder(a, b) {
  if (a === b) return 0;
  // eslint-disable-next-line no-bitwise
  return a.compareDocumentPosition(b) & 4 ? -1 : 1; // 4 = DOCUMENT_POSITION_FOLLOWING
}

function resolveOccurrences(root, sections) {
  const claims = new Map(); // element -> { section, count, index }
  sections.forEach((section, index) => {
    if (!section || !section.id) return;
    const els = matchSection(root, section);
    els.forEach((el) => {
      const prev = claims.get(el);
      if (!prev || els.length < prev.count) claims.set(el, { section, count: els.length, index });
    });
  });
  const all = Array.from(claims.keys()).sort(docOrder);
  // Drop matches nested inside another claimed element.
  const kept = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
  return kept.map((el) => ({ el, section: claims.get(el).section }));
}

function createSectionMetadata(document, style) {
  return WebImporter.Blocks.createBlock(document, {
    name: 'Section Metadata',
    cells: { style },
  });
}

export default function transform(hookName, element, payload) {
  const sections = payload && payload.template && payload.template.sections;
  // a single-section template only needs this transformer for its Section Metadata
  if (!Array.isArray(sections) || !sections.length) return;
  if (sections.length < 2 && !sections[0].style) return;
  const document = (payload && payload.document) || element.ownerDocument;

  if (hookName === TransformHook.beforeTransform) {
    const occurrences = resolveOccurrences(element, sections);
    occurrences.forEach(({ el, section }, i) => {
      if (!el.parentNode) return;
      const hr = document.createElement('hr');
      hr.setAttribute(START, section.id);
      if (section.style) hr.setAttribute(STYLE, section.style);
      if (i === 0) hr.setAttribute(FIRST, 'true');
      el.parentNode.insertBefore(hr, el);
      const end = document.createElement('div');
      end.setAttribute(END, section.id);
      el.parentNode.insertBefore(end, el.nextSibling);
    });
  }

  if (hookName === TransformHook.afterTransform) {
    const breaks = safeQueryAll(element, `hr[${START}]`);
    const ends = safeQueryAll(element, `div[${END}]`);

    breaks.forEach((hr, i) => {
      const style = hr.getAttribute(STYLE);
      if (!style) return;
      const id = hr.getAttribute(START);
      const nextBreak = breaks[i + 1] || null;
      // End marker for this occurrence: first one with this id after hr and before the next break.
      const end = ends.find((e) => e.isConnected !== false && e.parentNode
        && e.getAttribute(END) === id && docOrder(hr, e) < 0
        && (!nextBreak || docOrder(e, nextBreak) < 0));
      const meta = createSectionMetadata(document, style);
      if (end) {
        end.parentNode.insertBefore(meta, end);
      } else if (nextBreak && nextBreak.parentNode) {
        nextBreak.parentNode.insertBefore(meta, nextBreak);
      } else if (hr.parentNode) {
        hr.parentNode.appendChild(meta);
      }
    });

    ends.forEach((e) => { if (e.parentNode) e.remove(); });
    breaks.forEach((hr) => {
      if (!hr.parentNode) return;
      if (hr.hasAttribute(FIRST)) {
        hr.remove();
        return;
      }
      hr.removeAttribute(START);
      hr.removeAttribute(STYLE);
    });
  }
}
