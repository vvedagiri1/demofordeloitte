/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-banner. Base: hero.
 * Source: https://wknd-trendsetters.site/
 * Model fields: image (reference), imageAlt (collapsed), text (richtext).
 * Structure: 1 column, 3 rows (block name, background image, text).
 */
export default function parse(element, { document }) {
  // Background image (overlay hero image).
  const image = element.querySelector('img.cover-image, img[class*="overlay"], img');

  // Text content lives in the card body.
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
  const subheading = element.querySelector('p.subheading, p[class*="subheading"], p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));

  // Empty-block guard
  if (!heading && !subheading && !image) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (field:image). imageAlt collapses into <img alt>.
  const imageCell = [];
  if (image) {
    imageCell.push(document.createComment(' field:image '));
    imageCell.push(image);
  }
  cells.push([imageCell]);

  // Row 3: text content (field:text richtext).
  const textCell = [];
  textCell.push(document.createComment(' field:text '));
  if (heading) textCell.push(heading);
  if (subheading) textCell.push(subheading);
  ctaLinks.forEach((a) => textCell.push(a));
  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
