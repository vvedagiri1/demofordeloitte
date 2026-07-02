/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-intro.js
  function parse(element, { document }) {
    const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
    const subheading = element.querySelector('p.subheading, p[class*="subheading"], p');
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a, a.button"));
    const image = element.querySelector("img.cover-image, img");
    const cells = [];
    const imageCell = [];
    if (image) {
      imageCell.push(document.createComment(" field:image "));
      imageCell.push(image);
    }
    cells.push([imageCell]);
    const textCell = [];
    textCell.push(document.createComment(" field:text "));
    if (heading) textCell.push(heading);
    if (subheading) textCell.push(subheading);
    ctaLinks.forEach((a) => textCell.push(a));
    cells.push([textCell]);
    if (!heading && !subheading && !image) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-intro", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-article.js
  function parse2(element, { document }) {
    let columns = Array.from(element.querySelectorAll(":scope > div"));
    if (columns.length === 0) {
      columns = Array.from(element.children);
    }
    if (columns.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [columns];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    const cardEls = Array.from(element.querySelectorAll(":scope > div"));
    if (cardEls.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cardEls.forEach((cardEl) => {
      const image = cardEl.querySelector("img");
      const imageCell = [];
      if (image) {
        imageCell.push(document.createComment(" field:image "));
        imageCell.push(image);
      }
      const heading = cardEl.querySelector('h1, h2, h3, h4, h5, h6, [class*="heading"]');
      const paragraphs = Array.from(cardEl.querySelectorAll("p"));
      const cta = cardEl.querySelector("a.button, a.text-link, .button-group a");
      const textCell = [];
      if (heading) textCell.push(heading);
      paragraphs.forEach((p) => textCell.push(p));
      if (cta && !textCell.includes(cta)) textCell.push(cta);
      if (textCell.length > 0) {
        textCell.unshift(document.createComment(" field:text "));
      }
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const panes = Array.from(element.querySelectorAll(".tabs-content > .tab-pane"));
    const menuLinks = Array.from(element.querySelectorAll(".tab-menu .tab-menu-link"));
    if (panes.length === 0 && menuLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    const count = Math.max(panes.length, menuLinks.length);
    for (let i = 0; i < count; i += 1) {
      const pane = panes[i];
      const menu = menuLinks[i];
      const labelCell = [];
      let labelText = "";
      if (menu) {
        const strong = menu.querySelector("strong");
        labelText = (strong ? strong.textContent : menu.textContent).trim();
      }
      if (!labelText && pane) {
        const paneName = pane.querySelector("strong");
        if (paneName) labelText = paneName.textContent.trim();
      }
      if (labelText) {
        const p = document.createElement("p");
        p.textContent = labelText;
        labelCell.push(p);
      }
      const contentCell = [];
      if (pane) {
        const image = pane.querySelector("img");
        if (image) {
          contentCell.push(document.createComment(" field:content_image "));
          contentCell.push(image);
        }
        const textBlocks = Array.from(pane.querySelectorAll(":scope > .grid-layout > div")).filter((d) => !d.querySelector("img"));
        if (textBlocks.length > 0) {
          contentCell.push(document.createComment(" field:content_richtext "));
          textBlocks.forEach((d) => contentCell.push(d));
        }
      }
      cells.push([labelCell, contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document }) {
    let cardEls = Array.from(element.querySelectorAll(":scope > a.article-card, :scope > .article-card"));
    if (cardEls.length === 0) {
      cardEls = Array.from(element.querySelectorAll(":scope > a, :scope > div"));
    }
    if (cardEls.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cardEls.forEach((cardEl) => {
      const href = cardEl.getAttribute("href");
      const image = cardEl.querySelector("img");
      const imageCell = [];
      if (image) {
        imageCell.push(document.createComment(" field:image "));
        imageCell.push(image);
      }
      const textCell = [];
      const meta = cardEl.querySelector(".article-card-meta");
      const heading = cardEl.querySelector('h1, h2, h3, h4, h5, h6, [class*="heading"]');
      const contentNodes = [];
      if (meta) contentNodes.push(meta);
      if (heading) {
        if (href) {
          const link = document.createElement("a");
          link.setAttribute("href", href);
          link.append(...heading.childNodes);
          heading.append(link);
        }
        contentNodes.push(heading);
      }
      if (contentNodes.length > 0) {
        textCell.push(document.createComment(" field:text "));
        contentNodes.forEach((n) => textCell.push(n));
      }
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const items = Array.from(element.querySelectorAll(":scope > details.faq-item, :scope > details"));
    if (items.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    items.forEach((item) => {
      const summaryEl = item.querySelector("summary.faq-question, summary");
      const summaryCell = [];
      if (summaryEl) {
        const span = summaryEl.querySelector("span");
        const questionText = (span ? span.textContent : summaryEl.textContent).trim();
        if (questionText) {
          const p = document.createElement("p");
          p.textContent = questionText;
          summaryCell.push(document.createComment(" field:summary "));
          summaryCell.push(p);
        }
      }
      const answerEl = item.querySelector(".faq-answer");
      const textCell = [];
      if (answerEl) {
        const answerNodes = Array.from(answerEl.childNodes).filter(
          (n) => n.nodeType !== 3 || n.textContent.trim() !== ""
        );
        if (answerNodes.length > 0) {
          textCell.push(document.createComment(" field:text "));
          answerNodes.forEach((n) => textCell.push(n));
        }
      }
      cells.push([summaryCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    const image = element.querySelector('img.cover-image, img[class*="overlay"], img');
    const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
    const subheading = element.querySelector('p.subheading, p[class*="subheading"], p');
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a, a.button"));
    if (!heading && !subheading && !image) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    const imageCell = [];
    if (image) {
      imageCell.push(document.createComment(" field:image "));
      imageCell.push(image);
    }
    cells.push([imageCell]);
    const textCell = [];
    textCell.push(document.createComment(" field:text "));
    if (heading) textCell.push(heading);
    if (subheading) textCell.push(subheading);
    ctaLinks.forEach((a) => textCell.push(a));
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        ".skip-link",
        ".navbar",
        "footer.footer",
        ".breadcrumbs"
      ]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && Array.isArray(template.sections) ? template.sections : [];
      if (sections.length < 2) return;
      const doc = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.appendChild(metaBlock);
        }
        if (i > 0) {
          const hr = doc.createElement("hr");
          sectionEl.parentNode.insertBefore(hr, sectionEl);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND Trendsetters homepage with hero, featured story, image gallery, testimonials tabs, latest articles cards, FAQ accordion, and CTA banner",
    urls: [
      "https://wknd-trendsetters.site/"
    ],
    blocks: [
      {
        name: "hero-intro",
        instances: ["#main-content > header.section.secondary-section > div.container > div.grid-layout"]
      },
      {
        name: "columns-article",
        instances: ["#main-content > section.section:nth-of-type(1) > div.container > div.grid-layout"]
      },
      {
        name: "cards-gallery",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(2) > div.container > div.grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-sm"]
      },
      {
        name: "tabs-testimonial",
        instances: ["#main-content > section.section:nth-of-type(3) > div.container > div.tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(4) > div.container > div.grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-md"]
      },
      {
        name: "accordion-faq",
        instances: ["#main-content > section.section:nth-of-type(5) .faq-list"]
      },
      {
        name: "hero-banner",
        instances: ["#main-content > section.section.inverse-section > div.container > div.grid-layout.desktop-1-column"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero intro",
        selector: "#main-content > header.section.secondary-section",
        style: "light",
        blocks: ["hero-intro"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured story",
        selector: "#main-content > section.section:nth-of-type(1)",
        style: "light",
        blocks: ["columns-article"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Image gallery",
        selector: "#main-content > section.section.secondary-section:nth-of-type(2)",
        style: "light",
        blocks: ["cards-gallery"],
        defaultContent: [
          "#main-content > section.section.secondary-section:nth-of-type(2) > div.container > div.utility-text-align-center.utility-margin-bottom-8rem > h2.h2-heading",
          "#main-content > section.section.secondary-section:nth-of-type(2) > div.container > div.utility-text-align-center.utility-margin-bottom-8rem > p.paragraph-lg"
        ]
      },
      {
        id: "section-4",
        name: "Testimonials",
        selector: "#main-content > section.section:nth-of-type(3)",
        style: "light",
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest articles",
        selector: "#main-content > section.section.secondary-section:nth-of-type(4)",
        style: "light",
        blocks: ["cards-article"],
        defaultContent: [
          "#main-content > section.section.secondary-section:nth-of-type(4) > div.container > div.utility-text-align-center > h2.h2-heading",
          "#main-content > section.section.secondary-section:nth-of-type(4) > div.container > div.utility-text-align-center > p.paragraph-lg"
        ]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "#main-content > section.section:nth-of-type(5)",
        style: "light",
        blocks: ["accordion-faq"],
        defaultContent: [
          "#main-content > section.section:nth-of-type(5) > div.container > div.grid-layout > div > h2.h2-heading",
          "#main-content > section.section:nth-of-type(5) > div.container > div.grid-layout > div > p.subheading"
        ]
      },
      {
        id: "section-7",
        name: "CTA banner",
        selector: "#main-content > section.section.inverse-section",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-intro": parse,
    "columns-article": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-banner": parse7
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath || "/index");
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
