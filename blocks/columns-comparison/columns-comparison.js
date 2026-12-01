const GOO_FILTER_ID = 'columns-comparison-goo';

/**
 * Adds (once per page) the SVG "goo" filter the source uses to round the corners of
 * the slanted, clip-path shaped first panel: blur, alpha threshold, then the panel
 * composited on top.
 */
function ensureGooFilter() {
  if (document.getElementById(GOO_FILTER_ID)) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `<defs><filter id="${GOO_FILTER_ID}">
    <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur"/>
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 19 -9" result="goo"/>
    <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
  </filter></defs>`;
  document.body.append(svg);
}

/**
 * Columns comparison: two (or more) side-by-side panels, e.g. "already a
 * client?" vs "not a client yet?". Content: one row per comparison, one cell
 * per panel (heading, text or list, optional button).
 * A paragraph holding only a link becomes the panel CTA button.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  ensureGooFilter();
  [...block.children].forEach((row) => {
    row.classList.add('columns-comparison-row');
    const panels = [...row.children];
    row.style.setProperty('--columns-comparison-count', panels.length);
    panels.forEach((panel, i) => {
      panel.classList.add('columns-comparison-panel', `columns-comparison-panel-${i + 1}`);
      panel.querySelectorAll(':scope > p').forEach((p) => {
        const links = p.querySelectorAll('a[href]');
        if (links.length !== 1 || links[0].querySelector('img')) return;
        const [a] = links;
        if (p.textContent.trim() !== a.textContent.trim()) return;
        p.classList.add('button-wrapper', 'columns-comparison-cta');
        a.classList.add('button');
      });
    });
  });
}
