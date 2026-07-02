/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-article. Base: cards.
 * Source: https://wknd-trendsetters.site/
 * Container block. Each card = one row with 2 cells: image (field:image) + text (field:text).
 * Card model: image (reference), text (richtext). Source cards are <a class="article-card"> links.
 */
export default function parse(element, { document }) {
  // Each card is an anchor (or div fallback) directly under the grid.
  let cardEls = Array.from(element.querySelectorAll(':scope > a.article-card, :scope > .article-card'));
  if (cardEls.length === 0) {
    cardEls = Array.from(element.querySelectorAll(':scope > a, :scope > div'));
  }

  // Empty-block guard
  if (cardEls.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  cardEls.forEach((cardEl) => {
    const href = cardEl.getAttribute('href');

    // First cell: image (field:image).
    const image = cardEl.querySelector('img');
    const imageCell = [];
    if (image) {
      imageCell.push(document.createComment(' field:image '));
      imageCell.push(image);
    }

    // Second cell: text (field:text) — meta (tag/date) + heading, heading linked to card href.
    const textCell = [];
    const meta = cardEl.querySelector('.article-card-meta');
    const heading = cardEl.querySelector('h1, h2, h3, h4, h5, h6, [class*="heading"]');

    const contentNodes = [];
    if (meta) contentNodes.push(meta);
    if (heading) {
      if (href) {
        const link = document.createElement('a');
        link.setAttribute('href', href);
        link.append(...heading.childNodes);
        heading.append(link);
      }
      contentNodes.push(heading);
    }

    if (contentNodes.length > 0) {
      textCell.push(document.createComment(' field:text '));
      contentNodes.forEach((n) => textCell.push(n));
    }

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
