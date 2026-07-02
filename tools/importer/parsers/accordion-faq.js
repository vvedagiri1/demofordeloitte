/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq. Base: accordion.
 * Source: https://wknd-trendsetters.site/
 * Container block: 2 columns. Each <details> item = one row.
 *   Cell 1: summary (field:summary) — the question.
 *   Cell 2: text (field:text) — the answer richtext.
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll(':scope > details.faq-item, :scope > details'));

  // Empty-block guard
  if (items.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  items.forEach((item) => {
    // Cell 1: summary/question. Prefer the inner span text (excludes the icon svg).
    const summaryEl = item.querySelector('summary.faq-question, summary');
    const summaryCell = [];
    if (summaryEl) {
      const span = summaryEl.querySelector('span');
      const questionText = (span ? span.textContent : summaryEl.textContent).trim();
      if (questionText) {
        const p = document.createElement('p');
        p.textContent = questionText;
        summaryCell.push(document.createComment(' field:summary '));
        summaryCell.push(p);
      }
    }

    // Cell 2: answer richtext.
    const answerEl = item.querySelector('.faq-answer');
    const textCell = [];
    if (answerEl) {
      const answerNodes = Array.from(answerEl.childNodes).filter(
        (n) => n.nodeType !== 3 || n.textContent.trim() !== '',
      );
      if (answerNodes.length > 0) {
        textCell.push(document.createComment(' field:text '));
        answerNodes.forEach((n) => textCell.push(n));
      }
    }

    cells.push([summaryCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
