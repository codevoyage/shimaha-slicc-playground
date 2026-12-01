/*
 * Accordion Transcript block (variant of accordion)
 * Collapsible panel(s), closed by default, e.g. a "Transcript" toggle under a video.
 *
 * Authored structure: one row per panel.
 *   - cell 1: label (e.g. "Transcript")
 *   - cell 2: body content (paragraphs)
 * A single-cell row is treated as body-only with a default "Transcript" label.
 */

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) {
      row.remove();
      return;
    }
    const [labelCell, bodyCell] = cells.length > 1 ? cells : [null, cells[0]];

    const summary = document.createElement('summary');
    summary.className = 'accordion-transcript-item-label';
    const labelText = document.createElement('span');
    labelText.className = 'accordion-transcript-item-label-text';
    if (labelCell && labelCell.textContent.trim()) {
      // Unwrap a single paragraph so the summary holds inline content only.
      const source = labelCell.children.length === 1 && labelCell.firstElementChild.tagName === 'P'
        ? labelCell.firstElementChild
        : labelCell;
      labelText.append(...source.childNodes);
    } else {
      labelText.textContent = 'Transcript';
    }
    summary.append(labelText);

    bodyCell.className = 'accordion-transcript-item-body';

    const details = document.createElement('details');
    details.className = 'accordion-transcript-item';
    details.append(summary, bodyCell);
    row.replaceWith(details);
  });
}
