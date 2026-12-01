/* eslint-disable */
/* global WebImporter */

// Import script for the Texaco "product-detail" template (se.texacolubricants.com product pages).
// Only the Texaco transformers are imported: the other transformers in this project belong to other
// sites and would strip content these pages need.
import accordionParser from './parsers/accordion.js';
import cardsIconLinksParser from './parsers/cards-icon-links.js';
import carouselEquipmentTypesParser from './parsers/carousel-equipment-types.js';
import columnsSubnavParser from './parsers/columns-subnav.js';
import texacoCleanupTransformer from './transformers/texaco-cleanup.js';
import texacoSectionsTransformer from './transformers/texaco-sections.js';

const PAGE_TEMPLATE = {
  "name": "product-detail",
  "urls": [
    "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html",
    "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html",
    "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html",
    "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html",
    "https://se.texacolubricants.com/sv_se/home/products/aries.html",
    "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html",
    "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html",
    "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html",
    "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html",
    "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html",
    "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html",
    "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html",
    "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html",
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html",
    "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html",
    "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html",
    "https://se.texacolubricants.com/sv_se/home/products/e-drive.html",
    "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html",
    "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html",
    "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html",
    "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html",
    "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html",
    "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html",
    "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html",
    "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html",
    "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html",
    "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html",
    "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html",
    "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/hydra.html",
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html",
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html",
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html",
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html",
    "https://se.texacolubricants.com/sv_se/home/products/meropa.html",
    "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html",
    "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html",
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html",
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html",
    "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html",
    "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html",
    "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html",
    "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html",
    "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html",
    "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html",
    "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html",
    "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html",
    "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html",
    "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html",
    "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html",
    "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html",
    "https://se.texacolubricants.com/sv_se/home/products/texatherm.html",
    "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html",
    "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html",
    "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html",
    "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html",
    "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html",
    "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html",
    "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html",
    "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html",
    "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html",
    "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html",
    "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html",
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html"
  ],
  "description": "Product page that opens with a centred red heading over a product image, followed by in-page anchor links, expandable detail panels, PDS/SDS downloads and where-to-buy icon links",
  "blocks": [
    {
      "name": "carousel-equipment-types",
      "instances": [
        ".pdp-header .fast-facts"
      ],
      "pageInstances": {
        "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
          "#features"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
          "#features"
        ]
      }
    },
    {
      "name": "columns-subnav",
      "instances": [
        ".sticky-nav"
      ],
      "pageInstances": {
        "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.sticky-nav"
        ]
      }
    },
    {
      "name": "accordion",
      "instances": [
        ".applications__list"
      ]
    },
    {
      "name": "cards-icon-links",
      "instances": [
        ".contact-tiles-component__tiles--texaco",
        ".contact-tiles-component--locator-texaco .contact-tiles-component__tiles"
      ],
      "pageInstances": {
        "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
          "#main-content > div.container-fluid.theme--texaco > div.row.contact-tiles-component.contact-tiles-component--texaco > div > div.contact-tiles-component__tiles.contact-tiles-component__tiles--texaco.items-per-row-2",
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ],
        "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
          "#main-content > div.container-fluid.theme--texaco > div:nth-child(4) > div > div > div.contact-tiles-component__tiles.items-per-row-3"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "product-header",
      "name": "Product header",
      "selector": [
        ".pdp-header"
      ],
      "style": "light-grey",
      "blocks": [
        "carousel-equipment-types"
      ],
      "defaultContent": [
        ".pdp-header__block__logo",
        ".pdp-header__block__title",
        ".pdp-header__block__description",
        ".pdp-header__block__product-image",
        ".pdp-header__block__product-summary"
      ]
    },
    {
      "id": "page-nav",
      "name": "In-page anchor links",
      "selector": [
        ".sticky-nav"
      ],
      "style": "grey-band",
      "blocks": [
        "columns-subnav"
      ],
      "defaultContent": []
    },
    {
      "id": "product-details",
      "name": "Product detail panels",
      "selector": [
        ".applications__container:has(.applications__list)"
      ],
      "style": null,
      "blocks": [
        "accordion"
      ],
      "defaultContent": []
    },
    {
      "id": "downloads",
      "name": "PDS and SDS downloads",
      "selector": [
        ".contact-tiles-component--texaco:not(.contact-tiles-component--locator-texaco)"
      ],
      "style": null,
      "blocks": [
        "cards-icon-links"
      ],
      "defaultContent": [
        ".contact-tiles-component__pds-sds-text"
      ]
    },
    {
      "id": "where-to-buy",
      "name": "Where to buy",
      "selector": [
        ".contact-tiles-component--locator-texaco"
      ],
      "style": null,
      "blocks": [
        "cards-icon-links"
      ],
      "defaultContent": [
        ".contact-tiles-component--locator-texaco .contact-tiles-component__title"
      ]
    }
  ],
  "pageCleanup": {
    "https://se.texacolubricants.com/sv_se/home/products/1000-thf.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/PMO-Premium.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/antifreeze_coolant-concentrate.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/aries-xlx-32.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/aries.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/atf-hd-389.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/black-pearl-sri-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/black-pearl-syn-hd-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/brake-fluid-dot-4.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/capella-a-68.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/capella-hfc.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/capella-low-temp-ab.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/capella-premium-68.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/capella-wf.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-de-100.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-elitesyn-mgx.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-220.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-hipersyn-oil-46.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-pag.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-pao.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/cetus-vdl.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-aw.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-aw.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-es-46.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-bio-elitesyn-pe-46.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-elitesyn-aw.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-hydraulic-oil-aw.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-gear-oil-100.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-ea-hydraulic-oil-100.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/clarity-synthetic-hydraulic-oil-aw.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/copper-grease-9143.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/e-axle-sae-75w-85.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/e-drive.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/e-thermal-fluid.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/egn-antifreeze_coolant.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/egx-antifreeze_coolant.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/gear-oil-gl-4.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/geartex-ep-5.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/geartex-ls.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/geartex-s4.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/geartex-s5-75w-140.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/glytex-hfc-46.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ep.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/gst-advantage-ro.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/gst-ep.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-8200-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hydra.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-5606.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-hvi.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hydraulic-oil-k.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-bio-elitesyn-hd.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-ep-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-hm-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-ep-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-00.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-na-xd-1.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd-2-m3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/marfak-xd.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-wl-320.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-ws.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa-elitesyn-xm.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa-wg.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa-xl.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/meropa.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/metal-protective-oil-l.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/mtf-94.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multi-vehicle-atf-6.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-cg.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-0-m3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-000.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep-2-m3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-ep.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-00_000.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-hm-3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-premium-3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-t-ep-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/multifak-xd-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/omnis-220.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/pgx-antifreeze_coolant--premixed-3367.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-ashless-8401.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-hd-lvz.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-hd.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-hdz-lt.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-hdz.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-hees-46.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rando-wm-32.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/regal-ep.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/regal-sgt-22.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/rykon-mp-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-cg-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-1_.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep-2.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-ep.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-hd-1.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-hm-3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/starplex-syn-hd-15.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/super-universal-tractor-oil-extra.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/synstar-hydraulic-hfdu.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texaco-motor-oil.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texaform-cr-3.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texaform-pr.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texatherm-ht-22.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texatherm.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texclad-eps-1.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-0.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texclad-xds-00_000.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/texpar-cno.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/textran-v-32.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/transformer-oil-uninhibited.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/ursa-heavy-duty-monograde.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/vartech-industrial-system-cleaner.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/way-lubricant-x.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-100-motor-oil-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-le-synthetic-sae-5w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-slk-sae-15w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-sng-15w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-ld-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xle-sae-10w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-fa-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sae-5w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-xsp-sd-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-10w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-600-adf-sae-15w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gear-cga-sae-80w-90.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gear-tdl.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-e-sae-15w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-s-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-gold-ultra-t-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xdt-sae-75w-90.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-amt-xv.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-hd.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-atf-xv.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-hd-sae-75w-90.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-gear-xs-sae-75w-140.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-mtf-xz-sae-75w-80.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-tdl-sae-75w-90.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-syn-thf-xc.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce-fd-sae-60.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-torqforce.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-xlc-antifreezecoolant.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-xli-corrosion-inhibitor--concentrate.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-4t-motorcycle-oil-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ef-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-ms-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-0w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-energy-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-extra-sae-10w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-multi-vehicle-atf.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-outboard-2t.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-bm-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-0w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-f-sae-5w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-fv-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-m-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-mg-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-p-sae-0w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-rn-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-16.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-sae-0w-20.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-0w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-v-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-prods-vb-sae-0w-20-new-formulation.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-super-2t-x.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-r-sae-5w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-s-sae-5w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-0w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-ultra-sae-5w-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/havoline-xli.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-5200-low-ash-gas-engine-oil.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-6500-lfg-gas-engine-oil.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-7200-low-ash-gas-engine-oil-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9200-low-ash-gas-engine-oil-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9300-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9500-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/hdax-9700-sae-40.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/techron-concentrate-plus.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/techron-d-concentrate.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ],
    "https://se.texacolubricants.com/sv_se/home/products/delo-400-rde-sae-10w-30.html": [
      "#country-modal",
      "#search-modal",
      "div.modal.modal-video"
    ]
  }
};

const parsers = {
  accordion: accordionParser,
  'cards-icon-links': cardsIconLinksParser,
  'carousel-equipment-types': carouselEquipmentTypesParser,
  'columns-subnav': columnsSubnavParser,
};

PAGE_TEMPLATE.blocks.forEach((b) => {
  if (!parsers[b.name]) throw new Error(`Missing parser for block "${b.name}"`);
});

// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [texacoSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
const transformers = [texacoCleanupTransformer, ...lateTransformers];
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
