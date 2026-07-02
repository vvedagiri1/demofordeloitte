/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-gallery. Base: cards.
 * Source: https://wknd-trendsetters.site/
 * Container block. Each child card = one row with 2 cells: image (field:image) + text (field:text).
 * Card model: image (reference), text (richtext).
 */
export default function parse(element, { document }) {
  // Each direct child div is a card wrapper.
  const cardEls = Array.from(element.querySelectorAll(':scope > div'));

  // Empty-block guard
  if (cardEls.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  cardEls.forEach((cardEl) => {
    // First cell: image (field:image). imageAlt collapses into <img alt>.
    const image = cardEl.querySelector('img');
    const imageCell = [];
    if (image) {
      imageCell.push(document.createComment(' field:image '));
      imageCell.push(image);
    }

    // Second cell: text content (field:text) — title, description, CTA if present.
    const heading = cardEl.querySelector('h1, h2, h3, h4, h5, h6, [class*="heading"]');
    const paragraphs = Array.from(cardEl.querySelectorAll('p'));
    const cta = cardEl.querySelector('a.button, a.text-link, .button-group a');

    const textCell = [];
    if (heading) textCell.push(heading);
    paragraphs.forEach((p) => textCell.push(p));
    if (cta && !textCell.includes(cta)) textCell.push(cta);

    // Only add field hint when the text cell has content; empty cells get no hint.
    if (textCell.length > 0) {
      textCell.unshift(document.createComment(' field:text '));
    }

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
