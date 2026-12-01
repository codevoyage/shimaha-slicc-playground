/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: suncorp site-wide cleanup.
 *
 * Source: https://www.suncorp.com.au (AEM 6 rendered). Authorable content lives in
 * body > div.Page > main.Main > div.Main-content > div.canvas__container. Everything
 * else is global chrome, removed here (selectors taken from migration-work/cleaned.html):
 *   - header.Header (logo, mega nav, search form)
 *   - breadcrumb strip: the div.Middle-column holding nav > ol.breadcrumb
 *   - div.qualtrics-survey (empty survey mount)
 *   - div.Footer (and its wrapper)
 *   - the trailing <article> holding #suncorp-chatbot and the privacy opt-out modal
 *   - body-level div.error-msg, form#secureapp, Adobe Target mbox, colorbox overlay,
 *     InMoment intercept overlay and the Adobe ID sync iframe
 *
 * Chrome removal runs in beforeTransform so it cannot pollute block matching.
 * afterTransform strips leftover tracking / HTL attributes; HTML comments are
 * left alone (field hints may live there).
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Breadcrumb strip: remove the Middle-column wrapper that only holds the breadcrumb nav.
    element.querySelectorAll('ol.breadcrumb').forEach((ol) => {
      const wrapper = ol.closest('div.Middle-column');
      if (wrapper && !wrapper.closest('.canvas__container')) {
        wrapper.remove();
      } else {
        (ol.closest('nav') || ol).remove();
      }
    });

    // Chatbot lives inside a trailing <article> together with the privacy modal.
    element.querySelectorAll('#suncorp-chatbot').forEach((bot) => {
      const article = bot.closest('article');
      if (article && !article.closest('.Main-content')) {
        article.remove();
      } else {
        bot.remove();
      }
    });

    // Footer: remove its anonymous wrapper div when that is all it contains.
    element.querySelectorAll('div.Footer').forEach((footer) => {
      const parent = footer.parentElement;
      if (parent && parent.matches('div.Page > div') && parent.children.length === 1) {
        parent.remove();
      } else {
        footer.remove();
      }
    });

    WebImporter.DOMUtils.remove(element, [
      'header.Header',
      'header',
      'footer',
      'div.qualtrics-survey',
      'div.error-msg',
      '#secureapp',
      '#suncorp-chatbot',
      '#privacy-optout-banner',
      '.sg-Modal',
      '.c-target-global-mbox',
      '.mboxDefault',
      '#cboxOverlay',
      '#colorbox',
      '.im_iframe_overlay',
      '.intercept-section',
      'iframe.aamIframeLoaded',
      'iframe[id^="destination_publishing_iframe"]',
      'script',
      'style',
      'noscript',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Strip HTL / tracking attributes left over from the AEM 6 render.
    const attrs = ['data-sly-resource', 'data-sly-test', 'data-sly-unwrap', 'onclick', 'onload'];
    attrs.forEach((attr) => {
      element.querySelectorAll(`[${attr}]`).forEach((el) => el.removeAttribute(attr));
    });

    WebImporter.DOMUtils.remove(element, ['iframe[src=""]', 'link', 'meta']);
  }
}
