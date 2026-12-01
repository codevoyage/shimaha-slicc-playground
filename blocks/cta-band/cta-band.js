/**
 * CTA band: heading + text on one side, button(s) on the other.
 * Content: one row. Paragraphs holding only links (or bare links) become the
 * actions group, whichever cell they are authored in; everything else is text.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const text = document.createElement('div');
  text.className = 'cta-band-text';
  const actions = document.createElement('div');
  actions.className = 'cta-band-actions';

  const isLinkOnly = (el) => {
    if (el.tagName === 'A') return true;
    const links = [...el.querySelectorAll('a')];
    const linkText = links.map((a) => a.textContent).join('').replace(/\s+/g, '');
    return links.length > 0 && el.textContent.replace(/\s+/g, '') === linkText;
  };

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    [...cell.childNodes].forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE && isLinkOnly(node)) {
        if (node.tagName === 'A') {
          const p = document.createElement('p');
          p.append(node);
          actions.append(p);
        } else {
          actions.append(node);
        }
      } else if (node.nodeType === Node.ELEMENT_NODE || node.textContent.trim()) {
        text.append(node);
      }
    });
  });

  // source CTAs are buttons; global decoration skips plain links, so add the classes here
  actions.querySelectorAll('a').forEach((a) => {
    if (!a.classList.contains('button')) a.classList.add('button', 'primary');
    a.closest('p')?.classList.add('button-wrapper');
  });

  block.replaceChildren(text);
  if (actions.children.length) block.append(actions);
}
