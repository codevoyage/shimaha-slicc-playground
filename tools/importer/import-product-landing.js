/* eslint-disable */
/* global WebImporter */

// Import script for the Agibank "product-landing" template (agibank.com.br).
// Only the Agibank transformers are imported: the other transformers in this project belong to
// other sites and would strip content these pages need.
import heroBannerParser from './parsers/hero-banner.js';
import columnsMediaParser from './parsers/columns-media.js';
import carouselProductsParser from './parsers/carousel-products.js';
import cardsProductParser from './parsers/cards-product.js';
import columnsComparisonParser from './parsers/columns-comparison.js';
import cardsStepsParser from './parsers/cards-steps.js';
import faqAccordionParser from './parsers/faq-accordion.js';
import ctaBannerParser from './parsers/cta-banner.js';
import columnsPromoParser from './parsers/columns-promo.js';
import fgtsCalculatorParser from './parsers/fgts-calculator.js';
import ctaBandParser from './parsers/cta-band.js';
import leadFormParser from './parsers/lead-form.js';
import agibankCleanupTransformer from './transformers/agibank-cleanup.js';
import agibankSectionsTransformer from './transformers/agibank-sections.js';

const PAGE_TEMPLATE = {
  "name": "product-landing",
  "urls": [
    "https://agibank.com.br/beneficio-inss",
    "https://agibank.com.br/conta-corrente",
    "https://agibank.com.br/emprestimo-fgts",
    "https://agibank.com.br/seguros",
    "https://agibank.com.br/cartoes",
    "https://agibank.com.br/pix",
    "https://agibank.com.br/emprestimo-pessoal",
    "https://agibank.com.br/emprestimo"
  ],
  "description": "Product landing page: hero banner, product cards, benefit tiles or steps, FAQ accordion, CTA banner, digital/physical promo and related-product cards",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [
        "main > section[data-slice-type=\"banner_hero\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/emprestimo-fgts": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/seguros": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section.overflow-hidden.bg-primary-100.md\\:flex.md\\:items-center.md\\:justify-center"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "main > section[data-slice-type=\"intro_cta_with_image\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.py-8.bg-white"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section.py-8.bg-white"
        ],
        "https://agibank.com.br/seguros": [
          "body > main > section.py-8.bg-white"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section.py-8.bg-white"
        ]
      }
    },
    {
      "name": "carousel-products",
      "instances": [
        "#carrousel-container > div.overflow-hidden"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "#carrousel-container > div.overflow-hidden"
        ],
        "https://agibank.com.br/emprestimo-fgts": [
          "#carrousel-container > div.overflow-hidden"
        ],
        "https://agibank.com.br/cartoes": [
          "#carrousel-container > div.overflow-hidden"
        ],
        "https://agibank.com.br/emprestimo": [
          "#carrousel-container > div.overflow-hidden"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "main > section[data-slice-type=\"vantagens\"] > div > div.mx-4.flex.h-auto.w-auto.flex-col",
        "main > section[data-slice-type=\"cards_produtos\"] > div > div.flex.h-auto.w-auto.flex-col.text-white",
        "main > section[data-slice-type=\"feature_cards_carousel\"]:has(> div > #carrousel-container > div > div.flex-wrap)"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(11) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section:nth-child(3) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(6) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(10) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/emprestimo-fgts": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section.mt-6.flex.flex-col.items-center.justify-center.md\\:mb-4 > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/seguros": [
          "body > main > section.mt-6.flex.flex-col.items-center.justify-center.py-10.md\\:mt-10",
          "body > main > section:nth-child(5) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(7) > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(10) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(11) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section.py-6.flex.flex-col.items-center.justify-center.bg-\\[var\\(--slice-bg-color\\)\\].md\\:py-10 > div > div.mx-4.flex.h-auto.w-auto.flex-col.md\\:flex-row.md\\:items-stretch",
          "body > main > section:nth-child(9) > div > div.flex.h-auto.w-auto.flex-col.text-white.md\\:items-end.desktop\\:flex-row.desktop\\:items-stretch"
        ]
      }
    },
    {
      "name": "columns-comparison",
      "instances": [
        "main > section[data-slice-type=\"comparison_cards\"] > div > div.mt-16.flex.flex-wrap"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.flex.flex-col.items-center.p-6 > div > div.mt-16.flex.min-h-\\[356px\\].flex-wrap.items-stretch.justify-center.gap-2.md\\:min-h-\\[296px\\].md\\:flex-row"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section.flex.flex-col.items-center.p-6 > div > div.mt-16.flex.min-h-\\[356px\\].flex-wrap.items-stretch.justify-center.gap-2.md\\:min-h-\\[296px\\].md\\:flex-row"
        ]
      }
    },
    {
      "name": "cards-steps",
      "instances": [
        "main > section[data-slice-type=\"benefit_cards\"] > div > div > div.mt-3.flex.flex-col"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
        ],
        "https://agibank.com.br/emprestimo-fgts": [
          "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section.flex.flex-col.items-center.bg-\\[var\\(--slice-bg-color\\)\\].py-\\[42px\\] > div > div > div.mt-3.flex.flex-col.items-center.justify-center.md\\:flex-row.md\\:flex-wrap"
        ]
      }
    },
    {
      "name": "faq-accordion",
      "instances": [
        "main > section[data-slice-type=\"faq\"] > div.mx-auto.max-w-\\[768px\\]"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section.px-auto.my-16.overflow-hidden.md\\:my-\\[60px\\] > div.mx-auto.my-10.max-w-\\[768px\\].content-center.justify-center.px-4.text-start"
        ]
      }
    },
    {
      "name": "cta-banner",
      "instances": [
        "main > section[data-slice-type=\"media_left_cta\"]"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section:nth-child(9)"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section:nth-child(8)"
        ],
        "https://agibank.com.br/seguros": [
          "body > main > section:nth-child(8)"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section:nth-child(9)"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section:nth-child(7)"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section:nth-child(7)"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section:nth-child(7)"
        ]
      }
    },
    {
      "name": "columns-promo",
      "instances": [
        "main > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2)"
      ],
      "pageInstances": {
        "https://agibank.com.br/beneficio-inss": [
          "body > main > section:nth-child(10)"
        ],
        "https://agibank.com.br/conta-corrente": [
          "body > main > section:nth-child(9)"
        ],
        "https://agibank.com.br/emprestimo-fgts": [
          "body > main > section:nth-child(8)"
        ],
        "https://agibank.com.br/seguros": [
          "body > main > section:nth-child(9)"
        ],
        "https://agibank.com.br/cartoes": [
          "body > main > section:nth-child(10)"
        ],
        "https://agibank.com.br/pix": [
          "body > main > section:nth-child(8)"
        ],
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section:nth-child(8)"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section:nth-child(8)"
        ]
      }
    },
    {
      "name": "fgts-calculator",
      "instances": [
        "main > section[data-slice-type=\"fgts_simulate\"] > div.flex.w-full.flex-col.gap-16"
      ],
      "pageInstances": {
        "https://agibank.com.br/emprestimo-fgts": [
          "body > main > section.relative.mt-6.flex.max-w-screen-web.flex-col.items-center.gap-4.justify-self-center > div.flex.w-full.flex-col.justify-center.gap-16.md\\:flex-row"
        ]
      }
    },
    {
      "name": "cta-band",
      "instances": [
        "main > section[data-slice-type=\"callout_with_button\"]:has(> article > div > a)"
      ],
      "pageInstances": {
        "https://agibank.com.br/seguros": [
          "body > main > section.flex.items-center.justify-center.bg-\\[\\#7CE045\\]"
        ]
      }
    },
    {
      "name": "lead-form",
      "instances": [
        "main > section[data-slice-type=\"form_relacional\"] > section > div.w-full.max-w-\\[1400px\\]"
      ],
      "pageInstances": {
        "https://agibank.com.br/emprestimo-pessoal": [
          "body > main > section:nth-child(3) > section > div.w-full.max-w-\\[1400px\\]"
        ],
        "https://agibank.com.br/emprestimo": [
          "body > main > section:nth-child(3) > section > div.w-full.max-w-\\[1400px\\]"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "hero",
      "name": "Hero banner",
      "selector": [
        "main > section[data-slice-type=\"banner_hero\"]"
      ],
      "style": "brand-blue",
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "intro",
      "name": "Intro text with CTA",
      "selector": [
        "main > section[data-slice-type=\"what_is\"]"
      ],
      "style": "centered",
      "blocks": [],
      "defaultContent": [
        "main > section[data-slice-type=\"what_is\"] > div > div",
        "main > section[data-slice-type=\"what_is\"] > div > a"
      ]
    },
    {
      "id": "fgts-simulator",
      "name": "FGTS simulator",
      "selector": [
        "main > section[data-slice-type=\"fgts_simulate\"]"
      ],
      "style": null,
      "blocks": [
        "fgts-calculator"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"fgts_simulate\"] > div.mb-8"
      ]
    },
    {
      "id": "loan-lead-form",
      "name": "Loan lead form",
      "selector": [
        "main > section[data-slice-type=\"form_relacional\"]"
      ],
      "style": null,
      "blocks": [
        "lead-form"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"form_relacional\"] > section > div.mb-\\[60px\\]"
      ]
    },
    {
      "id": "media-text",
      "name": "Text and image panel",
      "selector": [
        "main > section[data-slice-type=\"intro_cta_with_image\"]"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "product-carousel",
      "name": "Product carousel or product grid",
      "selector": [
        "main > section[data-slice-type=\"feature_cards_carousel\"]"
      ],
      "style": null,
      "blocks": [
        "carousel-products",
        "cards-product"
      ],
      "defaultContent": []
    },
    {
      "id": "benefit-cards",
      "name": "Benefit or product cards",
      "selector": [
        "main > section[data-slice-type=\"vantagens\"]"
      ],
      "style": null,
      "blocks": [
        "cards-product"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"vantagens\"] > div > div.mb-5",
        "main > section[data-slice-type=\"vantagens\"] > div > div.flex.w-full.max-w-\\[1400px\\].items-center.justify-center"
      ]
    },
    {
      "id": "benefit-cards-2",
      "name": "Second benefit or product cards",
      "selector": [
        "main > section[data-slice-type=\"vantagens\"] ~ section[data-slice-type=\"vantagens\"]"
      ],
      "style": null,
      "blocks": [
        "cards-product"
      ],
      "defaultContent": []
    },
    {
      "id": "comparison",
      "name": "Credit comparison",
      "selector": [
        "main > section[data-slice-type=\"comparison_cards\"]"
      ],
      "style": null,
      "blocks": [
        "columns-comparison"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"comparison_cards\"] > div > div.flex.flex-col.items-center.justify-center.gap-6.text-center"
      ]
    },
    {
      "id": "steps",
      "name": "How-to steps",
      "selector": [
        "main > section[data-slice-type=\"benefit_cards\"]"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-steps"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"benefit_cards\"] > div > div > h2",
        "main > section[data-slice-type=\"benefit_cards\"] > div > div > div.mt-3.text-center"
      ]
    },
    {
      "id": "green-band",
      "name": "Green promo band",
      "selector": [
        "main > section[data-slice-type=\"callout_with_button\"]"
      ],
      "style": "lime-green",
      "blocks": [
        "cta-band"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"callout_with_button\"]:not(:has(> article > div > a)) > article > div.text-left > div"
      ]
    },
    {
      "id": "faq",
      "name": "FAQ",
      "selector": [
        "main > section[data-slice-type=\"faq\"]"
      ],
      "style": null,
      "blocks": [
        "faq-accordion"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"faq\"] > div.text-center.text-primary-100 > div",
        "main > section[data-slice-type=\"faq\"] > div.h-fill",
        "main > section[data-slice-type=\"faq\"] > div.content-center.text-center:not(.h-fill) > div"
      ]
    },
    {
      "id": "cta-banner",
      "name": "CTA banner",
      "selector": [
        "main > section[data-slice-type=\"media_left_cta\"]"
      ],
      "style": null,
      "blocks": [
        "cta-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "app-promo",
      "name": "Digital and physical promo",
      "selector": [
        "main > section:not([data-slice-type]):has(> div > article.md\\:grid-cols-2)"
      ],
      "style": null,
      "blocks": [
        "columns-promo"
      ],
      "defaultContent": []
    },
    {
      "id": "related-products",
      "name": "Other products",
      "selector": [
        "main > section[data-slice-type=\"cards_produtos\"]"
      ],
      "style": null,
      "blocks": [
        "cards-product"
      ],
      "defaultContent": [
        "main > section[data-slice-type=\"cards_produtos\"] > div > div.mb-5"
      ]
    },
    {
      "id": "product-disclaimer",
      "name": "Additional product information",
      "selector": [
        "main > section[data-slice-type=\"informacao_adicional_do_produto\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "main > section[data-slice-type=\"informacao_adicional_do_produto\"] > div > div > div"
      ]
    }
  ],
  "pageCleanup": {
    "https://agibank.com.br/beneficio-inss": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/conta-corrente": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/emprestimo-fgts": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/seguros": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/pix": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/emprestimo-pessoal": [
      "#privacytools-banner-consent"
    ],
    "https://agibank.com.br/emprestimo": [
      "#privacytools-banner-consent"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'columns-media': columnsMediaParser,
  'carousel-products': carouselProductsParser,
  'cards-product': cardsProductParser,
  'columns-comparison': columnsComparisonParser,
  'cards-steps': cardsStepsParser,
  'faq-accordion': faqAccordionParser,
  'cta-banner': ctaBannerParser,
  'columns-promo': columnsPromoParser,
  'fgts-calculator': fgtsCalculatorParser,
  'cta-band': ctaBandParser,
  'lead-form': leadFormParser,
};

PAGE_TEMPLATE.blocks.forEach((b) => {
  if (!parsers[b.name]) throw new Error(`Missing parser for block "${b.name}"`);
});

// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [agibankSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
const transformers = [agibankCleanupTransformer, ...lateTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
