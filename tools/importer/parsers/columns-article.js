/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-article. Base: columns.
 * Source: https://wknd-trendsetters.site/
 * Columns block: 2 columns, 1 content row. NO field hints (Columns block exception).
 */
export default function parse(element, { document }) {
  // Direct children of the grid layout become the columns.
  let columns = Array.from(element.querySelectorAll(':scope > div'));

  // Fallback: if no direct div children, treat the element's children as columns.
  if (columns.length === 0) {
    columns = Array.from(element.children);
  }

  // Empty-block guard
  if (columns.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Single content row where each direct child is a column cell.
  const cells = [columns];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-article', cells });
  element.replaceWith(block);
}
