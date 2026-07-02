/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters site-wide cleanup.
 * Removes non-authorable site chrome (nav, footer, skip link, breadcrumbs).
 * All selectors verified against migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // No cookie banners / overlays / modals present in captured DOM.
    // Nothing blocks block parsing here.
  }
  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (verified in cleaned.html):
    //  - <a class="skip-link"> "Skip to main content"
    //  - <div class="navbar"> top navigation + mega menu (before <main>)
    //  - <footer class="footer inverse-footer"> site footer (after <main>)
    //  - <div class="breadcrumbs"> inside the Featured story section
    WebImporter.DOMUtils.remove(element, [
      '.skip-link',
      '.navbar',
      'footer.footer',
      '.breadcrumbs',
    ]);
  }
}
