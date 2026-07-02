/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-intro. Base: hero.
 * Source: https://wknd-trendsetters.site/
 * Model fields: image (reference), imageAlt (collapsed), text (richtext)
 * Structure: 1 column, 3 rows (block name, image, text)
 */
export default function parse(element, { document }) {
  // --- Extract content (validated against source.html) ---
  // Text content lives in the first grid child; imagery in the second grid child.
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = element.querySelector('p.subheading, p[class*="subheading"], p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));

  // Background/hero image — use the first cover image as the primary image field.
  const image = element.querySelector('img.cover-image, img');

  // --- Build cells (1 column, 3 rows) ---
  const cells = [];

  // Row 2: image (field:image). imageAlt collapses into the <img alt> attribute.
  const imageCell = [];
  if (image) {
    imageCell.push(document.createComment(' field:image '));
    imageCell.push(image);
  }
  cells.push([imageCell]);

  // Row 3: text content (field:text — richtext holding heading, subheading, CTAs).
  const textCell = [];
  textCell.push(document.createComment(' field:text '));
  if (heading) textCell.push(heading);
  if (subheading) textCell.push(subheading);
  ctaLinks.forEach((a) => textCell.push(a));
  cells.push([textCell]);

  // Empty-block guard
  if (!heading && !subheading && !image) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-intro', cells });
  element.replaceWith(block);
}
