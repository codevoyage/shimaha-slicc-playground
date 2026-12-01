/**
 * Columns promo: a large promo with heading, text, buttons and app badges
 * (QR code, store badges), beside an illustration or a second text column.
 * Content: one row, two cells: text | image or text | text. In a text cell,
 * paragraphs holding only a link become a button row (first link primary,
 * the next ones secondary), and paragraphs holding only images (optionally
 * linked) are grouped into a badge row; an unlinked badge image is a QR code.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const isLinkOnly = (p) => {
    const links = [...p.querySelectorAll('a')];
    return links.length === 1 && !p.querySelector('img')
      && p.textContent.trim() === links[0].textContent.trim();
  };

  [...block.children].forEach((row) => {
    row.classList.add('columns-promo-row');
    [...row.children].forEach((cell) => {
      const onlyMedia = cell.querySelector('picture') && !cell.textContent.trim()
        && cell.querySelectorAll('picture').length === 1;
      cell.classList.add(onlyMedia ? 'columns-promo-media' : 'columns-promo-text');
      if (onlyMedia) return;

      let group = null;
      let groupType = null;
      [...cell.children].forEach((el) => {
        let type = null;
        if (el.tagName === 'P' && el.querySelector('picture, img') && !el.textContent.trim()) {
          type = 'badges';
          if (!el.querySelector('a')) el.classList.add('columns-promo-qr');
        } else if (el.tagName === 'P' && isLinkOnly(el)) {
          type = 'actions';
          const a = el.querySelector('a');
          a.classList.add('button', group && groupType === 'actions' ? 'secondary' : 'primary');
          a.title = a.title || a.textContent.trim();
          el.classList.add('button-wrapper');
        }
        if (!type) {
          group = null;
          groupType = null;
          return;
        }
        if (!group || groupType !== type) {
          group = document.createElement('div');
          group.className = `columns-promo-${type}`;
          groupType = type;
          el.before(group);
        }
        group.append(el);
      });
    });
  });
}
