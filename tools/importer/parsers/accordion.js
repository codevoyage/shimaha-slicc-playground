/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion.
 * Source: Texaco PDP applications panel group (`.applications__list`).
 * The whole panel group becomes ONE accordion block.
 * Rows: [panel icon + label text from .panel-heading__title-image--texaco] [.panel-body rich content]
 * The panel icon (.panel__panel-title-image img) comes first in the label cell; the
 * block renders it above the title, as on the source.
 * Empty `.panel-collapse-more` wrappers are skipped; panels nested inside a
 * non-empty one are still picked up by the `.panel` query.
 */
export default function parse(element, { document }) {
  const cells = [];

  const panels = [...element.querySelectorAll('.panel')]
    .filter((panel) => !panel.classList.contains('panel-collapse-more'));

  panels.forEach((panel) => {
    const titleEl = panel.querySelector('.panel-heading__title-image--texaco')
      || panel.querySelector('.panel-title');
    const title = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '';

    const body = panel.querySelector('.panel-body');
    if (!title && (!body || !body.textContent.trim())) return;

    // Rich content: unwrap the AEM richtext wrappers and keep the inner nodes
    // (lists, tables, paragraphs). <center> wrappers around tables are unwrapped.
    const content = [];
    if (body) {
      body.querySelectorAll('center').forEach((c) => c.replaceWith(...c.childNodes));
      // A table inside a block cell would be imported as a nested block (its first cell becomes
      // a block name), so each table row becomes a list item: "first cell: other cells".
      body.querySelectorAll('table').forEach((table) => {
        const list = document.createElement('ul');
        table.querySelectorAll('tr').forEach((tr) => {
          const texts = [...tr.querySelectorAll('th, td')].map((cell) => {
            cell.querySelectorAll('br').forEach((br) => br.replaceWith(', '));
            return cell.textContent.replace(/\s+/g, ' ').replace(/(,\s*)+$/, '').trim();
          }).filter(Boolean);
          if (!texts.length) return;
          const li = document.createElement('li');
          li.textContent = texts.length > 1 ? `${texts[0]}: ${texts.slice(1).join(', ')}` : texts[0];
          list.append(li);
        });
        table.replaceWith(list);
      });
      // Every richtext section in the body (a body may hold several), else the body itself.
      const inner = [...body.querySelectorAll('.richtext__container > div')];
      const sources = inner.length ? inner : [body];
      sources.forEach((src) => {
        [...src.childNodes].forEach((node) => {
          if (node.nodeType === 3 && !node.textContent.trim()) return;
          content.push(node);
        });
      });
    }

    const label = [];
    const iconSrc = panel.querySelector('.panel__panel-title-image img')?.getAttribute('src');
    if (iconSrc) {
      const icon = document.createElement('img');
      icon.src = iconSrc;
      icon.alt = '';
      label.push(icon);
    }
    if (title) {
      const p = document.createElement('p');
      p.textContent = title;
      label.push(p);
    }

    cells.push([label.length ? label : title, content.length ? content : '']);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion', cells });
  element.replaceWith(block);
}
