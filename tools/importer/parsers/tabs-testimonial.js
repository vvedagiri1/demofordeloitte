/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial. Base: tabs.
 * Source: https://wknd-trendsetters.site/
 * Container block: 2 columns. Each row = one tab.
 *   Cell 1: Tab Label (title) — tab menu label, no field hint (tabs label).
 *   Cell 2: Tab Content — content_image + content_richtext (grouped content_ prefix).
 * content_headingType is a collapsed Type field (no hint).
 */
export default function parse(element, { document }) {
  const panes = Array.from(element.querySelectorAll('.tabs-content > .tab-pane'));
  const menuLinks = Array.from(element.querySelectorAll('.tab-menu .tab-menu-link'));

  // Empty-block guard
  if (panes.length === 0 && menuLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  const count = Math.max(panes.length, menuLinks.length);

  for (let i = 0; i < count; i += 1) {
    const pane = panes[i];
    const menu = menuLinks[i];

    // --- Cell 1: Tab label (from the tab menu button; fall back to pane name) ---
    const labelCell = [];
    let labelText = '';
    if (menu) {
      const strong = menu.querySelector('strong');
      labelText = (strong ? strong.textContent : menu.textContent).trim();
    }
    if (!labelText && pane) {
      const paneName = pane.querySelector('strong');
      if (paneName) labelText = paneName.textContent.trim();
    }
    if (labelText) {
      const p = document.createElement('p');
      p.textContent = labelText;
      labelCell.push(p);
    }

    // --- Cell 2: Tab content (content_image + content_richtext) ---
    const contentCell = [];
    if (pane) {
      const image = pane.querySelector('img');
      if (image) {
        contentCell.push(document.createComment(' field:content_image '));
        contentCell.push(image);
      }
      // Richtext: the text block (name, role, quote) — the second grid child.
      const textBlocks = Array.from(pane.querySelectorAll(':scope > .grid-layout > div'))
        .filter((d) => !d.querySelector('img'));
      if (textBlocks.length > 0) {
        contentCell.push(document.createComment(' field:content_richtext '));
        textBlocks.forEach((d) => contentCell.push(d));
      }
    }

    cells.push([labelCell, contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
