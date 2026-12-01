/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: mayoclinic site-wide cleanup.
 *
 * Source: https://www.mayoclinic.org/executive-health — an AEM-rendered SPA
 * (#__next). The authorable page content lives in #main-content; everything else
 * in document.body is global chrome (mega-nav <header>, site search, feedback
 * widget, footer) that must NOT be imported.
 *
 * Runs in beforeTransform so the DOM is reduced to #main-content BEFORE block
 * discovery/parsing — otherwise the surrounding chrome contaminates parsed blocks
 * (e.g. the footer copyright leaking into the closing CTA).
 *
 * Steps:
 *   1. Isolate #main-content as the sole body content (drops the global header,
 *      site-search region, and body-level feedback widget, all of which live
 *      outside #main-content).
 *   2. Remove the global footer + empty embed shell that render inside
 *      #main-content.
 *   3. Strip SPA / analytics / tracking attributes and styled-jsx class tokens.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.beforeTransform) return;

  // 1. Isolate the authorable content root. Everything outside #main-content is
  //    global chrome (header mega-nav, search, feedback widget).
  const mainContent = element.querySelector('#main-content');
  if (mainContent) {
    element.replaceChildren(mainContent);
  }

  // 2. Remove non-authorable global chrome that renders inside #main-content.
  WebImporter.DOMUtils.remove(element, [
    'header',
    'footer#cmp-footer',
    'footer.cmp-footer',
    '.cmp-embed',
  ]);

  // 3. SPA / analytics / tracking attribute + class cleanup.
  element.querySelectorAll('*').forEach((el) => {
    [
      'data-di-id',
      'data-di-res-id',
      'data-di-rand',
      'data-cmp-data-layer',
      'data-testid',
    ].forEach((attr) => el.removeAttribute(attr));

    [...el.attributes]
      .filter((a) => a.name.startsWith('kameleoonlistener-'))
      .forEach((a) => el.removeAttribute(a.name));

    if (el.classList.length) {
      [...el.classList]
        .filter((c) => c.startsWith('jsx-'))
        .forEach((c) => el.classList.remove(c));
      if (el.classList.length === 0) el.removeAttribute('class');
    }
  });
}
