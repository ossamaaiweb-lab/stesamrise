// src/server/app.ts
import "dotenv/config";
import express2 from "express";
import fs3 from "fs";
import path3 from "path";

// src/server/routes/adminRoutes.ts
import { Router } from "express";

// src/server/asyncHandler.ts
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// src/server/auth.ts
import crypto2 from "crypto";

// src/server/database.ts
import { neon } from "@neondatabase/serverless";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// src/shared/seedData.ts
var HERO_IMAGE = "/src/assets/images/hero_industrial_supplies_1796311422317.jpg";
var ABOUT_WAREHOUSE_IMAGE = "/src/assets/images/about_industrial_warehouse_1796311423394.jpg";
var DEFAULT_LOGO_URL = "/assets/ste-sam-rise-logo.jpg";
var IMG_PENDANT_LAMP = "/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg";
var IMG_WALL_LAMP = "/src/assets/images/product_modern_wall_lamp_1796317949237.jpg";
var IMG_TABLE_LAMP = "/src/assets/images/product_modern_table_lamp_1796317949932.jpg";
var IMG_CABLES_BREAKERS = "/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg";
var IMG_SWITCHES_LED = "/src/assets/images/cat_switches_led_lighting_1796311422917.jpg";
var IMG_BOLTS_SCREWS = "/src/assets/images/cat_bolts_screws_nuts_1796311422521.jpg";
var IMG_ANCHORS_HW = "/src/assets/images/cat_anchors_hardware_1796311422656.jpg";
var SEED_CATEGORIES = [
  {
    id: "suspensions-modernes",
    slug: "suspensions-modernes",
    name: { fr: "Suspensions Modernes", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0645\u0639\u0644\u0642\u0629 \u0639\u0635\u0631\u064A\u0629" },
    description: {
      fr: "Suspensions LED architecturales en aluminium noir mat et laiton bross\xE9 pour salons, \xEElots et bureaux.",
      ar: "\u062B\u0631\u064A\u0627\u062A \u0648\u0645\u0635\u0627\u0628\u064A\u062D LED \u0645\u0639\u0644\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0645\u0639\u0645\u0627\u0631\u064A \u062D\u062F\u064A\u062B \u0645\u0646 \u0627\u0644\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0646\u062D\u0627\u0633 \u0627\u0644\u0645\u0635\u0642\u0648\u0644."
    },
    image: IMG_PENDANT_LAMP,
    imageFocus: "object-center",
    icon: "lamp-ceiling",
    schematic: "pendant",
    displayOrder: 1,
    published: true,
    subcategories: [
      { fr: "Suspensions cylindriques", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0645\u0639\u0644\u0642\u0629" },
      { fr: "Luminaires \xEElot & comptoir", ar: "\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0637\u0627\u0648\u0644\u0627\u062A \u0648\u0627\u0644\u0641\u0636\u0627\u0621\u0627\u062A" }
    ]
  },
  {
    id: "appliques-murales",
    slug: "appliques-murales",
    name: { fr: "Appliques Murales LED", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u062C\u062F\u0627\u0631\u064A\u0629 \u062D\u062F\u064A\u062B\u0629" },
    description: {
      fr: "Appliques murales design \xE0 \xE9clairage indirect et profil\xE9s lin\xE9aires pour couloirs, fa\xE7ades et s\xE9jours.",
      ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u062C\u062F\u0627\u0631\u064A\u0629 \u0623\u0646\u064A\u0642\u0629 \u0628\u0625\u0636\u0627\u0621\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0648\u062E\u0637\u0648\u0637 \u0639\u0635\u0631\u064A\u0629 \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u063A\u0631\u0641 \u0648\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A."
    },
    image: IMG_WALL_LAMP,
    imageFocus: "object-center",
    icon: "sun",
    schematic: "wallLamp",
    displayOrder: 2,
    published: true,
    subcategories: [
      { fr: "Appliques double faisceau", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u062C\u062F\u0627\u0631\u064A\u0629 \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0625\u0636\u0627\u0621\u0629" },
      { fr: "Appliques lin\xE9aires", ar: "\u0625\u0646\u0627\u0631\u0629 \u062C\u062F\u0627\u0631\u064A\u0629 \u062E\u0637\u064A\u0629" }
    ]
  },
  {
    id: "lampes-bureau-table",
    slug: "lampes-bureau-table",
    name: { fr: "Lampes de Bureau & Table", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0627\u0644\u0645\u0643\u062A\u0628 \u0648\u0627\u0644\u0637\u0627\u0648\u0644\u0629" },
    description: {
      fr: "Lampes LED articul\xE9es et lampes de table minimalistes alliant confort visuel et finitions m\xE9talliques.",
      ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0645\u0643\u062A\u0628 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u0648\u0645\u0635\u0627\u0628\u064A\u062D \u0637\u0627\u0648\u0644\u0629 \u0639\u0635\u0631\u064A\u0629 \u0628\u0625\u0636\u0627\u0621\u0629 \u0645\u0631\u064A\u062D\u0629 \u0648\u062A\u0634\u0637\u064A\u0628 \u0645\u0639\u062F\u0646\u064A \u0631\u0627\u0642\u064D."
    },
    image: IMG_TABLE_LAMP,
    imageFocus: "object-center",
    icon: "lamp-desk",
    schematic: "deskLamp",
    displayOrder: 3,
    published: true,
    subcategories: [
      { fr: "Lampes de bureau articul\xE9es", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0645\u0643\u062A\u0628 \u0645\u0641\u0635\u0644\u064A\u0629" },
      { fr: "Lampes de chevet & salon", ar: "\u0645\u0635\u0627\u0628\u064A\u062D \u0637\u0627\u0648\u0644\u0627\u062A \u0648\u0635\u0627\u0644\u0648\u0646\u0627\u062A" }
    ]
  },
  {
    id: "materiel-electrique",
    slug: "materiel-electrique",
    name: { fr: "Mat\xE9riel \xC9lectrique", ar: "\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629" },
    description: {
      fr: "Coffrets de distribution, bo\xEEtes de d\xE9rivation, conduits et accessoires pour installations domestiques.",
      ar: "\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0648\u0632\u064A\u0639\u060C \u0639\u0644\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0644\u060C \u0627\u0644\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u0648\u0627\u0642\u064A\u0629 \u0648\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629."
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: "object-center",
    icon: "cpu",
    schematic: "enclosure",
    displayOrder: 4,
    published: true,
    subcategories: [
      { fr: "Mat\xE9riel \xE9lectrique domestique", ar: "\u0645\u0639\u062F\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0646\u0632\u0644\u064A\u0629" },
      { fr: "Accessoires de tableau", ar: "\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u0644\u0648\u062D\u0627\u062A" }
    ]
  },
  {
    id: "cables-fils",
    slug: "cables-fils",
    name: { fr: "C\xE2bles & Fils \xC9lectriques", ar: "\u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629" },
    description: {
      fr: "Fils rigides, c\xE2bles souples multibrins et c\xE2bles arm\xE9s en cuivre pour distribution basse tension.",
      ar: "\u0623\u0633\u0644\u0627\u0643 \u0646\u062D\u0627\u0633\u064A\u0629 \u0635\u0644\u0628\u0629\u060C \u0643\u0627\u0628\u0644\u0627\u062A \u0645\u0631\u0646\u0629 \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u0646\u0648\u0627\u0629 \u0648\u0643\u0627\u0628\u0644\u0627\u062A \u0645\u062F\u0631\u0639\u0629 \u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0637\u0627\u0642\u0629."
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: "object-left",
    icon: "cable",
    schematic: "cable",
    displayOrder: 5,
    published: true,
    subcategories: [
      { fr: "Fils domestiques", ar: "\u0623\u0633\u0644\u0627\u0643 \u0627\u0644\u062A\u0645\u062F\u064A\u062F \u0627\u0644\u0645\u0646\u0632\u0644\u064A" },
      { fr: "C\xE2bles industriels", ar: "\u0643\u0627\u0628\u0644\u0627\u062A \u0627\u0644\u062A\u063A\u0630\u064A\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629" }
    ]
  },
  {
    id: "interrupteurs-prises",
    slug: "interrupteurs-prises",
    name: { fr: "Interrupteurs & Prises", ar: "\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D \u0648\u0627\u0644\u0645\u0642\u0627\u0628\u0633 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629" },
    description: {
      fr: "Appareillage mural encastr\xE9 ou saillie, interrupteurs va-et-vient et prises de courant avec terre.",
      ar: "\u0645\u0641\u0627\u062A\u064A\u062D \u0625\u0636\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0623\u0648 \u0628\u0627\u0631\u0632\u0629\u060C \u0648\u0645\u0642\u0627\u0628\u0633 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0624\u0631\u0636\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A."
    },
    image: IMG_SWITCHES_LED,
    imageFocus: "object-top",
    icon: "toggle-right",
    schematic: "switch",
    displayOrder: 6,
    published: true,
    subcategories: [
      { fr: "Interrupteurs muraux", ar: "\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0625\u0636\u0627\u0621\u0629" },
      { fr: "Prises \xE9lectriques", ar: "\u0627\u0644\u0645\u0642\u0627\u0628\u0633 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629" }
    ]
  },
  {
    id: "disjoncteurs-protection",
    slug: "disjoncteurs-protection",
    name: { fr: "Disjoncteurs & Protection", ar: "\u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0648\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u062D\u0645\u0627\u064A\u0629" },
    description: {
      fr: "Disjoncteurs modulaires, interrupteurs diff\xE9rentiels et parafoudres pour s\xE9curiser vos circuits.",
      ar: "\u0642\u0648\u0627\u0637\u0639 \u062F\u0627\u0631\u0629 \u0645\u0639\u064A\u0627\u0631\u064A\u0629\u060C \u0642\u0648\u0627\u0637\u0639 \u062A\u0641\u0627\u0636\u0644\u064A\u0629 \u0648\u0623\u062C\u0647\u0632\u0629 \u062D\u0645\u0627\u064A\u0629 \u0645\u0646 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u062A\u064A\u0627\u0631 \u0648\u0627\u0644\u0627\u0644\u062A\u0645\u0627\u0633."
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: "object-right",
    icon: "shield-alert",
    schematic: "breaker",
    displayOrder: 7,
    published: true,
    subcategories: [
      { fr: "Disjoncteurs modulaires", ar: "\u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0645\u0639\u064A\u0627\u0631\u064A\u0629" },
      { fr: "Protections diff\xE9rentielles", ar: "\u0627\u0644\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u062A\u0641\u0627\u0636\u0644\u064A\u0629" }
    ]
  },
  {
    id: "eclairage-led",
    slug: "eclairage-led",
    name: { fr: "\xC9clairage LED", ar: "\u0625\u0636\u0627\u0621\u0629 LED" },
    description: {
      fr: "Dalles LED encastrables, spots architecturaux et projecteurs \xE9tanches pour bureaux, commerces et habitats.",
      ar: "\u0623\u0644\u0648\u0627\u062D \u0625\u0636\u0627\u0621\u0629 LED \u063A\u0627\u0637\u0633\u0629\u060C \u0645\u0635\u0627\u0628\u064A\u062D \u0645\u0648\u062C\u0647\u0629 \u0648\u0643\u0634\u0627\u0641\u0627\u062A \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0645\u0627\u0621 \u0644\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A."
    },
    image: IMG_SWITCHES_LED,
    imageFocus: "object-bottom",
    icon: "lightbulb",
    schematic: "led",
    displayOrder: 8,
    published: true,
    subcategories: [
      { fr: "\xC9clairage int\xE9rieur", ar: "\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629" },
      { fr: "Projecteurs ext\xE9rieurs", ar: "\u0627\u0644\u0643\u0634\u0627\u0641\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629" }
    ]
  },
  {
    id: "boulonnerie",
    slug: "boulonnerie",
    name: { fr: "Boulonnerie", ar: "\u0627\u0644\u0628\u0631\u0627\u063A\u064A \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629 (Boulonnerie)" },
    description: {
      fr: "Boulons hexagonaux, tiges filet\xE9es et assemblages haute r\xE9sistance DIN / ISO pour charpente et chantiers.",
      ar: "\u0628\u0631\u0627\u063A\u064A \u0633\u062F\u0627\u0633\u064A\u0629 \u0627\u0644\u0631\u0623\u0633 \u0648\u0642\u0636\u0628\u0627\u0646 \u0645\u0633\u0646\u0646\u0629 \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0625\u0646\u0634\u0627\u0621\u0627\u062A \u0627\u0644\u0645\u0639\u062F\u0646\u064A\u0629 \u0648\u0627\u0644\u0648\u0631\u0634."
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: "object-center",
    icon: "wrench",
    schematic: "bolt",
    displayOrder: 9,
    published: true,
    subcategories: [
      { fr: "Boulons t\xEAte hexagonale", ar: "\u0628\u0631\u0627\u063A\u064A \u0628\u0631\u0623\u0633 \u0633\u062F\u0627\u0633\u064A" },
      { fr: "Tiges filet\xE9es", ar: "\u0642\u0636\u0628\u0627\u0646 \u0645\u0633\u0646\u0646\u0629" }
    ]
  },
  {
    id: "visserie",
    slug: "visserie",
    name: { fr: "Visserie", ar: "\u0645\u0633\u0627\u0645\u064A\u0631 \u0627\u0644\u062A\u062B\u0628\u064A\u062A (Visserie)" },
    description: {
      fr: "Vis \xE0 bois, vis \xE0 t\xF4le, vis autoforeuses et vis m\xE9taux en acier zingu\xE9 ou inox.",
      ar: "\u0645\u0633\u0627\u0645\u064A\u0631 \u0627\u0644\u062E\u0634\u0628 \u0648\u0627\u0644\u062D\u062F\u064A\u062F \u0648\u0627\u0644\u0645\u0633\u0627\u0645\u064A\u0631 \u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u062D\u0641\u0631 \u0645\u0646 \u0627\u0644\u0641\u0648\u0644\u0627\u0630 \u0627\u0644\u0645\u062C\u0644\u0641\u0646 \u0623\u0648 \u0627\u0644\u0625\u064A\u0646\u0648\u0643\u0633."
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: "object-left",
    icon: "hammer",
    schematic: "screw",
    displayOrder: 10,
    published: true,
    subcategories: [
      { fr: "Vis autoforeuses", ar: "\u0645\u0633\u0627\u0645\u064A\u0631 \u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u062A\u062B\u0642\u064A\u0628" },
      { fr: "Vis m\xE9taux & bois", ar: "\u0645\u0633\u0627\u0645\u064A\u0631 \u0627\u0644\u0645\u0639\u0627\u062F\u0646 \u0648\u0627\u0644\u062E\u0634\u0628" }
    ]
  },
  {
    id: "ecrous",
    slug: "ecrous",
    name: { fr: "\xC9crous", ar: "\u0627\u0644\u0635\u0648\u0627\u0645\u064A\u0644 (\xC9crous)" },
    description: {
      fr: "\xC9crous hexagonaux standards, \xE9crous freins Nylstop et \xE9crous \xE0 collerette pour assemblages m\xE9caniques.",
      ar: "\u0635\u0648\u0627\u0645\u064A\u0644 \u0633\u062F\u0627\u0633\u064A\u0629 \u0642\u064A\u0627\u0633\u064A\u0629 \u0648\u0635\u0648\u0627\u0645\u064A\u0644 \u0645\u0627\u0646\u0639\u0629 \u0644\u0644\u0627\u0631\u062A\u062E\u0627\u0621 \u0644\u0645\u062E\u062A\u0644\u0641 \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u064A\u0643\u0627\u0646\u064A\u0643\u064A\u0629."
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: "object-right",
    icon: "hexagon",
    schematic: "nut",
    displayOrder: 11,
    published: true,
    subcategories: [
      { fr: "\xC9crous hexagonaux", ar: "\u0635\u0648\u0627\u0645\u064A\u0644 \u0633\u062F\u0627\u0633\u064A\u0629" },
      { fr: "\xC9crous auto-frein\xE9s", ar: "\u0635\u0648\u0627\u0645\u064A\u0644 \u0645\u0627\u0646\u0639\u0629 \u0644\u0644\u0627\u0646\u0641\u0643\u0627\u0643" }
    ]
  },
  {
    id: "rondelles",
    slug: "rondelles",
    name: { fr: "Rondelles", ar: "\u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0645\u0639\u062F\u0646\u064A\u0629 (Rondelles)" },
    description: {
      fr: "Rondelles plates, rondelles Grower et rondelles larges de r\xE9partition de charge.",
      ar: "\u062D\u0644\u0642\u0627\u062A \u0645\u0633\u0637\u062D\u0629 \u0648\u062D\u0644\u0642\u0627\u062A \u0632\u0646\u0628\u0631\u0643\u064A\u0629 \u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0636\u063A\u0637 \u0648\u062D\u0645\u0627\u064A\u0629 \u0646\u0642\u0627\u0637 \u0627\u0644\u062A\u062B\u0628\u064A\u062A."
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: "object-bottom",
    icon: "circle-dot",
    schematic: "washer",
    displayOrder: 12,
    published: true,
    subcategories: [
      { fr: "Rondelles plates", ar: "\u062D\u0644\u0642\u0627\u062A \u0645\u0633\u0637\u062D\u0629" },
      { fr: "Rondelles Grower", ar: "\u062D\u0644\u0642\u0627\u062A \u0642\u0641\u0644 \u0632\u0646\u0628\u0631\u0643\u064A\u0629" }
    ]
  },
  {
    id: "fixations-industrielles",
    slug: "fixations-industrielles",
    name: { fr: "Fixations industrielles", ar: "\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0646\u0627\u0639\u064A" },
    description: {
      fr: "Goujons d\u2019ancrage b\xE9ton, chevilles lourdes m\xE9talliques et syst\xE8mes de scellement chimique.",
      ar: "\u062E\u0648\u0627\u0628\u064A\u0631 \u062A\u062B\u0628\u064A\u062A \u062B\u0642\u064A\u0644\u0629 \u0644\u0644\u062E\u0631\u0633\u0627\u0646\u0629 \u0648\u0645\u062B\u0628\u062A\u0627\u062A \u0645\u0639\u062F\u0646\u064A\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629."
    },
    image: IMG_ANCHORS_HW,
    imageFocus: "object-center",
    icon: "anchor",
    schematic: "anchor",
    displayOrder: 13,
    published: true,
    subcategories: [
      { fr: "Goujons d\u2019ancrage", ar: "\u0645\u0633\u0627\u0645\u064A\u0631 \u062A\u062B\u0628\u064A\u062A \u0644\u0644\u062E\u0631\u0633\u0627\u0646\u0629" },
      { fr: "Chevilles m\xE9talliques", ar: "\u062E\u0648\u0627\u0628\u064A\u0631 \u0645\u0639\u062F\u0646\u064A\u0629 \u062B\u0642\u064A\u0644\u0629" }
    ]
  },
  {
    id: "quincaillerie",
    slug: "quincaillerie",
    name: { fr: "Quincaillerie", ar: "\u0627\u0644\u062E\u0631\u062F\u0648\u0627\u062A \u0648\u0627\u0644\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A (Quincaillerie)" },
    description: {
      fr: "\xC9querres d\u2019assemblage, colliers de serrage, rails de montage et accessoires de quincaillerie technique.",
      ar: "\u0632\u0648\u0627\u064A\u0627 \u062A\u062C\u0645\u064A\u0639\u060C \u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A\u060C \u0642\u0636\u0628\u0627\u0646 \u062A\u0631\u0643\u064A\u0628 \u0648\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u062E\u0631\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0647\u0646\u064A\u0629."
    },
    image: IMG_ANCHORS_HW,
    imageFocus: "object-left",
    icon: "settings",
    schematic: "bracket",
    displayOrder: 14,
    published: true,
    subcategories: [
      { fr: "\xC9querres & platines", ar: "\u0632\u0648\u0627\u064A\u0627 \u0648\u0635\u0641\u0627\u0626\u062D \u0627\u0644\u062A\u062B\u0628\u064A\u062A" },
      { fr: "Colliers & supports", ar: "\u0645\u0634\u0627\u0628\u0643 \u0648\u062D\u0648\u0627\u0645\u0644" }
    ]
  }
];
var SEED_BRANDS = [
  {
    id: "brand-1",
    code: "PARTNER-01",
    name: {
      fr: "Marque Partenaire Fixations A (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0623 (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "fasteners",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour votre fabricant partenaire de boulonnerie et visserie industrielle.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0625\u062F\u0631\u0627\u062C \u0634\u0639\u0627\u0631 \u0648\u0648\u0635\u0641 \u0627\u0644\u0645\u0648\u0631\u062F \u0627\u0644\u0634\u0631\u064A\u0643 \u0644\u0644\u0628\u0631\u0627\u063A\u064A \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0627\u0644\u062A\u062B\u0628\u064A\u062A."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 1,
    published: true
  },
  {
    id: "brand-2",
    code: "PARTNER-02",
    name: {
      fr: "Marque Partenaire Ancrages B (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0628 (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "fasteners",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour votre fournisseur de chevilles lourdes, ancrages b\xE9ton et quincaillerie.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0645\u0648\u0631\u062F \u062E\u0648\u0627\u0628\u064A\u0631 \u0627\u0644\u062E\u0631\u0633\u0627\u0646\u0629 \u0648\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062B\u0642\u064A\u0644 \u0648\u0627\u0644\u062E\u0631\u062F\u0648\u0627\u062A."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 2,
    published: true
  },
  {
    id: "brand-3",
    code: "PARTNER-03",
    name: {
      fr: "Marque Partenaire \xC9lectricit\xE9 C (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u062C (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "electrical",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour votre partenaire en disjoncteurs, coffrets et appareillage \xE9lectrique.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0634\u0631\u064A\u0643 \u0627\u0644\u0645\u0639\u062A\u0645\u062F \u0641\u064A \u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0648\u0632\u064A\u0639 \u0648\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 3,
    published: true
  },
  {
    id: "brand-4",
    code: "PARTNER-04",
    name: {
      fr: "Marque Partenaire C\xE2blage D (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u062F (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "electrical",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour votre fournisseur de fils et c\xE2bles \xE9lectriques basse tension.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0645\u0648\u0631\u062F \u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u0648\u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 4,
    published: true
  },
  {
    id: "brand-5",
    code: "PARTNER-05",
    name: {
      fr: "Marque Partenaire \xC9clairage E (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0625\u0636\u0627\u0621\u0629 LED \u0647\u0640 (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "lighting",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour votre fabricant partenaire en \xE9clairage LED r\xE9sidentiel et tertiaire.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0634\u0631\u064A\u0643 \u0627\u0644\u0645\u0639\u062A\u0645\u062F \u0641\u064A \u062D\u0644\u0648\u0644 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 5,
    published: true
  },
  {
    id: "brand-6",
    code: "PARTNER-06",
    name: {
      fr: "Marque Partenaire Outillage F (\xC0 confirmer)",
      ar: "\u0634\u0631\u064A\u0643 \u0627\u0644\u0639\u062F\u062F \u0648\u0627\u0644\u0645\u0644\u062D\u0642\u0627\u062A \u0648 (\u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F)"
    },
    sector: "fasteners",
    description: {
      fr: "Emplacement r\xE9serv\xE9 pour un partenaire compl\xE9mentaire en outillage et accessoires de pose.",
      ar: "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0634\u0631\u064A\u0643 \u0625\u0636\u0627\u0641\u064A \u0641\u064A \u0639\u062F\u062F \u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0648\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u0648\u0631\u0634."
    },
    logoUrl: "",
    statusLabel: { fr: "Emplacement logo modifiable", ar: "\u0634\u0639\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" },
    displayOrder: 6,
    published: true
  },
  {
    "id": "brand-best-mark",
    "code": "BEST-MARK",
    "name": {
      "fr": "Best Mark",
      "ar": "\u0628\u064A\u0633\u062A \u0645\u0627\u0631\u0643 (Best Mark)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Fabricant de solutions d'\xE9clairage LED architectural, appliques modernes, transformateurs et quincaillerie technique.",
      "ar": "\u0639\u0644\u0627\u0645\u0629 \u0645\u062A\u062E\u0635\u0635\u0629 \u0641\u064A \u062D\u0644\u0648\u0644 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 LED\u060C \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D \u0627\u0644\u0639\u0635\u0631\u064A\u0629\u060C \u0627\u0644\u0645\u062D\u0648\u0644\u0627\u062A \u0648\u0627\u0644\u0633\u0644\u0627\u0644\u0645 \u0627\u0644\u0645\u0647\u0646\u064A\u0629."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "\u0634\u0631\u064A\u0643 \u0631\u0633\u0645\u064A"
    },
    "displayOrder": 7,
    "published": true
  },
  {
    "id": "brand-sanilum",
    "code": "SANILUM",
    "name": {
      "fr": "SANILUM",
      "ar": "\u0633\u0627\u0646\u064A\u0644\u0648\u0645 (SANILUM)"
    },
    "sector": "lighting",
    "description": {
      "fr": "\xC9clairage ext\xE9rieur et bornes de jardin robustes en finition moderne.",
      "ar": "\u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0623\u0639\u0645\u062F\u0629 \u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0645\u062A\u0627\u0646\u0629 \u0639\u0627\u0644\u064A\u0629."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "\u0634\u0631\u064A\u0643 \u0631\u0633\u0645\u064A"
    },
    "displayOrder": 8,
    "published": true
  },
  {
    "id": "brand-best-mark",
    "code": "BEST-MARK",
    "name": {
      "fr": "Best Mark",
      "ar": "\u0628\u064A\u0633\u062A \u0645\u0627\u0631\u0643 (Best Mark)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Fabricant de solutions d'\xE9clairage LED architectural, appliques modernes, transformateurs et quincaillerie technique.",
      "ar": "\u0639\u0644\u0627\u0645\u0629 \u0645\u062A\u062E\u0635\u0635\u0629 \u0641\u064A \u062D\u0644\u0648\u0644 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 LED\u060C \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D \u0627\u0644\u0639\u0635\u0631\u064A\u0629\u060C \u0627\u0644\u0645\u062D\u0648\u0644\u0627\u062A \u0648\u0627\u0644\u0633\u0644\u0627\u0644\u0645 \u0627\u0644\u0645\u0647\u0646\u064A\u0629."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "\u0634\u0631\u064A\u0643 \u0631\u0633\u0645\u064A"
    },
    "displayOrder": 7,
    "published": true
  },
  {
    "id": "brand-sanilum",
    "code": "SANILUM",
    "name": {
      "fr": "SANILUM",
      "ar": "\u0633\u0627\u0646\u064A\u0644\u0648\u0645 (SANILUM)"
    },
    "sector": "lighting",
    "description": {
      "fr": "\xC9clairage ext\xE9rieur et bornes de jardin robustes en finition moderne.",
      "ar": "\u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0623\u0639\u0645\u062F\u0629 \u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0645\u062A\u0627\u0646\u0629 \u0639\u0627\u0644\u064A\u0629."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "\u0634\u0631\u064A\u0643 \u0631\u0633\u0645\u064A"
    },
    "displayOrder": 8,
    "published": true
  }
];
var SEED_PRODUCTS = [
  {
    id: "prod-1",
    slug: "suspension-led-noire-laiton-moderne",
    reference: "DEMO-LM-101",
    categoryId: "suspensions-modernes",
    brandId: "brand-5",
    featured: true,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Suspension LED Cylindrique Noir Mat & Laiton",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0639\u0644\u0642 LED \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0623\u0633\u0648\u062F \u0648\u0646\u062D\u0627\u0633 \u0639\u0635\u0631\u064A"
    },
    shortDescription: {
      fr: "Luminaire suspendu contemporain \xE0 diffuseur opale doux pour cuisine, salle \xE0 manger ou comptoir.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0633\u0642\u0641 \u0645\u0639\u0644\u0642 \u0628\u062A\u0635\u0645\u064A\u0645 \u0645\u0639\u0645\u0627\u0631\u064A \u062D\u062F\u064A\u062B \u0648\u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0637\u0627\u0628\u062E \u0627\u0644\u0639\u0635\u0631\u064A\u0629."
    },
    detailedDescription: {
      fr: "Suspension LED moderne r\xE9alis\xE9e en aluminium anodis\xE9 noir mat avec bague d\xE9corative en laiton bross\xE9. Id\xE9ale pour cr\xE9er un \xE9clairage cibl\xE9 et chaleureux au-dessus d\u2019un \xEElot, d\u2019une table ou d\u2019un espace d\u2019accueil.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0639\u0644\u0642 \u062D\u062F\u064A\u062B \u0645\u0646 \u0627\u0644\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u0644\u0645\u0633\u0629 \u0646\u062D\u0627\u0633\u064A\u0629 \u0645\u0635\u0642\u0648\u0644\u0629\u060C \u064A\u0648\u0641\u0631 \u0625\u0636\u0627\u0621\u0629 \u0645\u062A\u062C\u0627\u0646\u0633\u0629 \u0648\u0645\u0631\u064A\u062D\u0629 \u0641\u0648\u0642 \u0637\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644."
    },
    image: IMG_PENDANT_LAMP,
    galleryImages: [IMG_PENDANT_LAMP],
    imageFocus: "object-center",
    schematic: "pendant",
    priceMad: 340,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 45,
    availabilityStatus: "in_stock",
    variants: ["12W \u2014 3000K Blanc chaud", "12W \u2014 4000K Blanc neutre", "18W \u2014 Dimmable"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Mat\xE9riau", ar: "\u0627\u0644\u0645\u0627\u062F\u0629" }, value: { fr: "Aluminium noir mat & laiton bross\xE9", ar: "\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0646\u062D\u0627\u0633 \u0645\u0635\u0642\u0648\u0644" } },
      { label: { fr: "Temp\xE9rature couleur", ar: "\u062F\u0631\u062C\u0629 \u0627\u0644\u0625\u0636\u0627\u0621\u0629" }, value: { fr: "3000K / 4000K", ar: "3000K \u0623\u0628\u064A\u0636 \u062F\u0627\u0641\u0626 / 4000K \u0645\u062D\u0627\u064A\u062F" } },
      { label: { fr: "C\xE2ble r\xE9glable", ar: "\u0637\u0648\u0644 \u0627\u0644\u0633\u0644\u0643" }, value: { fr: "Jusqu\u2019\xE0 1,5 m", ar: "\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u062D\u062A\u0649 1.5 \u0645\u062A\u0631" } }
    ],
    relatedIds: ["prod-2", "prod-3", "prod-5"]
  },
  {
    id: "prod-2",
    slug: "applique-murale-led-cylindrique-moderne",
    reference: "DEMO-LM-102",
    categoryId: "appliques-murales",
    brandId: "brand-5",
    featured: true,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Applique Murale LED Double Faisceau Titane",
      ar: "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u0646 \u0627\u0644\u062A\u064A\u062A\u0627\u0646\u064A\u0648\u0645 \u0627\u0644\u0645\u0635\u0642\u0648\u0644"
    },
    shortDescription: {
      fr: "Applique architecturale haut et bas en aluminium bross\xE9 pour couloirs, s\xE9jours et entr\xE9es.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0639\u0645\u0627\u0631\u064A \u064A\u0648\u0632\u0639 \u0627\u0644\u0636\u0648\u0621 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0628\u0634\u0643\u0644 \u0645\u062A\u0646\u0627\u063A\u0645 \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u063A\u0631\u0641."
    },
    detailedDescription: {
      fr: "Applique murale moderne \xE0 double diffusion verticale cr\xE9ant un halo lumineux \xE9l\xE9gant sur le mur. Convient aux int\xE9rieurs r\xE9sidentiels, h\xF4tels et espaces professionnels.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062D\u062F\u064A\u062B \u0628\u0625\u0636\u0627\u0621\u0629 \u063A\u064A\u0631 \u0645\u0628\u0627\u0634\u0631\u0629 \u0646\u062D\u0648 \u0627\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u064A\u0636\u0641\u064A \u0644\u0645\u0633\u0629 \u062C\u0645\u0627\u0644\u064A\u0629 \u0647\u0627\u062F\u0626\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629."
    },
    image: IMG_WALL_LAMP,
    galleryImages: [IMG_WALL_LAMP],
    imageFocus: "object-left",
    schematic: "wallLamp",
    priceMad: 220,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 32,
    availabilityStatus: "in_stock",
    variants: ["10W \u2014 3000K Titane bross\xE9", "10W \u2014 3000K Noir mat", "10W \u2014 4000K Blanc mat"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Diffusion", ar: "\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0625\u0636\u0627\u0621\u0629" }, value: { fr: "Bi-directionnelle haut & bas", ar: "\u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0623\u0639\u0644\u0649 \u0648\u0623\u0633\u0641\u0644" } },
      { label: { fr: "Finition", ar: "\u0627\u0644\u062A\u0634\u0637\u064A\u0628" }, value: { fr: "Aluminium bross\xE9", ar: "\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u0635\u0642\u0648\u0644" } }
    ],
    relatedIds: ["prod-4", "prod-1", "prod-15"]
  },
  {
    id: "prod-3",
    slug: "lampe-bureau-led-articulee-moderne",
    reference: "DEMO-LM-103",
    categoryId: "lampes-bureau-table",
    brandId: "brand-5",
    featured: true,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Lampe de Bureau LED Articul\xE9e Bleu Nuit & Or",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 LED \u0645\u0641\u0635\u0644\u064A \u0623\u0632\u0631\u0642 \u062F\u0627\u0643\u0646 \u0648\u0630\u0647\u0628\u064A"
    },
    shortDescription: {
      fr: "Lampe de bureau minimaliste \xE0 bras orientable et \xE9clairage LED anti-\xE9blouissement.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0639\u0635\u0631\u064A \u0628\u0630\u0631\u0627\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0648\u0625\u0636\u0627\u0621\u0629 LED \u0645\u0631\u064A\u062D\u0629 \u0644\u0644\u0639\u064A\u0646 \u062F\u0648\u0646 \u062A\u0648\u0647\u062C."
    },
    detailedDescription: {
      fr: "Lampe de travail architecturale dot\xE9e d\u2019une t\xEAte fine orientable et d\u2019articulations en laiton bross\xE9 sur base lest\xE9e bleu nuit. Parfaite pour bureaux de direction, \xE9tudes et tables de lecture.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0647\u0646\u062F\u0633\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0623\u0646\u064A\u0642 \u0648\u0645\u0641\u0627\u0635\u0644 \u0646\u062D\u0627\u0633\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u0639 \u0642\u0627\u0639\u062F\u0629 \u062B\u0627\u0628\u062A\u0629\u060C \u0645\u062B\u0627\u0644\u064A \u0644\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u0639\u0645\u0644 \u0648\u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0627\u0644\u0642\u0631\u0627\u0621\u0629."
    },
    image: IMG_TABLE_LAMP,
    galleryImages: [IMG_TABLE_LAMP],
    imageFocus: "object-center",
    schematic: "deskLamp",
    priceMad: 280,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 28,
    availabilityStatus: "in_stock",
    variants: ["Bleu nuit & Or bross\xE9", "Noir mat & Laiton", "Gris anthracite"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Puissance LED", ar: "\u0627\u0644\u0642\u062F\u0631\u0629" }, value: { fr: "9W LED int\xE9gr\xE9e", ar: "9 \u0648\u0627\u0637 LED \u0645\u062F\u0645\u062C" } },
      { label: { fr: "R\xE9glage", ar: "\u0627\u0644\u062A\u062D\u0643\u0645" }, value: { fr: "Bras et t\xEAte orientables", ar: "\u0630\u0631\u0627\u0639 \u0648\u0631\u0623\u0633 \u0642\u0627\u0628\u0644\u0627\u0646 \u0644\u0644\u062A\u0648\u062C\u064A\u0647" } }
    ],
    relatedIds: ["prod-6", "prod-1", "prod-2"]
  },
  {
    id: "prod-4",
    slug: "applique-lineaire-led-blanche-moderne",
    reference: "DEMO-LM-104",
    categoryId: "appliques-murales",
    brandId: "brand-5",
    featured: false,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Applique Lin\xE9aire LED Minimaliste Blanche",
      ar: "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0637\u064A LED \u0623\u0628\u064A\u0636 \u0639\u0635\u0631\u064A"
    },
    shortDescription: {
      fr: "R\xE9glette murale LED \xE9pur\xE9e pour salles de bain, miroirs, t\xEAtes de lit et galeries.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0637\u064A \u0623\u0646\u064A\u0642 \u0644\u0644\u062D\u0645\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u0645\u0631\u0627\u064A\u0627 \u0648\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645 \u0648\u0627\u0644\u0645\u0645\u0631\u0627\u062A \u0627\u0644\u062D\u062F\u064A\u062B\u0629."
    },
    detailedDescription: {
      fr: "Luminaire mural lin\xE9aire \xE0 diffuseur satin\xE9 offrant une lumi\xE8re continue et homog\xE8ne sans points visibles. Pose verticale ou horizontale.",
      ar: "\u0648\u062D\u062F\u0629 \u0625\u0636\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A\u0629 \u062E\u0637\u064A\u0629 \u0628\u0639\u0627\u0643\u0633 \u0623\u0628\u064A\u0636 \u0646\u0627\u0639\u0645 \u064A\u0645\u0646\u062D \u0625\u0646\u0627\u0631\u0629 \u0645\u062A\u0635\u0644\u0629 \u0648\u0645\u062A\u062C\u0627\u0646\u0633\u0629 \u0645\u0639 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0639\u0645\u0648\u062F\u064A \u0623\u0648 \u0627\u0644\u0623\u0641\u0642\u064A."
    },
    image: IMG_WALL_LAMP,
    galleryImages: [IMG_WALL_LAMP],
    imageFocus: "object-right",
    schematic: "wallLamp",
    priceMad: 195,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 20,
    availabilityStatus: "in_stock",
    variants: ["60 cm \u2014 12W", "90 cm \u2014 18W", "120 cm \u2014 24W"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Installation", ar: "\u0627\u0644\u062A\u0631\u0643\u064A\u0628" }, value: { fr: "Verticale ou horizontale", ar: "\u0639\u0645\u0648\u062F\u064A \u0623\u0648 \u0623\u0641\u0642\u064A" } },
      { label: { fr: "Diffuseur", ar: "\u0627\u0644\u063A\u0637\u0627\u0621" }, value: { fr: "Polycarbonate opale satin\xE9", ar: "\u0645\u0634\u062A\u062A \u0636\u0648\u0626\u064A \u063A\u064A\u0631 \u0644\u0627\u0645\u0639" } }
    ],
    relatedIds: ["prod-2", "prod-15", "prod-11"]
  },
  {
    id: "prod-5",
    slug: "suspension-cylindrique-design-ilot-moderne",
    reference: "DEMO-LM-105",
    categoryId: "suspensions-modernes",
    brandId: "brand-5",
    featured: false,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Suspension Design Tubulaire pour \xCElot & Comptoir",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0639\u0644\u0642 \u0623\u0646\u0628\u0648\u0628\u064A \u062D\u062F\u064A\u062B \u0644\u0644\u0643\u0648\u0646\u062A\u0648\u0627\u0631 \u0648\u0637\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u0639\u0645\u0644"
    },
    shortDescription: {
      fr: "Suspension architecturale compacte en s\xE9rie pour cuisines ouvertes, caf\xE9s et bureaux.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0645\u0639\u0644\u0642 \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0645\u062F\u0645\u062C \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0645\u062A\u0633\u0644\u0633\u0644 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0628\u062E \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A \u0648\u0627\u0644\u0645\u0643\u0627\u062A\u0628."
    },
    detailedDescription: {
      fr: "Con\xE7ue pour \xEAtre install\xE9e seule ou en alignement de 2 \xE0 4 points lumineux, cette suspension moderne diffuse une lumi\xE8re chaude pr\xE9cise tout en soulignant la d\xE9coration int\xE9rieure.",
      ar: "\u0645\u0635\u0645\u0645 \u0644\u0644\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0641\u0631\u062F\u064A \u0623\u0648 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u062A\u0646\u0627\u0633\u0642\u0629 \u0641\u0648\u0642 \u0637\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u0636\u064A\u0627\u0641\u0629 \u0648\u0627\u0644\u0645\u0637\u0627\u0628\u062E \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629."
    },
    image: IMG_PENDANT_LAMP,
    galleryImages: [IMG_PENDANT_LAMP],
    imageFocus: "object-center",
    schematic: "pendant",
    priceMad: 310,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 18,
    availabilityStatus: "in_stock",
    variants: ["Noir & Laiton \u2014 3000K", "Noir int\xE9gral \u2014 4000K", "Lot de 3 suspensions"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Usage", ar: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }, value: { fr: "R\xE9sidentiel, caf\xE9s et showrooms", ar: "\u0633\u0643\u0646\u064A\u060C \u0645\u0642\u0627\u0647\u064A \u0648\u0635\u0627\u0644\u0627\u062A \u0639\u0631\u0636" } },
      { label: { fr: "Alimentation", ar: "\u0627\u0644\u062A\u063A\u0630\u064A\u0629" }, value: { fr: "220\u2013240V AC", ar: "220\u2013240 \u0641\u0648\u0644\u062A" } }
    ],
    relatedIds: ["prod-1", "prod-3", "prod-15"]
  },
  {
    id: "prod-6",
    slug: "lampe-table-architecturale-acier-moderne",
    reference: "DEMO-LM-106",
    categoryId: "lampes-bureau-table",
    brandId: "brand-5",
    featured: false,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Lampe de Table Architecturale Finition Acier & Laiton",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0645\u0639\u0645\u0627\u0631\u064A \u062D\u062F\u064A\u062B \u0628\u0641\u0648\u0644\u0627\u0630 \u0645\u0637\u0641\u064A \u0648\u0644\u0645\u0633\u0629 \u0646\u062D\u0627\u0633\u064A\u0629"
    },
    shortDescription: {
      fr: "Lampe d\u2019appoint moderne \xE0 intensit\xE9 r\xE9glable pour salon, chambre ou bureau.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062A\u064A\u0645 \u0644\u063A\u0631\u0641 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u0646\u0648\u0645."
    },
    detailedDescription: {
      fr: "Lampe de table au design g\xE9om\xE9trique \xE9pur\xE9 offrant une lumi\xE8re douce d\u2019ambiance et une finition durable en m\xE9tal laqu\xE9.",
      ar: "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0647\u0646\u062F\u0633\u064A \u0628\u0633\u064A\u0637 \u064A\u0645\u0646\u062D \u0625\u0636\u0627\u0621\u0629 \u0647\u0627\u062F\u0626\u0629 \u0648\u0645\u0631\u064A\u062D\u0629 \u0645\u0639 \u0647\u064A\u0643\u0644 \u0645\u0639\u062F\u0646\u064A \u0645\u062A\u064A\u0646."
    },
    image: IMG_TABLE_LAMP,
    galleryImages: [IMG_TABLE_LAMP],
    imageFocus: "object-center",
    schematic: "deskLamp",
    priceMad: 245,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 24,
    availabilityStatus: "in_stock",
    variants: ["Bleu nuit mat", "Blanc cass\xE9 mat", "Noir graphite"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Interrupteur", ar: "\u0627\u0644\u062A\u0634\u063A\u064A\u0644" }, value: { fr: "Tactile sur socle", ar: "\u0632\u0631 \u0644\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0627\u0639\u062F\u0629" } },
      { label: { fr: "Flux lumineux", ar: "\u0627\u0644\u062A\u062F\u0641\u0642 \u0627\u0644\u0636\u0648\u0626\u064A" }, value: { fr: "650 lm (3000K)", ar: "650 \u0644\u0648\u0645\u0646 (3000K)" } }
    ],
    relatedIds: ["prod-3", "prod-4", "prod-11"]
  },
  {
    id: "prod-7",
    slug: "coffret-distribution-domestique-demo",
    reference: "DEMO-ME-401",
    categoryId: "materiel-electrique",
    brandId: "brand-3",
    featured: false,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Coffret de Distribution Modulaire (Exemple)",
      ar: "\u0644\u0648\u062D\u0629 \u062A\u0648\u0632\u064A\u0639 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0639\u064A\u0627\u0631\u064A\u0629 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 tableau \xE9lectrique encastr\xE9 ou apparent pour habitat.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0644\u0648\u062D\u0629 \u062A\u0648\u0632\u064A\u0639 \u0645\u0646\u0632\u0644\u064A\u0629 \u0644\u062D\u0645\u0627\u064A\u0629 \u0648\u062A\u0646\u0638\u064A\u0645 \u0627\u0644\u0642\u0648\u0627\u0637\u0639."
    },
    detailedDescription: {
      fr: "Exemple de produit pour votre offre de mat\xE9riel \xE9lectrique domestique : tableaux \xE9lectriques, rails DIN et borniers de raccordement.",
      ar: "\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \u0644\u0641\u0626\u0629 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629: \u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0648\u0632\u064A\u0639 \u0648\u0642\u0636\u0628\u0627\u0646 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0648\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-center",
    schematic: "enclosure",
    priceMad: 185,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 30,
    availabilityStatus: "in_stock",
    variants: ["12 Modules (Exemple)", "24 Modules (Exemple)", "36 Modules (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Montage", ar: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0628" }, value: { fr: "Saillie ou encastr\xE9", ar: "\u0628\u0627\u0631\u0632 \u0623\u0648 \u063A\u0627\u0637\u0633 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0631" } },
      { label: { fr: "Application", ar: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }, value: { fr: "Habitat et locaux tertiaires", ar: "\u0627\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0645\u0643\u0627\u062A\u0628" } }
    ],
    relatedIds: ["prod-13", "prod-14", "prod-8"]
  },
  {
    id: "prod-8",
    slug: "boite-derivation-etanche-demo",
    reference: "DEMO-ME-402",
    categoryId: "materiel-electrique",
    brandId: "brand-3",
    featured: false,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Bo\xEEte de D\xE9rivation & Accessoires de C\xE2blage (Exemple)",
      ar: "\u0639\u0644\u0628\u0629 \u062A\u0641\u0631\u064A\u0639 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u062A\u0645\u062F\u064A\u062F (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 jonction s\xE9curis\xE9e de circuits \xE9lectriques.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0639\u0644\u0628 \u062A\u0648\u0635\u064A\u0644 \u0645\u062D\u0643\u0645\u0629 \u0627\u0644\u0625\u063A\u0644\u0627\u0642 \u0644\u0644\u062F\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629."
    },
    detailedDescription: {
      fr: "Article t\xE9moin illustrant les bo\xEEtes de d\xE9rivation, presse-\xE9toupes et accessoires d\u2019installation \xE9lectrique r\xE9sidentielle et industrielle.",
      ar: "\u0628\u0637\u0627\u0642\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0644\u0639\u0644\u0628 \u0627\u0644\u062A\u0641\u0631\u064A\u0639 \u0648\u0645\u062B\u0628\u062A\u0627\u062A \u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062A \u0648\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0627\u0644\u062A\u0645\u062F\u064A\u062F \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-center",
    schematic: "enclosure",
    priceMad: 22,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 180,
    availabilityStatus: "in_stock",
    variants: ["80 \xD7 80 mm (Exemple)", "100 \xD7 100 mm (Exemple)", "150 \xD7 110 mm (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Usage", ar: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }, value: { fr: "D\xE9rivation et protection de jonctions", ar: "\u062A\u0648\u0635\u064A\u0644 \u0648\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0644\u0627\u0643" } }
    ],
    relatedIds: ["prod-7", "prod-9", "prod-11"]
  },
  {
    id: "prod-9",
    slug: "cable-cuivre-souple-multiconducteur-demo",
    reference: "DEMO-CB-501",
    categoryId: "cables-fils",
    brandId: "brand-4",
    featured: true,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "C\xE2ble \xC9lectrique Cuivre Multiconducteur (Exemple)",
      ar: "\u0643\u0627\u0628\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0646\u062D\u0627\u0633\u064A \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0646\u0648\u0627\u0629 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 alimentation \xE9lectrique int\xE9rieure et industrielle.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0644\u062A\u063A\u0630\u064A\u0629 \u0627\u0644\u062F\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629."
    },
    detailedDescription: {
      fr: "Fiche de d\xE9monstration pour vos c\xE2bles d\u2019alimentation isol\xE9s en cuivre. Remplacez les sections et longueurs de couronnes par vos r\xE9f\xE9rences r\xE9elles.",
      ar: "\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \u0644\u0643\u0627\u0628\u0644\u0627\u062A \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0646\u062D\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0639\u0632\u0648\u0644\u0629. \u064A\u0645\u0643\u0646 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0648\u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u062D\u0633\u0628 \u0645\u062E\u0632\u0648\u0646\u0643\u0645 \u0627\u0644\u0641\u0639\u0644\u064A."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-left",
    schematic: "cable",
    priceMad: 420,
    discountPriceMad: null,
    priceUnit: { fr: "couronne 50m", ar: "\u0644\u0641\u0629 50 \u0645\u062A\u0631" },
    stockQuantity: 60,
    availabilityStatus: "in_stock",
    variants: ["3G 1.5 mm\xB2 (Exemple)", "3G 2.5 mm\xB2 (Exemple)", "5G 6 mm\xB2 (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Conducteur", ar: "\u0627\u0644\u0645\u0648\u0635\u0644" }, value: { fr: "Cuivre isol\xE9", ar: "\u0646\u062D\u0627\u0633 \u0645\u0639\u0632\u0648\u0644" } },
      { label: { fr: "Format", ar: "\u0627\u0644\u062A\u0639\u0628\u0626\u0629" }, value: { fr: "Couronne / Touret sur devis", ar: "\u0644\u0641\u0627\u0626\u0641 / \u0628\u0643\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628" } }
    ],
    relatedIds: ["prod-10", "prod-13", "prod-7"]
  },
  {
    id: "prod-10",
    slug: "fil-electrique-rigide-batiment-demo",
    reference: "DEMO-CB-502",
    categoryId: "cables-fils",
    brandId: "brand-4",
    featured: false,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Fil \xC9lectrique Isol\xE9 pour Gainage (Exemple)",
      ar: "\u0633\u0644\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0639\u0632\u0648\u0644 \u0644\u0644\u062A\u0645\u062F\u064A\u062F \u0627\u0644\u062F\u0627\u062E\u0644\u064A (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 c\xE2blage sous gaine pour \xE9clairage et prises.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0644\u062A\u0645\u062F\u064A\u062F\u0627\u062A \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0648\u0627\u0644\u0645\u0642\u0627\u0628\u0633 \u062F\u0627\u062E\u0644 \u0627\u0644\u062C\u062F\u0631\u0627\u0646."
    },
    detailedDescription: {
      fr: "Produit exemple repr\xE9sentant les fils \xE9lectriques unifilaires color\xE9s (phase, neutre, terre) pour le c\xE2blage b\xE2timent.",
      ar: "\u0628\u0637\u0627\u0642\u0629 \u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0644\u0623\u0633\u0644\u0627\u0643 \u0627\u0644\u062A\u0645\u062F\u064A\u062F \u0623\u062D\u0627\u062F\u064A\u0629 \u0627\u0644\u0646\u0648\u0627\u0629 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u0631\u0645\u064A\u0632 \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629 \u0644\u0644\u0645\u0628\u0627\u0646\u064A."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-left",
    schematic: "cable",
    priceMad: 260,
    discountPriceMad: null,
    priceUnit: { fr: "couronne 100m", ar: "\u0644\u0641\u0629 100 \u0645\u062A\u0631" },
    stockQuantity: 85,
    availabilityStatus: "in_stock",
    variants: ["1.5 mm\xB2 (Exemple)", "2.5 mm\xB2 (Exemple)", "4 mm\xB2 (Exemple)", "6 mm\xB2 (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Coloris", ar: "\u0627\u0644\u0623\u0644\u0648\u0627\u0646" }, value: { fr: "Bleu, Rouge, Vert/Jaune, Noir", ar: "\u0623\u0632\u0631\u0642\u060C \u0623\u062D\u0645\u0631\u060C \u0623\u062E\u0636\u0631/\u0623\u0635\u0641\u0631\u060C \u0623\u0633\u0648\u062F" } }
    ],
    relatedIds: ["prod-9", "prod-11", "prod-12"]
  },
  {
    id: "prod-11",
    slug: "interrupteur-mural-encastre-demo",
    reference: "DEMO-IP-601",
    categoryId: "interrupteurs-prises",
    brandId: "brand-3",
    featured: true,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Interrupteur Mural Encastr\xE9 Minimaliste (Exemple)",
      ar: "\u0645\u0641\u062A\u0627\u062D \u0625\u0636\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A \u063A\u0627\u0637\u0633 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 commande d\u2019\xE9clairage simple ou va-et-vient.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0645\u0641\u062A\u0627\u062D \u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0623\u0646\u064A\u0642."
    },
    detailedDescription: {
      fr: "Article d\xE9monstratif illustrant votre catalogue d\u2019appareillage mural r\xE9sidentiel et tertiaire : simple allumage, double allumage et va-et-vient.",
      ar: "\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \u0644\u0641\u0626\u0629 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u0629 \u0648\u0627\u0644\u0645\u0632\u062F\u0648\u062C\u0629 \u0644\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0645\u0643\u0627\u062A\u0628."
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: "object-top",
    schematic: "switch",
    priceMad: 28,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 240,
    availabilityStatus: "in_stock",
    variants: ["Simple allumage (Exemple)", "Va-et-vient (Exemple)", "Double allumage (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Finition", ar: "\u0627\u0644\u0644\u0648\u0646 \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628" }, value: { fr: "Blanc mat / Anthracite (exemple)", ar: "\u0623\u0628\u064A\u0636 \u0645\u0637\u0641\u064A / \u0631\u0645\u0627\u062F\u064A \u062F\u0627\u0643\u0646 (\u0646\u0645\u0648\u0630\u062C)" } },
      { label: { fr: "Pose", ar: "\u0627\u0644\u062A\u0631\u0643\u064A\u0628" }, value: { fr: "Bo\xEEte encastr\xE9e standard", ar: "\u0639\u0644\u0628\u0629 \u063A\u0627\u0637\u0633\u0629 \u0642\u064A\u0627\u0633\u064A\u0629" } }
    ],
    relatedIds: ["prod-12", "prod-15", "prod-10"]
  },
  {
    id: "prod-12",
    slug: "prise-courant-terre-securisee-demo",
    reference: "DEMO-IP-602",
    categoryId: "interrupteurs-prises",
    brandId: "brand-3",
    featured: false,
    published: true,
    isDemo: true,
    application: "residential",
    name: {
      fr: "Prise \xC9lectrique Double avec Terre (Exemple)",
      ar: "\u0645\u0642\u0628\u0633 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0632\u062F\u0648\u062C \u0645\u0624\u0631\u0636 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 alimentation s\xE9curis\xE9e pour \xE9quipements domestiques.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u062A\u0648\u0635\u064A\u0644 \u0622\u0645\u0646 \u0644\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u0627\u0644\u0645\u0643\u062A\u0628\u064A\u0629."
    },
    detailedDescription: {
      fr: "Fiche exemple pour prises \xE9lectriques 2P+T simples, doubles ou \xE9tanches. Personnalisable selon vos gammes partenaires.",
      ar: "\u0628\u0637\u0627\u0642\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0644\u0644\u0645\u0642\u0627\u0628\u0633 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0624\u0631\u0636\u0629 \u0627\u0644\u0645\u0641\u0631\u062F\u0629 \u0648\u0627\u0644\u0645\u0632\u062F\u0648\u062C\u0629 \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0631\u0637\u0648\u0628\u0629."
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: "object-top",
    schematic: "socket",
    priceMad: 42,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 150,
    availabilityStatus: "in_stock",
    variants: ["Simple 2P+T (Exemple)", "Double 2P+T (Exemple)", "\xC9tanche saillie (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Configuration", ar: "\u0627\u0644\u062A\u0643\u0648\u064A\u0646" }, value: { fr: "Avec borne de terre et \xE9clipses", ar: "\u0645\u0632\u0648\u062F \u0628\u062A\u0623\u0631\u064A\u0636 \u0648\u062D\u0645\u0627\u064A\u0629 \u0644\u0644\u0623\u0637\u0641\u0627\u0644" } }
    ],
    relatedIds: ["prod-11", "prod-7", "prod-13"]
  },
  {
    id: "prod-13",
    slug: "disjoncteur-modulaire-tableau-demo",
    reference: "DEMO-DJ-701",
    categoryId: "disjoncteurs-protection",
    brandId: "brand-3",
    featured: true,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Disjoncteur Modulaire Rail DIN (Exemple)",
      ar: "\u0642\u0627\u0637\u0639 \u062F\u0627\u0631\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0639\u064A\u0627\u0631\u064A (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 protection contre les surcharges et courts-circuits.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u062F\u0627\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u062D\u0645\u0644 \u0627\u0644\u0632\u0627\u0626\u062F \u0648\u0627\u0644\u062F\u0627\u0626\u0631\u0629 \u0627\u0644\u0642\u0635\u064A\u0631\u0629."
    },
    detailedDescription: {
      fr: "Article de d\xE9monstration pour vos disjoncteurs magn\xE9tothermiques modulaires destin\xE9s aux tableaux r\xE9sidentiels, commerciaux et industriels.",
      ar: "\u0646\u0645\u0648\u0630\u062C \u062A\u0648\u0636\u064A\u062D\u064A \u0644\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u0639\u064A\u0627\u0631\u064A\u0629 \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-right",
    schematic: "breaker",
    priceMad: 68,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 110,
    availabilityStatus: "in_stock",
    variants: ["10A \u2014 1P+N (Exemple)", "16A \u2014 1P+N (Exemple)", "20A \u2014 1P+N (Exemple)", "32A \u2014 2P (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Montage", ar: "\u0627\u0644\u062A\u062B\u0628\u064A\u062A" }, value: { fr: "Rail DIN sym\xE9trique", ar: "\u0633\u0643\u0629 DIN \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629" } },
      { label: { fr: "Fonction", ar: "\u0627\u0644\u0648\u0638\u064A\u0641\u0629" }, value: { fr: "Protection surcharge et court-circuit", ar: "\u062D\u0645\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u062A\u064A\u0627\u0631 \u0627\u0644\u0632\u0627\u0626\u062F \u0648\u0627\u0644\u0642\u0635\u0631" } }
    ],
    relatedIds: ["prod-14", "prod-7", "prod-9"]
  },
  {
    id: "prod-14",
    slug: "interrupteur-differentiel-protection-demo",
    reference: "DEMO-DJ-702",
    categoryId: "disjoncteurs-protection",
    brandId: "brand-3",
    featured: false,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Interrupteur Diff\xE9rentiel Haute Sensibilit\xE9 (Exemple)",
      ar: "\u0642\u0627\u0637\u0639 \u062A\u0641\u0627\u0636\u0644\u064A \u0639\u0627\u0644\u064A \u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 s\xE9curit\xE9 des personnes et protection des installations.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0648\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0645\u0646 \u062A\u0633\u0631\u0628 \u0627\u0644\u062A\u064A\u0627\u0631 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A."
    },
    detailedDescription: {
      fr: "Produit exemple pour la protection diff\xE9rentielle des circuits \xE9lectriques. Calibres et sensibilit\xE9s \xE0 pr\xE9ciser selon les marques distribu\xE9es.",
      ar: "\u0628\u0637\u0627\u0642\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u062A\u0641\u0627\u0636\u0644\u064A\u0629 \u0644\u0644\u0648\u0642\u0627\u064A\u0629 \u0645\u0646 \u0645\u062E\u0627\u0637\u0631 \u062A\u0633\u0631\u0628 \u0627\u0644\u062A\u064A\u0627\u0631 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A."
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: "object-right",
    schematic: "breaker",
    priceMad: 290,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 0,
    availabilityStatus: "out_of_stock",
    variants: ["25A (Exemple)", "40A (Exemple)", "63A (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "R\xF4le", ar: "\u0627\u0644\u062F\u0648\u0631" }, value: { fr: "D\xE9tection de fuite \xE0 la terre", ar: "\u0631\u0635\u062F \u062A\u0633\u0631\u0628 \u0627\u0644\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0631\u0636\u064A" } }
    ],
    relatedIds: ["prod-13", "prod-7", "prod-12"]
  },
  {
    id: "prod-15",
    slug: "dalle-spot-led-architectural-demo",
    reference: "DEMO-LD-801",
    categoryId: "eclairage-led",
    brandId: "brand-5",
    featured: false,
    published: true,
    isDemo: true,
    application: "both",
    name: {
      fr: "Dalle & Spot LED Encastrable Aluminium (Exemple)",
      ar: "\u0644\u0648\u062D \u0648\u0645\u0635\u0628\u0627\u062D LED \u063A\u0627\u0637\u0633 \u0628\u0625\u0637\u0627\u0631 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 \xE9clairage basse consommation pour faux plafonds.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0625\u0636\u0627\u0621\u0629 \u0627\u0642\u062A\u0635\u0627\u062F\u064A\u0629 \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629 \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629."
    },
    detailedDescription: {
      fr: "Fiche exemple pour votre offre d\u2019\xE9clairage LED architectural : dalles carr\xE9es, spots ronds orientables et temp\xE9ratures de couleur vari\xE9es.",
      ar: "\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \u0644\u0625\u0636\u0627\u0621\u0629 LED \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629: \u0623\u0644\u0648\u0627\u062D \u0645\u0631\u0628\u0639\u0629 \u0648\u0645\u0635\u0627\u0628\u064A\u062D \u062F\u0627\u0626\u0631\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0628\u062F\u0631\u062C\u0627\u062A \u0625\u0636\u0627\u0621\u0629 \u0645\u062A\u0646\u0648\u0639\u0629."
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: "object-bottom",
    schematic: "led",
    priceMad: 110,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 75,
    availabilityStatus: "in_stock",
    variants: ["Spot 12W (Exemple)", "Panneau 18W (Exemple)", "Dalle 40W 60\xD760 (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Teintes disponibles", ar: "\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0625\u0636\u0627\u0621\u0629" }, value: { fr: "Blanc chaud / Neutre / Froid (exemple)", ar: "\u0623\u0628\u064A\u0636 \u062F\u0627\u0641\u0626 / \u0645\u062D\u0627\u064A\u062F / \u0628\u0627\u0631\u062F (\u0646\u0645\u0648\u0630\u062C)" } },
      { label: { fr: "Corps", ar: "\u0627\u0644\u0647\u064A\u0643\u0644" }, value: { fr: "Aluminium bross\xE9", ar: "\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u0635\u0642\u0648\u0644" } }
    ],
    relatedIds: ["prod-16", "prod-11", "prod-10"]
  },
  {
    id: "prod-16",
    slug: "projecteur-led-etanche-chantier-demo",
    reference: "DEMO-LD-802",
    categoryId: "eclairage-led",
    brandId: "brand-5",
    featured: false,
    published: true,
    isDemo: true,
    application: "industrial",
    name: {
      fr: "Projecteur LED Ext\xE9rieur & Entrep\xF4t (Exemple)",
      ar: "\u0643\u0634\u0627\u0641 LED \u062E\u0627\u0631\u062C\u064A \u0648\u0644\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A (\u0646\u0645\u0648\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A)"
    },
    shortDescription: {
      fr: "Produit de d\xE9monstration \u2014 \xE9clairage haute visibilit\xE9 pour fa\xE7ades et zones logistiques.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0625\u0636\u0627\u0621\u0629 \u0642\u0648\u064A\u0629 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A \u0648\u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u0639\u0645\u0644."
    },
    detailedDescription: {
      fr: "Produit d\xE9monstratif pour l\u2019\xE9clairage professionnel ext\xE9rieur, les entrep\xF4ts industriels et les zones de chantier.",
      ar: "\u0645\u0646\u062A\u062C \u062A\u0648\u0636\u064A\u062D\u064A \u0644\u0643\u0634\u0627\u0641\u0627\u062A \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0642\u0648\u064A\u0629 \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A."
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: "object-bottom",
    schematic: "led",
    priceMad: 195,
    discountPriceMad: null,
    priceUnit: { fr: "pi\xE8ce", ar: "\u0642\u0637\u0639\u0629" },
    stockQuantity: 14,
    availabilityStatus: "low_stock",
    variants: ["50W (Exemple)", "100W (Exemple)", "150W (Exemple)"],
    specs: [
      { label: { fr: "Statut fiche", ar: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629" }, value: { fr: "Contenu de d\xE9monstration", ar: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A \u062A\u0648\u0636\u064A\u062D\u064A" } },
      { label: { fr: "Usage", ar: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }, value: { fr: "Ext\xE9rieur, d\xE9p\xF4ts et parkings", ar: "\u062E\u0627\u0631\u062C\u064A\u060C \u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A \u0648\u0645\u0648\u0627\u0642\u0641" } }
    ],
    relatedIds: ["prod-15", "prod-9", "prod-5"]
  },
  // === IMPORTED CATALOG PRODUCTS ===
  {
    "id": "prod-20352-sn",
    "slug": "applique-murale-exterieure-inox-sn-20352-sn",
    "reference": "20352-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Inox (SN)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure cylindrique en acier inoxydable avec lamelles.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0639 \u062D\u0644\u0642\u0627\u062A."
    },
    "detailedDescription": {
      "fr": "Applique murale ext\xE9rieure robuste en inox bross\xE9 (SN) avec diffuseur \xE0 lamelles anti-\xE9blouissement id\xE9ale pour fa\xE7ades et jardins.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0645\u062A\u064A\u0646 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u062D\u062C\u0628 \u0627\u0644\u062A\u0648\u0647\u062C \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_56.jpg",
    "galleryImages": [
      "/assets/products/img_56.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 159,
    "discountPriceMad": 195,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "10 pi\xE8ces",
          "ar": "10 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Ext\xE9rieure Inox 20352-SN | \xC9clairage Fa\xE7ade",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0633\u062A\u0627\u0646\u0644\u0633 20352-SN | \u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 20352-SN en acier inoxydable r\xE9sistante aux intemp\xE9ries \xE0 159 DH.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 20352-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062C\u0648\u064A\u0629 \u0628\u0640 159 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-cg80022-3-fgd",
    "slug": "suspension-moderne-anneau-croissant-dore-cristal-cg80022-3-fgd",
    "reference": "CG80022/3-FGD",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Anneau Croissant Dor\xE9 & Cristal",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0647\u0644\u0627\u0644 \u0648\u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644"
    },
    "shortDescription": {
      "fr": "Suspension LED design anneau croissant dor\xE9 et sph\xE8re en cristal bulles.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u0639\u0635\u0631\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u062D\u0644\u0642\u0629 \u0630\u0647\u0628\u064A\u0629 \u0648\u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0636\u064A\u0626\u0629."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu contemporain finition or brillant associant un arc LED lumineux et une boule en cristal \xE0 bulles pour salon ou chambre.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0641\u0627\u062E\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0642\u0648\u0633 \u0645\u0636\u064A\u0621 \u0648\u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0632\u062E\u0631\u0641\u0629 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645."
    },
    "image": "/assets/products/img_57.jpg",
    "galleryImages": [
      "/assets/products/img_57.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Cristal",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "1 pi\xE8ce",
          "ar": "1 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Anneau Dor\xE9 & Cristal CG80022/3-FGD",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644 CG80022/3-FGD"
    },
    "seoDescription": {
      "fr": "Suspension moderne CG80022/3-FGD dor\xE9e avec sph\xE8re cristal bulles pour une d\xE9coration raffin\xE9e.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 CG80022/3-FGD \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0648\u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0644\u062F\u064A\u0643\u0648\u0631 \u0631\u0627\u0642\u064A."
    }
  },
  {
    "id": "prod-prof-1614-1-3m",
    "slug": "profile-aluminium-led-dore-1614-1-3-metres-prof-1614-1-3m",
    "reference": "PROF-1614-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profil\xE9 Aluminium LED Dor\xE9 1614-1 (3 M\xE8tres)",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F LED \u0630\u0647\u0628\u064A 1614-1 (3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 aluminium gold 1614-1 pour ruban LED barre de 3 m\xE8tres.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0630\u0647\u0628\u064A 1614-1 \u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631."
    },
    "detailedDescription": {
      "fr": "Profil\xE9 en aluminium anodis\xE9 dor\xE9 mod\xE8le 1614-1 avec diffuseur opale assurant une lumi\xE8re homog\xE8ne et une excellente dissipation thermique.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0648\u062F\u064A\u0644 1614-1 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0644\u0636\u0648\u0621 \u0644\u062A\u0648\u0632\u064A\u0639 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u062A\u0628\u0631\u064A\u062F \u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F."
    },
    "image": "/assets/products/img_58.jpg",
    "galleryImages": [
      "/assets/products/img_58.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "\u0627\u0644\u0637\u0648\u0644"
        },
        "value": {
          "fr": "3 m\xE8tres",
          "ar": "3 \u0623\u0645\u062A\u0627\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profil\xE9 LED Aluminium Gold 1614-1 / 3M",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 1614-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profil\xE9 LED en aluminium dor\xE9 1614-1 longueur 3m avec diffuseur opale pour ruban LED.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 1614-1 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F."
    }
  },
  {
    "id": "prod-20121-2-1-00-bk",
    "slug": "borne-exterieure-jardin-cylindrique-1-00m-noire-20121-2-1-00-bk",
    "reference": "20121-2-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Cylindrique 1.00m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 1.00 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin hauteur 1 m\xE8tre finition noire.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1 \u0645\u062A\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 1.00m en m\xE9tal noir avec diffuseur blanc opalin id\xE9al pour all\xE9es jardins et terrasses.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1.00 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0631\u0623\u0633 \u0623\u0628\u064A\u0636 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_59.jpg",
    "galleryImages": [
      "/assets/products/img_59.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 230,
    "discountPriceMad": 280,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Noire 20121-2(1,00)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062D\u062F\u064A\u0642\u0629 1.00\u0645 \u0623\u0633\u0648\u062F 20121-2(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20121-2(1,00)-BK hauteur 1m noire robuste \xE0 230 DH.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20121-2(1,00)-BK \u0628\u0627\u0631\u062A\u0641\u0627\u0639 \u0645\u062A\u0631 \u0648\u0627\u062D\u062F \u0628\u0640 230 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-qd-6-bk-pvc",
    "slug": "support-spot-encastrable-carre-pvc-noir-qd-6-bk-pvc",
    "reference": "QD-6-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carr\xE9 PVC Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 PVC \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot carr\xE9 orientable en PVC noir mat.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-6 en PVC noir l\xE9ger anti-corrosion avec anneau orientable et clips de fixation.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-6 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u062E\u0641\u064A\u0641 \u0648\u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0631\u0637\u0648\u0628\u0629 \u0645\u0639 \u062D\u0644\u0642\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647."
    },
    "image": "/assets/products/img_60.jpg",
    "galleryImages": [
      "/assets/products/img_60.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carr\xE9 PVC Noir QD-6",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 PVC \u0623\u0633\u0648\u062F QD-6"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-6 en PVC noir \xE9conomique et pratique pour faux plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-6 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0639\u0645\u0644\u064A \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    }
  },
  {
    "id": "prod-b1-wh",
    "slug": "lampe-de-table-sculpturale-platre-blanche-b1-wh",
    "reference": "B1-WH",
    "categoryId": "lampes-bureau-table",
    "brandId": "brand-best-mark",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Sculpturale Pl\xE2tre Blanche",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0645\u0646 \u0627\u0644\u062C\u0628\u0633 \u0627\u0644\u0623\u0628\u064A\u0636 \u0648\u0627\u0644\u0632\u062C\u0627\u062C"
    },
    "shortDescription": {
      "fr": "Lampe sculpturale artisanale en pl\xE2tre blanc et globe verre G9.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0628\u0642\u0627\u0639\u062F\u0629 \u062C\u0628\u0633 \u0623\u0628\u064A\u0636 \u0648\u0643\u0631\u0629 \u0632\u062C\u0627\u062C\u064A\u0629 G9."
    },
    "detailedDescription": {
      "fr": "Lampe d\xE9corative Best Mark B1-WH fabriqu\xE9e en pl\xE2tre textur\xE9 blanc et diffuseur sph\xE9rique G9 cr\xE9ant une lumi\xE8re douce et apaisante.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062F\u064A\u0643\u0648\u0631 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 B1-WH \u0645\u0635\u0646\u0648\u0639 \u0645\u0646 \u0627\u0644\u062C\u0628\u0633 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0645\u0639 \u0643\u0631\u0629 \u0632\u062C\u0627\u062C\u064A\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0647\u0627\u062F\u0626\u0629 \u0648\u0646\u0627\u0639\u0645\u0629."
    },
    "image": "/assets/products/img_61.jpg",
    "galleryImages": [
      "/assets/products/img_61.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 235,
    "discountPriceMad": 280,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Pl\xE2tre (Bourdonel)",
          "ar": "\u062C\u0628\u0633 \u0641\u0646\u064A"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "G9",
          "ar": "G9"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "\u0627\u0644\u0623\u0628\u0639\u0627\u062F"
        },
        "value": {
          "fr": "18\xD712\xD716 cm",
          "ar": "18\xD712\xD716 \u0633\u0645"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Sculpturale Pl\xE2tre Blanche B1-WH | Best Mark",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0623\u0628\u064A\u0636 B1-WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Lampe sculpturale Best Mark B1-WH en pl\xE2tre blanc pour salon chambre ou entr\xE9e.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A B1-WH \u0645\u0646 Best Mark \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645."
    }
  },
  {
    "id": "prod-mx-5066-6000k-bk",
    "slug": "applique-murale-up-down-led-ip65-noire-6000k-mx-5066-6000k-bk",
    "reference": "MX-5066/6000K-BK",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Noire 6000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0623\u0633\u0648\u062F 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down noire lumi\xE8re froide 6000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0623\u0633\u0648\u062F \u0623\u0628\u064A\u0636 \u0628\u0627\u0631\u062F 6000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3\xD73W \xE9tanche IP65 finition noire diffusant un faisceau lumineux blanc froid 6000K haut et bas.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0642\u0648\u0629 3\xD73 \u0648\u0627\u0637 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621 6000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644."
    },
    "image": "/assets/products/img_62.jpg",
    "galleryImages": [
      "/assets/products/img_62.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "3\xD73W",
          "ar": "3\xD73 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K \u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Noire 6000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0623\u0633\u0648\u062F 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 noire IP65 6000K pour fa\xE7ade et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0623\u0633\u0648\u062F IP65 6000K \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-dp-24v-6-25a-150w",
    "slug": "transformateur-led-slim-24v-6-25a-150w-dp-24v-6-25a-150w",
    "reference": "DP-24V-6.25A-150W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 24V 6.25A 150W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 24 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 150 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventil\xE9e 24V DC 6.25A 150W format slim.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0645\u0647\u0648\u0649 24 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 150 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-150W-24V entr\xE9e 100-240V sortie 24V 6.25A 150W bo\xEEtier perfor\xE9 pour refroidissement optimal.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-150W-24V \u062F\u062E\u0644 100-240 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 24 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 150 \u0648\u0627\u0637 \u0645\u0639 \u062A\u0647\u0648\u064A\u0629 \u0645\u0645\u062A\u0627\u0632\u0629."
    },
    "image": "/assets/products/img_63.jpg",
    "galleryImages": [
      "/assets/products/img_63.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "150W 24V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "150W",
          "ar": "150 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "24V 6.25A",
          "ar": "24 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "150 pi\xE8ces",
          "ar": "150 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 24V 150W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 24 \u0641\u0648\u0644\u062A 150 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 24V 6.25A 150W Best Mark haute performance pour rubans et n\xE9ons 24V.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 24 \u0641\u0648\u0644\u062A 150 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0644\u0634\u0631\u0627\u0626\u0637 \u0627\u0644\u0644\u064A\u062F \u0648\u0627\u0644\u0646\u064A\u0648\u0646 24 \u0641\u0648\u0644\u062A."
    }
  },
  {
    "id": "prod-0232-bk",
    "slug": "suspension-porcelaine-texturee-noire-e27-0232-bk",
    "reference": "0232/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Noire E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0623\u0633\u0648\u062F E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en porcelaine textur\xE9e noire douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/BK en porcelaine au fini textur\xE9 organique noir offrant une ambiance chaleureuse.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/BK \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u062A\u0634\u0637\u064A\u0628 \u0645\u0632\u062E\u0631\u0641 \u0637\u0628\u064A\u0639\u064A \u064A\u0645\u0646\u062D \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0648\u0623\u0646\u064A\u0642\u0629."
    },
    "image": "/assets/products/img_64.jpg",
    "galleryImages": [
      "/assets/products/img_64.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 299,
    "discountPriceMad": 360,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Noire 0232/BK | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0623\u0633\u0648\u062F 0232/BK | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension design Best Mark 0232/BK en porcelaine textur\xE9e noire id\xE9ale pour cuisine et salle \xE0 manger.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/BK \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0644\u0644\u0645\u0637\u0628\u062E \u0648\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645."
    }
  },
  {
    "id": "prod-20353-0-45-bk",
    "slug": "borne-exterieure-jardin-lamelles-0-45m-noire-20353-0-45-bk",
    "reference": "20353-0.45-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Lamelles 0.45m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u062D\u0644\u0642\u0627\u062A 0.45 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin \xE0 lamelles 45 cm finition noire.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u062D\u0644\u0642\u0627\u062A \u062D\u062C\u0628 \u0627\u0644\u062A\u0648\u0647\u062C 45 \u0633\u0645 \u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Potelet d'\xE9clairage ext\xE9rieur hauteur 0.45m en m\xE9tal noir avec diffuseur \xE0 lamelles id\xE9al pour balisage de jardin.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 0.45 \u0645\u062A\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u0645\u0639\u062F\u0646\u064A\u0629 \u0645\u062B\u0627\u0644\u064A \u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u0645\u0631\u0627\u062A \u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_65.jpg",
    "galleryImages": [
      "/assets/products/img_65.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Noire 20353-(0,45)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 0.45\u0645 \u0623\u0633\u0648\u062F 20353-(0,45)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20353-(0,45)-BK hauteur 0.45m noire \xE0 199 DH.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20353-(0,45)-BK \u0628\u0627\u0631\u062A\u0641\u0627\u0639 45 \u0633\u0645 \u0628\u0640 199 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-0229-wh",
    "slug": "suspension-porcelaine-texturee-blanche-cloche-e27-0229-wh",
    "reference": "0229/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Blanche Cloche E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0623\u0628\u064A\u0636 \u0634\u0643\u0644 \u062C\u0631\u0633 E27"
    },
    "shortDescription": {
      "fr": "Suspension haute en porcelaine textur\xE9e blanche douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0627\u0644\u0623\u0628\u064A\u0636 \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0229/WH en porcelaine blanche textur\xE9e forme cloche allong\xE9e id\xE9ale pour \xEElot ou caf\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0229/WH \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u062A\u0635\u0645\u064A\u0645 \u0623\u0646\u064A\u0642 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u0637\u0627\u0628\u062E \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A."
    },
    "image": "/assets/products/img_66.jpg",
    "galleryImages": [
      "/assets/products/img_66.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 359,
    "discountPriceMad": 430,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0229/WH | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0623\u0628\u064A\u0636 0229/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0229/WH en porcelaine textur\xE9e blanche \xE9l\xE9gante et durable \xE0 359 DH.",
      "ar": "\u062B\u0631\u064A\u0627 Best Mark \u0645\u0648\u062F\u064A\u0644 0229/WH \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0640 359 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-20111-bk",
    "slug": "piquet-jardin-exterieur-noir-mat-20111-bk",
    "reference": "20111-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Piquet Jardin Ext\xE9rieur Noir Mat",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
    },
    "shortDescription": {
      "fr": "Borne piquet de jardin \xE0 planter finition noire et diffuseur blanc.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062D\u062F\u064A\u0642\u0629 \u0628\u063A\u0631\u0633 \u0623\u0631\u0636\u064A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0631\u0623\u0633 \u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Piquet d'\xE9clairage ext\xE9rieur biseaut\xE9 en m\xE9tal noir avec diffuseur cylindrique opalin facile \xE0 planter en terre.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u063A\u0631\u0633 \u0641\u064A \u0627\u0644\u062A\u0631\u0628\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u063A\u0637\u0627\u0621 \u0625\u0636\u0627\u0621\u0629 \u0623\u0628\u064A\u0636 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_67.jpg",
    "galleryImages": [
      "/assets/products/img_67.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 120,
    "discountPriceMad": 145,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Installation",
          "ar": "\u0627\u0644\u062A\u0631\u0643\u064A\u0628"
        },
        "value": {
          "fr": "\xC0 piquer",
          "ar": "\u063A\u0631\u0633 \u0623\u0631\u0636\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "15 pi\xE8ces",
          "ar": "15 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Piquet Jardin Noir 20111-BK | \xC9clairage Ext\xE9rieur",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u062D\u062F\u0627\u0626\u0642 \u0623\u0633\u0648\u062F 20111-BK | \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Piquet de jardin 20111-BK noir pratique et r\xE9sistant pour \xE9clairage ext\xE9rieur \xE0 120 DH.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u0644\u0644\u062D\u062F\u0627\u0626\u0642 20111-BK \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0640 120 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-qd-7-bk-pvc",
    "slug": "support-spot-encastrable-double-carre-pvc-noir-qd-7-bk-pvc",
    "reference": "QD-7-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Carr\xE9 PVC Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A \u0645\u0631\u0628\u0639 PVC \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en PVC noir mat.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rectangulaire 2 t\xEAtes QD-7 en PVC noir l\xE9ger et r\xE9sistant pour faux plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0633\u062A\u0637\u064A\u0644 \u0628\u0641\u062A\u062D\u062A\u064A\u0646 QD-7 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u062A\u064A\u0646 \u0648\u0627\u0644\u062E\u0641\u064A\u0641 \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    },
    "image": "/assets/products/img_68.jpg",
    "galleryImages": [
      "/assets/products/img_68.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double PVC Noir QD-7",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A PVC \u0623\u0633\u0648\u062F QD-7"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double QD-7 en PVC noir design moderne et \xE9conomique.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A QD-7 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A."
    }
  },
  {
    "id": "prod-20121-2-1-00-sn",
    "slug": "borne-exterieure-jardin-cylindrique-1-00m-inox-sn-20121-2-1-00-sn",
    "reference": "20121-2-1.00-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Cylindrique 1.00m Inox (SN)",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 1.00 \u0645\u062A\u0631 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin hauteur 1 m\xE8tre en acier inoxydable.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 1.00m en inox bross\xE9 (SN) avec diffuseur blanc r\xE9sistant \xE0 la rouille.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1.00 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0627\u0644\u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0635\u062F\u0623."
    },
    "image": "/assets/products/img_69.jpg",
    "galleryImages": [
      "/assets/products/img_69.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Inox 20121-2(1,00)-SN",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062D\u062F\u064A\u0642\u0629 1.00\u0645 \u0633\u062A\u0627\u0646\u0644\u0633 20121-2(1,00)-SN"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20121-2(1,00)-SN en inox hauteur 1m pour all\xE9es et espaces verts.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20121-2(1,00)-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 \u0645\u062A\u0631 \u0648\u0627\u062D\u062F."
    }
  },
  {
    "id": "prod-q007",
    "slug": "lampe-de-table-classique-abat-jour-dore-3-couleurs-q007",
    "reference": "Q007",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Classique Abat-Jour Dor\xE9 (3 Couleurs)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0628\u062D\u0627\u0641\u0629 \u0630\u0647\u0628\u064A\u0629 (3 \u0623\u0644\u0648\u0627\u0646)"
    },
    "shortDescription": {
      "fr": "Lampe de chevet \xE9l\xE9gante avec abat-jour bordure dor\xE9e disponible en 3 coloris.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0623\u0646\u064A\u0642 \u0628\u063A\u0637\u0627\u0621 \u0642\u0645\u0627\u0634\u064A \u0648\u062D\u0627\u0641\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u0648\u0641\u0631 \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646."
    },
    "detailedDescription": {
      "fr": "Lampe de table d\xE9corative Q007 \xE0 pied conique et abat-jour tissu liser\xE9 dor\xE9 id\xE9ale pour table de nuit ou bureau.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u062A\u0632\u064A\u064A\u0646\u064A Q007 \u0628\u0642\u0627\u0639\u062F\u0629 \u0623\u0646\u064A\u0642\u0629 \u0648\u063A\u0637\u0627\u0621 \u0642\u0645\u0627\u0634\u064A \u0645\u0632\u064A\u0646 \u0628\u062D\u0627\u0641\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u062B\u0627\u0644\u064A \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645 \u0648\u0627\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A."
    },
    "image": "/assets/products/img_70.jpg",
    "galleryImages": [
      "/assets/products/img_70.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Marron",
      "Dor\xE9",
      "Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleurs",
          "ar": "\u0627\u0644\u0623\u0644\u0648\u0627\u0646"
        },
        "value": {
          "fr": "Marron, Dor\xE9, Noir",
          "ar": "\u0628\u0646\u064A\u060C \u0630\u0647\u0628\u064A\u060C \u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe de Table Q007 | Marron, Dor\xE9 & Noir",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 Q007 | \u0628\u0646\u064A\u060C \u0630\u0647\u0628\u064A \u0648\u0623\u0633\u0648\u062F"
    },
    "seoDescription": {
      "fr": "Lampe de table Q007 \xE9l\xE9gante avec finitions dor\xE9es disponible en 3 couleurs \xE0 150 DH.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0623\u0646\u064A\u0642 Q007 \u0628\u0644\u0645\u0633\u0627\u062A \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u0648\u0641\u0631 \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646 \u0628\u0640 150 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-0229-bk",
    "slug": "suspension-porcelaine-texturee-noire-cloche-e27-0229-bk",
    "reference": "0229/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Noire Cloche E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0623\u0633\u0648\u062F \u0634\u0643\u0644 \u062C\u0631\u0633 E27"
    },
    "shortDescription": {
      "fr": "Suspension haute en porcelaine textur\xE9e noire douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0229/BK en porcelaine noire textur\xE9e forme cloche allong\xE9e id\xE9ale pour d\xE9coration moderne.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0229/BK \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u062A\u0635\u0645\u064A\u0645 \u0631\u0627\u0642\u064A \u0644\u0644\u062F\u064A\u0643\u0648\u0631 \u0627\u0644\u0639\u0635\u0631\u064A."
    },
    "image": "/assets/products/img_71.jpg",
    "galleryImages": [
      "/assets/products/img_71.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 359,
    "discountPriceMad": 430,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Noire 0229/BK | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0623\u0633\u0648\u062F 0229/BK | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0229/BK en porcelaine textur\xE9e noire design contemporain \xE0 359 DH.",
      "ar": "\u062B\u0631\u064A\u0627 Best Mark \u0645\u0648\u062F\u064A\u0644 0229/BK \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0640 359 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-c13-bk-6000k",
    "slug": "suspension-led-hexagonale-noire-6000k-c13-bk-6000k",
    "reference": "C13-BK-6000K",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Hexagonale Noire 6000K",
      "ar": "\u062B\u0631\u064A\u0627 LED \u0633\u062F\u0627\u0633\u064A\u0629 \u0627\u0644\u0634\u0643\u0644 \u0633\u0648\u062F\u0627\u0621 6000K"
    },
    "shortDescription": {
      "fr": "Suspension LED g\xE9om\xE9trique hexagonale noire lumi\xE8re blanche 6000K.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u0647\u0646\u062F\u0633\u064A\u0629 \u0633\u062F\u0627\u0633\u064A\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621 6000K."
    },
    "detailedDescription": {
      "fr": "Lustre suspendu moderne forme hexagone finition noire avec \xE9clairage LED int\xE9gr\xE9 6000K pour bureau salon ou magasin.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0639\u0635\u0631\u064A\u0629 \u0628\u0634\u0643\u0644 \u0633\u062F\u0627\u0633\u064A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629 6000K \u0644\u0644\u0645\u0643\u0627\u062A\u0628 \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A \u0648\u0627\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A."
    },
    "image": "/assets/products/img_72.jpg",
    "galleryImages": [
      "/assets/products/img_72.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Forme",
          "ar": "\u0627\u0644\u0634\u0643\u0644"
        },
        "value": {
          "fr": "Hexagonale",
          "ar": "\u0633\u062F\u0627\u0633\u064A"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Temp\xE9rature",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "10 pi\xE8ces",
          "ar": "10 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Hexagonale Noire C13 6000K",
      "ar": "\u062B\u0631\u064A\u0627 LED \u0633\u062F\u0627\u0633\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 C13 6000K"
    },
    "seoDescription": {
      "fr": "Suspension LED hexagonale C13 noire 6000K au design g\xE9om\xE9trique contemporain.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u0633\u062F\u0627\u0633\u064A\u0629 C13 \u0633\u0648\u062F\u0627\u0621 6000K \u0628\u062A\u0635\u0645\u064A\u0645 \u0647\u0646\u062F\u0633\u064A \u0639\u0635\u0631\u064A."
    }
  },
  {
    "id": "prod-6881-2-bg",
    "slug": "suspension-double-lanterne-vintage-dore-antique-6881-2-bg",
    "reference": "6881-2/BG",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Double Lanterne Vintage Dor\xE9 Antique",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0632\u062F\u0648\u062C\u0629 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "shortDescription": {
      "fr": "Lustre suspendu 2 lanternes vintage finition dor\xE9 antique douilles E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u064A\u0646 \u0628\u0644\u0648\u0646 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642 \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Suspension rustique et vintage \xE0 2 lanternes en m\xE9tal dor\xE9 antique et verre transparent cha\xEEnes r\xE9glables 220-240V.",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642 \u0648\u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0634\u0641\u0627\u0641 \u0645\u0639 \u0633\u0644\u0627\u0633\u0644 \u062A\u0639\u0644\u064A\u0642 \u0645\u062A\u064A\u0646\u0629 \u062A\u0639\u0645\u0644 \u0639\u0644\u0649 220-240 \u0641\u0648\u0644\u062A."
    },
    "image": "/assets/products/img_73.jpg",
    "galleryImages": [
      "/assets/products/img_73.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "2\xD7E27",
          "ar": "2\xD7E27"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9 Antique",
          "ar": "\u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Double Lanterne 6881-2/BG | Dor\xE9 Antique",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 6881-2/BG | \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "seoDescription": {
      "fr": "Suspension 2 lanternes vintage 6881-2/BG en m\xE9tal dor\xE9 antique id\xE9ale pour salon caf\xE9 et restaurant.",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 6881-2/BG \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A \u0648\u0627\u0644\u0645\u0637\u0627\u0639\u0645."
    }
  },
  {
    "id": "prod-qd-1-wh-pvc",
    "slug": "support-spot-encastrable-rond-profond-pvc-blanc-qd-1-wh-pvc",
    "reference": "QD-1-WH-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Profond PVC Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0639\u0645\u064A\u0642 PVC \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot rond profond anti-\xE9blouissement en PVC blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0639\u0645\u064A\u0642 \u0645\u0627\u0646\u0639 \u0644\u0644\u062A\u0648\u0647\u062C \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC blanc mat \xE0 bord profond offrant une int\xE9gration discr\xE8te au plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-1 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0637\u0641\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u064A\u0642 \u0648\u0645\u0631\u064A\u062D \u0644\u0644\u0639\u064A\u0646."
    },
    "image": "/assets/products/img_74.jpg",
    "galleryImages": [
      "/assets/products/img_74.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "200 pi\xE8ces",
          "ar": "200 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Blanc QD-1",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0628\u064A\u0636 QD-1"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC blanc design profond anti-\xE9blouissement.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-1 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u064A\u0642 \u0645\u0627\u0646\u0639 \u0644\u0644\u062A\u0648\u0647\u062C."
    }
  },
  {
    "id": "prod-20121-2-0-45-sn",
    "slug": "borne-exterieure-jardin-cylindrique-0-45m-inox-sn-20121-2-0-45-sn",
    "reference": "20121-2-0.45-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Cylindrique 0.45m Inox (SN)",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 0.45 \u0645\u062A\u0631 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin hauteur 45 cm en acier inoxydable.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 45 \u0633\u0645 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 0.45m en inox bross\xE9 (SN) avec diffuseur opalin blanc pour all\xE9es et terrasses.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 0.45 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u0631\u0623\u0633 \u0623\u0628\u064A\u0636 \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_75.jpg",
    "galleryImages": [
      "/assets/products/img_75.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Inox 20121-2(0,45)-SN",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 0.45\u0645 \u0633\u062A\u0627\u0646\u0644\u0633 20121-2(0,45)-SN"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20121-2(0,45)-SN en inox hauteur 45 cm r\xE9sistante \xE0 la corrosion.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20121-2(0,45)-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 45 \u0633\u0645."
    }
  },
  {
    "id": "prod-qd-3-bk-gold",
    "slug": "support-spot-encastrable-rond-pvc-noir-or-uv-qd-3-bk-gold",
    "reference": "QD-3-BK-GOLD",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir & Or UV",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A \u0644\u0627\u0645\u0639"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir avec r\xE9flecteur int\xE9rieur dor\xE9 UV.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0645\u0639 \u0639\u0627\u0643\u0633 \u062F\u0627\u062E\u0644\u064A \u0630\u0647\u0628\u064A \u0644\u0627\u0645\u0639."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-3 en PVC noir mat avec anneau int\xE9rieur finition or brillant cr\xE9ant un reflet chaleureux.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-3 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u062D\u0644\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0644\u0627\u0645\u0639."
    },
    "image": "/assets/products/img_76.jpg",
    "galleryImages": [
      "/assets/products/img_76.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Or UV",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond Noir & Or UV QD-3",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A QD-3"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-3 noir et or UV en PVC \xE9l\xE9gant \xE0 15 DH.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-3 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0628\u0640 15 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-sbt-6849-ip44",
    "slug": "support-spot-etanche-ip44-rond-noir-mat-sbt-6849-ip44",
    "reference": "SBT-6849-IP44",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot \xC9tanche IP44 Rond Noir Mat",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0631\u0637\u0648\u0628\u0629 IP44 \u062F\u0627\u0626\u0631\u064A \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot encastrable \xE9tanche IP44 noir id\xE9al pour salle de bain.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP44 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062D\u0645\u0627\u0645\u0627\u062A."
    },
    "detailedDescription": {
      "fr": "Support spot profond \xE9tanche IP44 SBT-6849 noir mat con\xE7u pour pi\xE8ces humides salles de bain et ext\xE9rieurs abrit\xE9s.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0639\u0645\u064A\u0642 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 \u0648\u0627\u0644\u0631\u0637\u0648\u0628\u0629 IP44 \u0645\u0648\u062F\u064A\u0644 SBT-6849 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062D\u0645\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u0645\u0637\u0627\u0628\u062E."
    },
    "image": "/assets/products/img_77.jpg",
    "galleryImages": [
      "/assets/products/img_77.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 49,
    "discountPriceMad": 60,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP44",
          "ar": "IP44"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot \xC9tanche IP44 Noir SBT-6849",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP44 \u0623\u0633\u0648\u062F SBT-6849"
    },
    "seoDescription": {
      "fr": "Support spot encastrable \xE9tanche IP44 SBT-6849 noir id\xE9al pour salle de bain \xE0 49 DH.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0631\u0637\u0648\u0628\u0629 IP44 SBT-6849 \u0623\u0633\u0648\u062F \u0644\u0644\u062D\u0645\u0627\u0645\u0627\u062A \u0628\u0640 49 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-mx-5066-3000k-wh",
    "slug": "applique-murale-up-down-led-ip65-blanche-3000k-mx-5066-3000k-wh",
    "reference": "MX-5066/3000K-WH",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Blanche 3000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0623\u0628\u064A\u0636 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down blanche lumi\xE8re chaude 3000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0623\u0628\u064A\u0636 \u062F\u0627\u0641\u0626 3000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3\xD73W \xE9tanche IP65 finition blanche diffusant une lumi\xE8re chaude 3000K vers le haut et le bas.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0642\u0648\u0629 3\xD73 \u0648\u0627\u0637 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 3000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644."
    },
    "image": "/assets/products/img_78.jpg",
    "galleryImages": [
      "/assets/products/img_78.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Blanc"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "3\xD73W",
          "ar": "3\xD73 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K \u062F\u0627\u0641\u0626"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Blanche 3000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0623\u0628\u064A\u0636 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 blanche IP65 3000K pour fa\xE7ade et terrasse.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0623\u0628\u064A\u0636 IP65 3000K \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0641\u0627\u062A."
    }
  },
  {
    "id": "prod-20354-sn",
    "slug": "applique-murale-exterieure-boule-inox-sn-20354-sn",
    "reference": "20354-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Boule Inox (SN)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure en inox avec globe opalin blanc.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0639 \u0643\u0631\u0629 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Applique ext\xE9rieure en acier inoxydable bross\xE9 (SN) surmont\xE9e d'une sph\xE8re blanche diffusante r\xE9sistante aux intemp\xE9ries.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u0648\u0632\u0639\u0629 \u0644\u0644\u0636\u0648\u0621 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062C\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_79.jpg",
    "galleryImages": [
      "/assets/products/img_79.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "\u0627\u0644\u063A\u0637\u0627\u0621"
        },
        "value": {
          "fr": "Globe blanc",
          "ar": "\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "4 pi\xE8ces",
          "ar": "4 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Boule Inox 20354-SN",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0631\u0629 \u0633\u062A\u0627\u0646\u0644\u0633 20354-SN"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 20354-SN en inox avec globe blanc pour fa\xE7ade et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 20354-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0628\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-0232-wh",
    "slug": "suspension-porcelaine-texturee-blanche-e27-0232-wh",
    "reference": "0232/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Blanche E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0623\u0628\u064A\u0636 E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en gypse/porcelaine textur\xE9e blanche douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/WH fini textur\xE9 blanc apportant douceur et touche naturelle \xE0 votre salle \xE0 manger.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/WH \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u062A\u0645\u0646\u062D \u0644\u0645\u0633\u0629 \u0637\u0628\u064A\u0639\u064A\u0629 \u0648\u0623\u0646\u064A\u0642\u0629 \u0644\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645."
    },
    "image": "/assets/products/img_80.jpg",
    "galleryImages": [
      "/assets/products/img_80.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine / Gypse",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646 / \u062C\u0628\u0633"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0232/WH | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0623\u0628\u064A\u0636 0232/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0232/WH blanche textur\xE9e avec douille E27 pour cuisine et salon.",
      "ar": "\u062B\u0631\u064A\u0627 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/WH \u0628\u064A\u0636\u0627\u0621 \u0645\u0632\u062E\u0631\u0641\u0629 \u0628\u0645\u0642\u0628\u0633 E27 \u0644\u0644\u0645\u0637\u0628\u062E \u0648\u0627\u0644\u0635\u0627\u0644\u0648\u0646."
    }
  },
  {
    "id": "prod-mx-804-48w-bk",
    "slug": "suspension-led-anneau-rond-noir-48w-mx-804-48w-bk",
    "reference": "MX-804/48W-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Rond Noir 48W",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 48 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Lustre suspendu anneau rond LED noir puissance 48W.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 LED \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0642\u0648\u0629 48 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Suspension moderne circulaire en m\xE9tal noir mat avec diffuseur acrylique haute luminosit\xE9 LED 48W.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0639\u0644\u0649 \u0634\u0643\u0644 \u062D\u0644\u0642\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0648\u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629 \u0628\u0642\u0648\u0629 48 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_81.jpg",
    "galleryImages": [
      "/assets/products/img_81.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "48W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "48W",
          "ar": "48 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "5 pi\xE8ces",
          "ar": "5 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Anneau 48W Noir MX-804",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 48 \u0648\u0627\u0637 \u0623\u0633\u0648\u062F MX-804"
    },
    "seoDescription": {
      "fr": "Suspension LED circulaire MX-804/48W-BK noire au design minimaliste pour salon ou bureau.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 MX-804/48W-BK \u0633\u0648\u062F\u0627\u0621 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0628\u0633\u064A\u0637 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0623\u0648 \u0627\u0644\u0645\u0643\u062A\u0628."
    }
  },
  {
    "id": "prod-mx-5066-6000k-gy",
    "slug": "applique-murale-up-down-led-ip65-grise-6000k-mx-5066-6000k-gy",
    "reference": "MX-5066/6000K-GY",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Grise 6000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0631\u0645\u0627\u062F\u064A 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down grise lumi\xE8re froide 6000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0631\u0645\u0627\u062F\u064A \u0623\u0628\u064A\u0636 \u0628\u0627\u0631\u062F 6000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3\xD73W \xE9tanche IP65 finition gris anthracite diffusant une lumi\xE8re blanche 6000K haut et bas.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0642\u0648\u0629 3\xD73 \u0648\u0627\u0637 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621 6000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644."
    },
    "image": "/assets/products/img_82.jpg",
    "galleryImages": [
      "/assets/products/img_82.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "3\xD73W",
          "ar": "3\xD73 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K \u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Grise 6000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0631\u0645\u0627\u062F\u064A 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale Best Mark MX-5066 grise IP65 6000K pour fa\xE7ade mur et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0631\u0645\u0627\u062F\u064A IP65 6000K \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062C\u062F\u0631\u0627\u0646."
    }
  },
  {
    "id": "prod-ec-2",
    "slug": "suspension-cylindre-cristal-or-5-tailles-ec-2",
    "reference": "EC-2",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cylindre Cristal & Or (5 Tailles)",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A (5 \u0645\u0642\u0627\u0633\u0627\u062A)"
    },
    "shortDescription": {
      "fr": "Suspension cylindrique luxe en m\xE9tal dor\xE9 et cristaux taill\xE9s (D12 \xE0 D30cm).",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0641\u0627\u062E\u0631\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0648\u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 (\u0645\u0646 12 \u0625\u0644\u0649 30 \u0633\u0645)."
    },
    "detailedDescription": {
      "fr": "Suspension \xE9l\xE9gante en cristal scintillant avec armature dor\xE9e disponible en plusieurs diam\xE8tres 12cm 15cm 20cm 25cm et 30cm.",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0646\u064A\u0642\u0629 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0627\u0644\u0644\u0627\u0645\u0639 \u0645\u0639 \u0647\u064A\u0643\u0644 \u0630\u0647\u0628\u064A \u0645\u062A\u0648\u0641\u0631\u0629 \u0628\u0639\u062F\u0629 \u0645\u0642\u0627\u0633\u0627\u062A \u0645\u0646 12 \u0633\u0645 \u062D\u062A\u0649 30 \u0633\u0645 \u0644\u062A\u0646\u0627\u0633\u0628 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A."
    },
    "image": "/assets/products/img_83.jpg",
    "galleryImages": [
      "/assets/products/img_83.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "D12",
      "D15",
      "D20",
      "D25",
      "D30"
    ],
    "specs": [
      {
        "label": {
          "fr": "Diam\xE8tres",
          "ar": "\u0627\u0644\u0623\u0642\u0637\u0627\u0631"
        },
        "value": {
          "fr": "12 / 15 / 20 / 25 / 30 cm",
          "ar": "12 / 15 / 20 / 25 / 30 \u0633\u0645"
        }
      },
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Or & Cristal",
          "ar": "\u0630\u0647\u0628\u064A \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cristal & Or EC 2 | Multi-Dimensions",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A EC 2 | \u0639\u062F\u0629 \u0645\u0642\u0627\u0633\u0627\u062A"
    },
    "seoDescription": {
      "fr": "Suspension cylindrique en cristal et or EC 2 disponible en plusieurs diam\xE8tres pour salon et couloir.",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0630\u0647\u0628 EC 2 \u0628\u0639\u062F\u0629 \u0645\u0642\u0627\u0633\u0627\u062A \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u0627\u0644\u0645\u0645\u0631\u0627\u062A."
    }
  },
  {
    "id": "prod-dp-48v-6-25a-300w",
    "slug": "transformateur-led-slim-48v-6-25a-300w-dp-48v-6-25a-300w",
    "reference": "DP-48V-6.25A-300W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 48V 6.25A 300W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 48 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventil\xE9e 48V DC 6.25A 300W.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0645\u0647\u0648\u0649 48 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-300W-48V entr\xE9e 180-240V sortie 48V DC 6.25A puissance 300W pour rails et installations 48V.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-300W-48V \u062F\u062E\u0644 180-240 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 48 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631 \u0628\u0642\u0648\u0629 300 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_84.jpg",
    "galleryImages": [
      "/assets/products/img_84.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "300W 48V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "300W",
          "ar": "300 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "48V 6.25A",
          "ar": "48 \u0641\u0648\u0644\u062A 6.25 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "65 pi\xE8ces",
          "ar": "65 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 48V 300W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 48 \u0641\u0648\u0644\u062A 300 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 48V 6.25A 300W Best Mark robuste et ventil\xE9e pour \xE9clairage 48V.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 48 \u0641\u0648\u0644\u062A 300 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0645\u062A\u064A\u0646 \u0648\u0645\u0647\u0648\u0649."
    }
  },
  {
    "id": "prod-20121-2-0-45-bk",
    "slug": "borne-exterieure-jardin-cylindrique-0-45m-noire-20121-2-0-45-bk",
    "reference": "20121-2-0.45-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Cylindrique 0.45m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 0.45 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin hauteur 45 cm finition noire.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 45 \u0633\u0645 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 0.45m en m\xE9tal noir avec diffuseur blanc id\xE9al pour jardins all\xE9es et bordures.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 0.45 \u0645\u062A\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0631\u0623\u0633 \u0623\u0628\u064A\u0636 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0648\u0627\u0644\u0645\u0645\u0631\u0627\u062A."
    },
    "image": "/assets/products/img_85.jpg",
    "galleryImages": [
      "/assets/products/img_85.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 159,
    "discountPriceMad": 195,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Noire 20121-2(0,45)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 0.45\u0645 \u0623\u0633\u0648\u062F 20121-2(0,45)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20121-2(0,45)-BK hauteur 45 cm noire \xE0 159 DH.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20121-2(0,45)-BK \u0628\u0627\u0631\u062A\u0641\u0627\u0639 45 \u0633\u0645 \u0628\u0640 159 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-0232-gy",
    "slug": "suspension-porcelaine-texturee-grise-e27-0232-gy",
    "reference": "0232/GY",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Grise E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0631\u0645\u0627\u062F\u064A E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en porcelaine textur\xE9e grise douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/GY en porcelaine grise textur\xE9e finition min\xE9rale \xE9l\xE9gante compatible ampoule E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/GY \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0647\u0627\u062F\u0626."
    },
    "image": "/assets/products/img_86.jpg",
    "galleryImages": [
      "/assets/products/img_86.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 299,
    "discountPriceMad": 360,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Gris",
          "ar": "\u0631\u0645\u0627\u062F\u064A"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Grise 0232/GY | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0631\u0645\u0627\u062F\u064A 0232/GY | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0232/GY en porcelaine textur\xE9e grise \xE0 299 DH pour salon et cuisine.",
      "ar": "\u062B\u0631\u064A\u0627 Best Mark \u0645\u0648\u062F\u064A\u0644 0232/GY \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0640 299 \u062F\u0631\u0647\u0645."
    }
  },
  {
    "id": "prod-c12-bk-6000k",
    "slug": "suspension-led-ronde-noire-6000k-c12-bk-6000k",
    "reference": "C12-BK-6000K",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Ronde Noire 6000K",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 6000K"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire noire lumi\xE8re blanche 6000K.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621 6000K."
    },
    "detailedDescription": {
      "fr": "Plafonnier suspendu rond noir mat avec \xE9clairage LED int\xE9gr\xE9 6000K id\xE9al pour bureaux commerces et pi\xE8ces de vie.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629 6000K \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0645\u0643\u0627\u062A\u0628 \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A."
    },
    "image": "/assets/products/img_87.jpg",
    "galleryImages": [
      "/assets/products/img_87.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Forme",
          "ar": "\u0627\u0644\u0634\u0643\u0644"
        },
        "value": {
          "fr": "Ronde",
          "ar": "\u062F\u0627\u0626\u0631\u064A"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Temp\xE9rature",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "10 pi\xE8ces",
          "ar": "10 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Ronde Noire C12 6000K",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 C12 6000K"
    },
    "seoDescription": {
      "fr": "Suspension LED ronde C12 noire 6000K sobre et performante pour \xE9clairage moderne.",
      "ar": "\u062B\u0631\u064A\u0627 LED \u062F\u0627\u0626\u0631\u064A\u0629 C12 \u0633\u0648\u062F\u0627\u0621 6000K \u0628\u062A\u0635\u0645\u064A\u0645 \u0623\u0646\u064A\u0642 \u0648\u0625\u0636\u0627\u0621\u0629 \u0642\u0648\u064A\u0629."
    }
  },
  {
    "id": "prod-20341-sn",
    "slug": "applique-murale-exterieure-haute-inox-sn-20341-sn",
    "reference": "20341-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Haute Inox (SN)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0637\u0648\u064A\u0644 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure cylindrique longue en acier inoxydable.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0637\u0648\u064A\u0644 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644."
    },
    "detailedDescription": {
      "fr": "Applique ext\xE9rieure verticale en inox bross\xE9 (SN) avec long diffuseur opalin blanc id\xE9ale pour fa\xE7ades et piliers.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0639\u0645\u0648\u062F\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0623\u0628\u064A\u0636 \u0637\u0648\u064A\u0644 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0623\u0639\u0645\u062F\u0629 \u0648\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A."
    },
    "image": "/assets/products/img_88.jpg",
    "galleryImages": [
      "/assets/products/img_88.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "8 pi\xE8ces",
          "ar": "8 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Ext\xE9rieure Inox 20341-SN | Design Cylindrique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0633\u062A\u0627\u0646\u0644\u0633 20341-SN | \u062A\u0635\u0645\u064A\u0645 \u0623\u0633\u0637\u0648\u0627\u0646\u064A"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 20341-SN en acier inoxydable durable pour entr\xE9e et fa\xE7ade.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 20341-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u062A\u064A\u0646 \u0644\u0644\u0645\u062F\u0627\u062E\u0644 \u0648\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A."
    }
  },
  {
    "id": "prod-20128-0-45-ag-sv",
    "slug": "borne-exterieure-jardin-carree-gris-anthracite-0-45m-20128-0-45-ag-sv",
    "reference": "20128-0.45-AG-SV",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Carr\xE9e Gris Anthracite 0.45m",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0645\u0631\u0628\u0639 \u0631\u0645\u0627\u062F\u064A 0.45 \u0645\u062A\u0631"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure carr\xE9e moderne gris anthracite 45 cm.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0645\u0631\u0628\u0639 \u0639\u0635\u0631\u064A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u062F\u0627\u0643\u0646 45 \u0633\u0645."
    },
    "detailedDescription": {
      "fr": "Potelet de jardin carr\xE9 hauteur 0.45m finition gris anthracite avec diffuseur blanc carr\xE9 au design architectural.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0645\u0631\u0628\u0639 \u0639\u0635\u0631\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 0.45 \u0645\u062A\u0631 \u0648\u0644\u0648\u0646 \u0631\u0645\u0627\u062F\u064A \u062F\u0627\u0643\u0646 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0625\u0636\u0627\u0621\u0629 \u0623\u0628\u064A\u0636."
    },
    "image": "/assets/products/img_89.jpg",
    "galleryImages": [
      "/assets/products/img_89.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Forme",
          "ar": "\u0627\u0644\u0634\u0643\u0644"
        },
        "value": {
          "fr": "Carr\xE9e",
          "ar": "\u0645\u0631\u0628\u0639"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Gris Anthracite",
          "ar": "\u0631\u0645\u0627\u062F\u064A \u062F\u0627\u0643\u0646"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Carr\xE9e 0.45m 20128-(0,45)-AG-SV",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 \u0645\u0631\u0628\u0639 0.45\u0645 20128-(0,45)-AG-SV"
    },
    "seoDescription": {
      "fr": "Borne de jardin carr\xE9e 20128-(0,45)-AG-SV gris anthracite design moderne pour ext\xE9rieur.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062D\u062F\u0627\u0626\u0642 \u0645\u0631\u0628\u0639 20128-(0,45)-AG-SV \u0631\u0645\u0627\u062F\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A."
    }
  },
  {
    "id": "prod-susp-barre-anneaux-bk",
    "slug": "suspension-lineaire-led-noire-2-anneaux-3000k-susp-barre-anneaux-bk",
    "reference": "SUSP-BARRE-ANNEAUX-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Lin\xE9aire LED Noire & 2 Anneaux 3000K",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 LED \u0633\u0648\u062F\u0627\u0621 \u0645\u0639 \u062D\u0644\u0642\u062A\u064A\u0646 \u0625\u0636\u0627\u0621\u0629 3000K"
    },
    "shortDescription": {
      "fr": "Lustre lin\xE9aire minimaliste noir avec barre LED et 2 anneaux 3000K.",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 \u0639\u0635\u0631\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 \u0628\u0642\u0636\u064A\u0628 \u0625\u0636\u0627\u0621\u0629 LED \u0648\u062D\u0644\u0642\u062A\u064A\u0646 \u0645\u0636\u064A\u0626\u062A\u064A\u0646 3000K."
    },
    "detailedDescription": {
      "fr": "Suspension design contemporain noir mat combinant une barre lumineuse LED et 2 anneaux suspendus c\xE2bles ajustables lumi\xE8re chaude 3000K.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0641\u062E\u0645\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u062E\u0637 \u0625\u0636\u0627\u0621\u0629 LED \u0648\u062D\u0644\u0642\u062A\u064A\u0646 \u0628\u0623\u0633\u0644\u0627\u0643 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u0648\u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 3000K."
    },
    "image": "/assets/products/img_90.jpg",
    "galleryImages": [
      "/assets/products/img_90.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "\u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
        }
      },
      {
        "label": {
          "fr": "Temp\xE9rature",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K \u062F\u0627\u0641\u0626"
        }
      },
      {
        "label": {
          "fr": "C\xE2bles",
          "ar": "\u0627\u0644\u0623\u0633\u0644\u0627\u0643"
        },
        "value": {
          "fr": "Acier ajustables",
          "ar": "\u0641\u0648\u0644\u0627\u0630 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Lin\xE9aire LED & 2 Anneaux Noire 3000K",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 LED \u0648\u062D\u0644\u0642\u062A\u064A\u0646 \u0633\u0648\u062F\u0627\u0621 3000K"
    },
    "seoDescription": {
      "fr": "Suspension lin\xE9aire LED noire avec 2 anneaux lumineux 3000K id\xE9ale au-dessus d'une table \xE0 manger.",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 LED \u0633\u0648\u062F\u0627\u0621 \u0628\u062D\u0644\u0642\u062A\u064A\u0646 \u0645\u0636\u064A\u0626\u062A\u064A\u0646 3000K \u0645\u062B\u0627\u0644\u064A\u0629 \u0641\u0648\u0642 \u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645."
    }
  },
  {
    "id": "prod-dp-12v-25a-300w",
    "slug": "transformateur-led-slim-12v-25a-300w-dp-12v-25a-300w",
    "reference": "DP-12V-25A-300W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 25A 300W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED haute puissance 12V DC 25A 300W.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0639\u0627\u0644\u064A \u0627\u0644\u0642\u062F\u0631\u0629 12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-300W-12V entr\xE9e 100-240V sortie 12V 25A puissance 300W avec bo\xEEtier ventil\xE9 norme CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-300W-12V \u062F\u062E\u0644 100-240 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631 \u0628\u0642\u0648\u0629 300 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_91.jpg",
    "galleryImages": [
      "/assets/products/img_91.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "300W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "300W",
          "ar": "300 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "12V 25A",
          "ar": "12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 25A 300W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 25A 300W Best Mark puissante et fiable pour rubans LED.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 12 \u0641\u0648\u0644\u062A 25 \u0623\u0645\u0628\u064A\u0631 300 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0644\u0634\u0631\u0627\u0626\u0637 \u0627\u0644\u0644\u064A\u062F."
    }
  },
  {
    "id": "prod-ec-3",
    "slug": "suspension-cylindre-cristal-or-filigrane-5-tailles-ec-3",
    "reference": "EC-3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cylindre Cristal & Or Filigrane (5 Tailles)",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A \u0645\u0646\u0642\u0648\u0634 (5 \u0645\u0642\u0627\u0633\u0627\u062A)"
    },
    "shortDescription": {
      "fr": "Suspension cylindrique en m\xE9tal dor\xE9 ajour\xE9 et cristal (D12 \xE0 D30cm).",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0645\u0646\u0642\u0648\u0634 \u0648\u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 (\u0645\u0646 12 \u0625\u0644\u0649 30 \u0633\u0645)."
    },
    "detailedDescription": {
      "fr": "Suspension luxueuse EC 3 associant rang\xE9es de cristal taill\xE9 et bande centrale en m\xE9tal dor\xE9 ajour\xE9 disponible en 5 diam\xE8tres.",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u0627\u062E\u0631\u0629 EC 3 \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0635\u0641\u0648\u0641 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0627\u0644\u0644\u0627\u0645\u0639 \u0648\u0634\u0631\u064A\u0637 \u0648\u0633\u0637 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0645\u062A\u0648\u0641\u0631\u0629 \u0628\u0640 5 \u0645\u0642\u0627\u0633\u0627\u062A."
    },
    "image": "/assets/products/img_92.jpg",
    "galleryImages": [
      "/assets/products/img_92.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "D12",
      "D15",
      "D20",
      "D25",
      "D30"
    ],
    "specs": [
      {
        "label": {
          "fr": "Diam\xE8tres",
          "ar": "\u0627\u0644\u0623\u0642\u0637\u0627\u0631"
        },
        "value": {
          "fr": "12 / 15 / 20 / 25 / 30 cm",
          "ar": "12 / 15 / 20 / 25 / 30 \u0633\u0645"
        }
      },
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Or Ajour\xE9 & Cristal",
          "ar": "\u0630\u0647\u0628\u064A \u0645\u0646\u0642\u0648\u0634 \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cristal & Or EC 3 | Multi-Dimensions",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A EC 3 | \u0639\u062F\u0629 \u0645\u0642\u0627\u0633\u0627\u062A"
    },
    "seoDescription": {
      "fr": "Suspension cylindrique luxe EC 3 en cristal et m\xE9tal dor\xE9 ajour\xE9 pour salon et entr\xE9e.",
      "ar": "\u062B\u0631\u064A\u0627 \u0623\u0633\u0637\u0648\u0627\u0646\u064A\u0629 \u0641\u0627\u062E\u0631\u0629 EC 3 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0645\u0646\u0642\u0648\u0634 \u0644\u0644\u0635\u0627\u0644\u0648\u0646."
    }
  },
  {
    "id": "prod-xf101-60",
    "slug": "borne-exterieure-jardin-sanilum-e27-noir-gris-xf101-60",
    "reference": "XF101/60",
    "categoryId": "eclairage-led",
    "brandId": "brand-sanilum",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Sanilum E27 (Noir & Gris)",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0633\u0627\u0646\u064A\u0644\u0648\u0645 E27 (\u0623\u0633\u0648\u062F \u0648\u0631\u0645\u0627\u062F\u064A)"
    },
    "shortDescription": {
      "fr": "Poteau de jardin Sanilum XF101/60 douille E27 disponible en noir et gris.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0633\u0627\u0646\u064A\u0644\u0648\u0645 XF101/60 \u0628\u0645\u0642\u0628\u0633 E27 \u0645\u062A\u0648\u0641\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0631\u0645\u0627\u062F\u064A."
    },
    "detailedDescription": {
      "fr": "Borne ext\xE9rieure Sanilum hauteur 60 cm avec diffuseur \xE0 lamelles transparent douille E27 disponible en finition noir ou gris.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0645\u0646 Sanilum \u0628\u0627\u0631\u062A\u0641\u0627\u0639 60 \u0633\u0645 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0634\u0641\u0627\u0641 \u0630\u0648 \u062D\u0644\u0642\u0627\u062A \u0648\u0645\u0642\u0628\u0633 E27 \u0645\u062A\u0648\u0641\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0623\u0648 \u0627\u0644\u0631\u0645\u0627\u062F\u064A."
    },
    "image": "/assets/products/img_94.jpg",
    "galleryImages": [
      "/assets/products/img_94.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Noir",
      "Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "60 cm",
          "ar": "60 \u0633\u0645"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Sanilum",
          "ar": "Sanilum"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "10 pi\xE8ces",
          "ar": "10 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Sanilum XF101/60 E27 | Noir & Gris",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 \u0633\u0627\u0646\u064A\u0644\u0648\u0645 XF101/60 E27 | \u0623\u0633\u0648\u062F \u0648\u0631\u0645\u0627\u062F\u064A"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin Sanilum XF101/60 E27 \xE9l\xE9gante et robuste en noir ou gris.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 Sanilum XF101/60 \u0628\u0645\u0642\u0628\u0633 E27 \u0645\u062A\u0648\u0641\u0631 \u0628\u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0631\u0645\u0627\u062F\u064A."
    }
  },
  {
    "id": "prod-6881-2-bk",
    "slug": "suspension-double-lanterne-vintage-noir-mat-6881-2-bk",
    "reference": "6881-2/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Double Lanterne Vintage Noir Mat",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0632\u062F\u0648\u062C\u0629 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
    },
    "shortDescription": {
      "fr": "Lustre suspendu 2 lanternes vintage finition noir mat douilles E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u064A\u0646 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Suspension industrielle et vintage \xE0 2 lanternes en m\xE9tal noir mat et verre transparent avec cha\xEEnes solides 220-240V.",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0648\u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0634\u0641\u0627\u0641 \u0648\u0633\u0644\u0627\u0633\u0644 \u062A\u0639\u0644\u064A\u0642 \u0645\u062A\u064A\u0646\u0629 \u062A\u0639\u0645\u0644 \u0639\u0644\u0649 220-240 \u0641\u0648\u0644\u062A."
    },
    "image": "/assets/products/img_95.jpg",
    "galleryImages": [
      "/assets/products/img_95.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "2\xD7E27",
          "ar": "2\xD7E27"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Double Lanterne 6881-2/BK | Noir Mat",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u0627\u0646\u0648\u0633\u064A\u0646 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 6881-2/BK | \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
    },
    "seoDescription": {
      "fr": "Suspension 2 lanternes vintage 6881-2/BK en m\xE9tal noir mat id\xE9ale pour salon caf\xE9 et restaurant.",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0641\u0627\u0646\u0648\u0633\u064A\u0646 6881-2/BK \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A \u0648\u0627\u0644\u0645\u0637\u0627\u0639\u0645."
    }
  },
  {
    "id": "prod-dp-12v-8-3a-100w",
    "slug": "transformateur-led-slim-12v-8-3a-100w-dp-12v-8-3a-100w",
    "reference": "DP-12V-8.3A-100W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 8.3A 100W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631 100 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventil\xE9e 12V DC 8.3A 100W format slim.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0645\u0647\u0648\u0649 12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631 100 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-100W-12V entr\xE9e 100-240V sortie 12V 8.3A puissance 100W avec grille de ventilation norme CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-100W-12V \u062F\u062E\u0644 100-240 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631 \u0628\u0642\u0648\u0629 100 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_96.jpg",
    "galleryImages": [
      "/assets/products/img_96.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "100W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "100W",
          "ar": "100 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "12V 8.3A",
          "ar": "12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "150 pi\xE8ces",
          "ar": "150 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 8.3A 100W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631 100 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 8.3A 100W Best Mark fiable et ventil\xE9e pour rubans LED.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 12 \u0641\u0648\u0644\u062A 8.3 \u0623\u0645\u0628\u064A\u0631 100 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0644\u0634\u0631\u0627\u0626\u0637 \u0627\u0644\u0644\u064A\u062F."
    }
  },
  {
    "id": "prod-20353-1-00-bk",
    "slug": "borne-exterieure-jardin-lamelles-1-00m-noire-20353-1-00-bk",
    "reference": "20353-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Lamelles 1.00m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u062D\u0644\u0642\u0627\u062A 1.00 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin \xE0 lamelles hauteur 1 m\xE8tre finition noire.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u062D\u0644\u0642\u0627\u062A \u062D\u062C\u0628 \u0627\u0644\u062A\u0648\u0647\u062C 1 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Potelet d'\xE9clairage ext\xE9rieur hauteur 1.00m en m\xE9tal noir avec diffuseur \xE0 lamelles id\xE9al pour all\xE9es et jardins.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1.00 \u0645\u062A\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u0645\u0639\u062F\u0646\u064A\u0629 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_97.jpg",
    "galleryImages": [
      "/assets/products/img_97.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Noire 20353(1,00)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 1.00\u0645 \u0623\u0633\u0648\u062F 20353(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20353(1,00)-BK hauteur 1m noire robuste pour \xE9clairage ext\xE9rieur.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20353(1,00)-BK \u0628\u0627\u0631\u062A\u0641\u0627\u0639 \u0645\u062A\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F."
    }
  },
  {
    "id": "prod-20354-bk",
    "slug": "applique-murale-exterieure-boule-noire-20354-bk",
    "reference": "20354-BK",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Boule Noire",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0633\u0627\u0642 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure noire avec globe opalin blanc.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u0643\u0631\u0629 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Applique ext\xE9rieure en m\xE9tal noir mat surmont\xE9e d'une sph\xE8re blanche diffusante r\xE9sistante aux intemp\xE9ries.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u0648\u0632\u0639\u0629 \u0644\u0644\u0636\u0648\u0621 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062C\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_98.jpg",
    "galleryImages": [
      "/assets/products/img_98.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "\u0627\u0644\u063A\u0637\u0627\u0621"
        },
        "value": {
          "fr": "Globe blanc",
          "ar": "\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "4 pi\xE8ces",
          "ar": "4 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Boule Noire 20354-BK",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0631\u0629 \u0633\u0648\u062F\u0627\u0621 20354-BK"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 20354-BK noire avec globe blanc pour fa\xE7ade et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 20354-BK \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-b1-bk-wh",
    "slug": "lampe-de-table-sculpturale-platre-noire-blanche-b1-bk-wh",
    "reference": "B1-BK+WH",
    "categoryId": "lampes-bureau-table",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Sculpturale Pl\xE2tre Noire & Blanche",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0645\u0646 \u0627\u0644\u062C\u0628\u0633 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Lampe sculpturale artisanale en pl\xE2tre textur\xE9 noir et blanc globe G9.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0628\u0642\u0627\u0639\u062F\u0629 \u062C\u0628\u0633 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 \u0648\u0643\u0631\u0629 \u0632\u062C\u0627\u062C\u064A\u0629 G9."
    },
    "detailedDescription": {
      "fr": "Lampe d\xE9corative Best Mark B1-BK+WH fabriqu\xE9e en pl\xE2tre \xE0 texture artistique noir et blanc avec boule lumineuse G9.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062F\u064A\u0643\u0648\u0631 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 B1-BK+WH \u0645\u0635\u0646\u0648\u0639 \u0645\u0646 \u0627\u0644\u062C\u0628\u0633 \u0627\u0644\u0641\u0646\u064A \u0628\u0627\u0644\u0644\u0648\u0646\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636 \u0645\u0639 \u0643\u0631\u0629 \u0645\u0636\u064A\u0626\u0629 G9."
    },
    "image": "/assets/products/img_99.jpg",
    "galleryImages": [
      "/assets/products/img_99.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Pl\xE2tre (Bourdonel)",
          "ar": "\u062C\u0628\u0633 \u0641\u0646\u064A"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "G9",
          "ar": "G9"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "\u0627\u0644\u0623\u0628\u0639\u0627\u062F"
        },
        "value": {
          "fr": "18\xD712\xD716 cm",
          "ar": "18\xD712\xD716 \u0633\u0645"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Sculpturale Pl\xE2tre Noir & Blanc B1-BK+WH | Best Mark",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 B1-BK+WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Lampe sculpturale Best Mark B1-BK+WH en pl\xE2tre textur\xE9 noir et blanc pour d\xE9coration moderne.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0641\u0646\u064A B1-BK+WH \u0645\u0646 Best Mark \u0628\u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636 \u0644\u0644\u062F\u064A\u0643\u0648\u0631 \u0627\u0644\u0639\u0635\u0631\u064A."
    }
  },
  {
    "id": "prod-mx-5066-3000k-gy",
    "slug": "applique-murale-up-down-led-ip65-grise-3000k-mx-5066-3000k-gy",
    "reference": "MX-5066/3000K-GY",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Grise 3000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0631\u0645\u0627\u062F\u064A 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down grise lumi\xE8re chaude 3000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0631\u0645\u0627\u062F\u064A \u062F\u0627\u0641\u0626 3000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED \xE9tanche IP65 finition grise diffusant un faisceau lumineux chaud 3000K haut et bas AC 85-265V.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 3000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0648\u064A\u0639\u0645\u0644 \u0639\u0644\u0649 85-265 \u0641\u0648\u0644\u062A."
    },
    "image": "/assets/products/img_100.jpg",
    "galleryImages": [
      "/assets/products/img_100.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Tension",
          "ar": "\u0627\u0644\u062C\u0647\u062F"
        },
        "value": {
          "fr": "85-265V",
          "ar": "85-265 \u0641\u0648\u0644\u062A"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K \u062F\u0627\u0641\u0626"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Grise 3000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0631\u0645\u0627\u062F\u064A 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale Best Mark MX-5066 grise IP65 3000K pour fa\xE7ade mur et terrasse.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0631\u0645\u0627\u062F\u064A IP65 3000K \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0641\u0627\u062A."
    }
  },
  {
    "id": "prod-dp-12v-33-3a-400w",
    "slug": "transformateur-led-slim-12v-33-3a-400w-dp-12v-33-3a-400w",
    "reference": "DP-12V-33.3A-400W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 33.3A 400W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631 400 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED tr\xE8s haute puissance 12V DC 33.3A 400W.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0639\u0627\u0644\u064A \u0627\u0644\u0642\u062F\u0631\u0629 12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631 400 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-400W-12V entr\xE9e 175-265V sortie 12V 33.3A puissance 400W avec ch\xE2ssis aluminium ventil\xE9.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-400W-12V \u062F\u062E\u0644 175-265 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631 \u0628\u0642\u0648\u0629 400 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_101.jpg",
    "galleryImages": [
      "/assets/products/img_101.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "400W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "400W",
          "ar": "400 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "12V 33.3A",
          "ar": "12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "80 pi\xE8ces",
          "ar": "80 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 33.3A 400W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631 400 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 33.3A 400W Best Mark haute puissance pour installations professionnelles.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 12 \u0641\u0648\u0644\u062A 33.3 \u0623\u0645\u0628\u064A\u0631 400 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0643\u0628\u064A\u0631\u0629."
    }
  },
  {
    "id": "prod-20353-1-00-sn",
    "slug": "borne-exterieure-jardin-lamelles-1-00m-inox-sn-20353-1-00-sn",
    "reference": "20353-1.00-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Lamelles 1.00m Inox (SN)",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u062D\u0644\u0642\u0627\u062A 1.00 \u0645\u062A\u0631 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
    },
    "shortDescription": {
      "fr": "Borne ext\xE9rieure de jardin \xE0 lamelles 1 m\xE8tre en acier inoxydable.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u062D\u0644\u0642\u0627\u062A \u062D\u062C\u0628 \u0627\u0644\u062A\u0648\u0647\u062C 1 \u0645\u062A\u0631 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644."
    },
    "detailedDescription": {
      "fr": "Potelet d'\xE9clairage ext\xE9rieur hauteur 1.00m en inox bross\xE9 (SN) avec diffuseur \xE0 lamelles anti-\xE9blouissement.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1.00 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u0645\u0639\u062F\u0646\u064A\u0629 \u0645\u0627\u0646\u0639\u0629 \u0644\u0644\u062A\u0648\u0647\u062C."
    },
    "image": "/assets/products/img_102.jpg",
    "galleryImages": [
      "/assets/products/img_102.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Inox 20353(1,00)-SN",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 1.00\u0645 \u0633\u062A\u0627\u0646\u0644\u0633 20353(1,00)-SN"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20353(1,00)-SN en inox hauteur 1m pour all\xE9es et jardins.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20353(1,00)-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 \u0645\u062A\u0631 \u0648\u0627\u062D\u062F."
    }
  },
  {
    "id": "prod-qd-6-wh-pvc",
    "slug": "support-spot-encastrable-carre-pvc-blanc-qd-6-wh-pvc",
    "reference": "QD-6-WH-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carr\xE9 PVC Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 PVC \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot carr\xE9 orientable en PVC blanc mat.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0637\u0641\u064A."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-6 en PVC blanc mat l\xE9ger et durable avec anneau orientable.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-6 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0637\u0641\u064A \u062E\u0641\u064A\u0641 \u0648\u0645\u062A\u064A\u0646 \u0645\u0639 \u062D\u0644\u0642\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647."
    },
    "image": "/assets/products/img_103.jpg",
    "galleryImages": [
      "/assets/products/img_103.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carr\xE9 PVC Blanc QD-6",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 PVC \u0623\u0628\u064A\u0636 QD-6"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-6 en PVC blanc pratique et \xE9conomique pour faux plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-6 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0639\u0645\u0644\u064A \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    }
  },
  {
    "id": "prod-9838-1-bk",
    "slug": "suspension-cage-metallique-noire-cone-blanc-9838-1-bk",
    "reference": "9838/1-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cage M\xE9tallique Noire C\xF4ne Blanc",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0642\u0641\u0635 \u0645\u0639\u062F\u0646\u064A \u0623\u0633\u0648\u062F \u0648\u0645\u062E\u0631\u0648\u0637 \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Suspension cage filaire noire avec abat-jour conique int\xE9rieur blanc.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0642\u0641\u0635 \u0645\u0639\u062F\u0646\u064A \u0623\u0633\u0648\u062F \u0648\u063A\u0637\u0627\u0621 \u0645\u062E\u0631\u0648\u0637\u064A \u0623\u0628\u064A\u0636 \u062F\u0627\u062E\u0644\u064A."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu design industriel chic en fil d'acier noir formant une cage g\xE9om\xE9trique autour d'un c\xF4ne blanc.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0623\u0646\u064A\u0642 \u0645\u0646 \u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u0627\u0644\u0645\u0639\u062F\u0646\u064A\u0629 \u0627\u0644\u0633\u0648\u062F\u0627\u0621 \u062A\u062D\u064A\u0637 \u0628\u0645\u062E\u0631\u0648\u0637 \u0623\u0628\u064A\u0636 \u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u0631\u064A\u062D\u0629."
    },
    "image": "/assets/products/img_104.jpg",
    "galleryImages": [
      "/assets/products/img_104.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal",
          "ar": "\u0645\u0639\u062F\u0646"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "1 pi\xE8ce",
          "ar": "1 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cage M\xE9tallique Noire 9838/1-BK",
      "ar": "\u062B\u0631\u064A\u0627 \u0642\u0641\u0635 \u0645\u0639\u062F\u0646\u064A \u0623\u0633\u0648\u062F 9838/1-BK"
    },
    "seoDescription": {
      "fr": "Suspension cage filaire noire 9838/1-BK au style moderne pour cuisine salle \xE0 manger et caf\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 \u0642\u0641\u0635 \u0645\u0639\u062F\u0646\u064A \u0623\u0633\u0648\u062F 9838/1-BK \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0644\u0644\u0645\u0637\u0628\u062E \u0648\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A."
    }
  },
  {
    "id": "prod-0145-wh",
    "slug": "suspension-porcelaine-texturee-blanche-organique-e27-0145-wh",
    "reference": "0145/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Textur\xE9e Blanche Organique E27",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0645\u0632\u062E\u0631\u0641 \u0623\u0628\u064A\u0636 \u062A\u0635\u0645\u064A\u0645 \u0645\u0645\u0648\u062C E27"
    },
    "shortDescription": {
      "fr": "Suspension sculpturale en porcelaine textur\xE9e blanche forme ondul\xE9e E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u062A\u0635\u0645\u064A\u0645 \u0645\u0645\u0648\u062C \u0645\u0642\u0628\u0633 E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0145/WH en porcelaine blanche \xE0 texture organique et silhouette naturelle \xE9vas\xE9e.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0145/WH \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0634\u0643\u0644 \u0627\u0646\u0633\u064A\u0627\u0628\u064A \u0645\u0633\u062A\u0648\u062D\u0649 \u0645\u0646 \u0627\u0644\u0637\u0628\u064A\u0639\u0629."
    },
    "image": "/assets/products/img_105.jpg",
    "galleryImages": [
      "/assets/products/img_105.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "\u0628\u0648\u0631\u0633\u0644\u064A\u0646"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0145/WH | Best Mark",
      "ar": "\u062B\u0631\u064A\u0627 \u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0623\u0628\u064A\u0636 0145/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension design Best Mark 0145/WH en porcelaine blanche textur\xE9e avec douille E27.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 0145/WH \u0645\u0646 \u0627\u0644\u0628\u0648\u0631\u0633\u0644\u064A\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u0632\u062E\u0631\u0641 \u0628\u0645\u0642\u0628\u0633 E27."
    }
  },
  {
    "id": "prod-20355-1-00-bk",
    "slug": "borne-exterieure-jardin-boule-1-00m-noire-20355-1-00-bk",
    "reference": "20355-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Boule 1.00m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 1.00 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne de jardin hauteur 1 m\xE8tre m\xE2t noir et globe opalin blanc.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u0644\u0644\u062D\u062F\u064A\u0642\u0629 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1 \u0645\u062A\u0631 \u0628\u0633\u0627\u0642 \u0623\u0633\u0648\u062F \u0648\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Potelet d'\xE9clairage ext\xE9rieur hauteur 1.00m en m\xE9tal noir avec grand globe blanc opalin id\xE9al pour all\xE9es et jardins.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1.00 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_106.jpg",
    "galleryImages": [
      "/assets/products/img_106.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "4 pi\xE8ces",
          "ar": "4 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Boule 1.00m 20355-(1,00)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u062D\u062F\u064A\u0642\u0629 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 1.00\u0645 20355-(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20355-(1,00)-BK hauteur 1m noire avec globe blanc.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20355-(1,00)-BK \u0628\u0627\u0631\u062A\u0641\u0627\u0639 1 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F \u0628\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621."
    }
  },
  {
    "id": "prod-qd-5-bk-gold",
    "slug": "support-spot-encastrable-carre-pvc-noir-or-uv-qd-5-bk-gold",
    "reference": "QD-5-BK-GOLD",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carr\xE9 PVC Noir & Or UV",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 PVC \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A \u0644\u0627\u0645\u0639"
    },
    "shortDescription": {
      "fr": "Support spot carr\xE9 PVC noir avec r\xE9flecteur int\xE9rieur dor\xE9 UV.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 PVC \u0623\u0633\u0648\u062F \u0645\u0639 \u0639\u0627\u0643\u0633 \u062F\u0627\u062E\u0644\u064A \u0630\u0647\u0628\u064A \u0644\u0627\u0645\u0639."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-5 en PVC noir mat dot\xE9 d'un r\xE9flecteur dor\xE9 UV brillant pour un \xE9clairage \xE9l\xE9gant.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-5 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u0639\u0627\u0643\u0633 \u062F\u0627\u062E\u0644\u064A \u0630\u0647\u0628\u064A \u0644\u0627\u0645\u0639 \u0644\u0625\u0636\u0627\u0621\u0629 \u0631\u0627\u0642\u064A\u0629."
    },
    "image": "/assets/products/img_107.jpg",
    "galleryImages": [
      "/assets/products/img_107.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Or UV",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carr\xE9 Noir & Or UV QD-5",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A QD-5"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carr\xE9 QD-5 noir et or UV en PVC design moderne et \xE9conomique.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 QD-5 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A."
    }
  },
  {
    "id": "prod-qd-2-bk-pvc",
    "slug": "support-spot-encastrable-rond-double-anneau-pvc-noir-qd-2-bk-pvc",
    "reference": "QD-2-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Double Anneau PVC Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0628\u062D\u0644\u0642\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 PVC \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir double anneau orientable.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0628\u062D\u0644\u0642\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-2 en PVC noir mat avec double bague int\xE9rieure orientable et clips orange robustes.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-2 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0628\u062D\u0644\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0648\u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_108.jpg",
    "galleryImages": [
      "/assets/products/img_108.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir QD-2",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F QD-2"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-2 en PVC noir orientable pratique et \xE9conomique.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-2 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A."
    }
  },
  {
    "id": "prod-lustre-cristal-01",
    "slug": "lustre-cascade-cristal-led-blanc-emeraude-lustre-cristal-01",
    "reference": "LUSTRE-CRISTAL-01",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Cascade Cristal LED Blanc & \xC9meraude",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0634\u0644\u0627\u0644 LED \u0623\u0628\u064A\u0636 \u0648\u0623\u062E\u0636\u0631 \u0632\u0645\u0631\u062F\u064A"
    },
    "shortDescription": {
      "fr": "Lustre cascade design avec cristaux transparents et vert \xE9meraude.",
      "ar": "\u062B\u0631\u064A\u0627 \u0634\u0644\u0627\u0644 \u0641\u0627\u062E\u0631\u0629 \u0628\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0634\u0641\u0627\u0641 \u0648\u0623\u062E\u0636\u0631 \u0632\u0645\u0631\u062F\u064A."
    },
    "detailedDescription": {
      "fr": "Suspension moderne en cascade avec base chrom\xE9e LED int\xE9gr\xE9e et pampilles en cristal taill\xE9 blanc et \xE9meraude id\xE9ale pour salons et escaliers.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0634\u0644\u0627\u0644 \u0648\u0642\u0627\u0639\u062F\u0629 \u0643\u0631\u0648\u0645 \u0628\u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629 \u0645\u0639 \u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0628\u064A\u0636\u0627\u0621 \u0648\u062E\u0636\u0631\u0627\u0621 \u0632\u0645\u0631\u062F\u064A\u0629 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u0633\u0644\u0627\u0644\u0645."
    },
    "image": "/assets/products/img_01.jpg",
    "galleryImages": [
      "/assets/products/img_01.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "\xC9clairage",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "LED int\xE9gr\xE9",
          "ar": "LED \u0645\u062F\u0645\u062C"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Chrome, Cristal Blanc & Vert",
          "ar": "\u0643\u0631\u0648\u0645\u060C \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0623\u0628\u064A\u0636 \u0648\u0623\u062E\u0636\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Cascade Cristal LED Moderne | \xC9clairage Salon",
      "ar": "\u062B\u0631\u064A\u0627 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0634\u0644\u0627\u0644 LED \u0639\u0635\u0631\u064A\u0629 | \u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0635\u0627\u0644\u0648\u0646"
    },
    "seoDescription": {
      "fr": "D\xE9couvrez ce lustre cascade en cristal blanc et \xE9meraude avec \xE9clairage LED int\xE9gr\xE9 pour un salon \xE9l\xE9gant.",
      "ar": "\u0627\u0643\u062A\u0634\u0641 \u062B\u0631\u064A\u0627 \u0627\u0644\u0634\u0644\u0627\u0644 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u0648\u0627\u0644\u0623\u062E\u0636\u0631 \u0627\u0644\u0632\u0645\u0631\u062F\u064A \u0645\u0639 \u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629 \u0644\u0623\u0646\u0627\u0642\u0629 \u0635\u0627\u0644\u0648\u0646\u0643."
    }
  },
  {
    "id": "prod-6202-w-bg",
    "slug": "applique-murale-exterieure-vintage-dore-antique-6202-w-bg",
    "reference": "6202/W-BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Vintage Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "shortDescription": {
      "fr": "Applique murale style lanterne vintage finition or antique.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0628\u0644\u0648\u0646 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642."
    },
    "detailedDescription": {
      "fr": "Applique murale ext\xE9rieure robuste au design lanterne feuille et cage m\xE9tallique id\xE9ale pour fa\xE7ades jardins et terrasses.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0645\u062A\u064A\u0646 \u0628\u062A\u0635\u0645\u064A\u0645 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0648\u0642\u0641\u0635 \u0645\u0639\u062F\u0646\u064A \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642 \u0648\u0627\u0644\u0634\u0631\u0641\u0627\u062A."
    },
    "image": "/assets/products/img_02.jpg",
    "galleryImages": [
      "/assets/products/img_02.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Dor\xE9 Antique",
          "ar": "\u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Vintage 6202/W-BG | \xC9clairage Ext\xE9rieur",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0644\u0627\u0633\u064A\u0643\u064A 6202/W-BG | \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure vintage 6202/W-BG en dor\xE9 antique robuste et \xE9l\xE9gante pour fa\xE7ade et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0643\u0644\u0627\u0633\u064A\u0643\u064A 6202/W-BG \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642 \u0645\u062A\u064A\u0646 \u0648\u0623\u0646\u064A\u0642 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-20bg-1-200w",
    "slug": "alimentation-rail-magnetique-200w-lux-20bg-1-200w",
    "reference": "20BG-1-200W",
    "categoryId": "materiel-electrique",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Alimentation Rail Magn\xE9tique 200W LUX",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 200 \u0648\u0627\u0637 LUX"
    },
    "shortDescription": {
      "fr": "Power supply 200W pour syst\xE8me de rail magn\xE9tique LED.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0628\u0642\u0648\u0629 200 \u0648\u0627\u0637 \u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 LED."
    },
    "detailedDescription": {
      "fr": "Alimentation encastrable pour rail magn\xE9tique 220-240V puissance max 200W avec protection int\xE9gr\xE9e norme CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u062F\u0645\u062C \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u064A\u0639\u0645\u0644 \u0639\u0644\u0649 220-240 \u0641\u0648\u0644\u062A \u0628\u0642\u0648\u0629 \u0642\u0635\u0648\u0649 200 \u0648\u0627\u0637 \u0648\u0645\u0639\u064A\u0627\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 CE."
    },
    "image": "/assets/products/img_03.jpg",
    "galleryImages": [
      "/assets/products/img_03.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "200W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "200W",
          "ar": "200 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "\u0627\u0644\u062C\u0647\u062F"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 \u0641\u0648\u0644\u062A"
        }
      },
      {
        "label": {
          "fr": "Indice",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP20",
          "ar": "IP20"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Alimentation Rail Magn\xE9tique 200W 20BG-1 | LUX",
      "ar": "\u0645\u062D\u0648\u0644 \u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 200 \u0648\u0627\u0637 20BG-1 | LUX"
    },
    "seoDescription": {
      "fr": "Achetez votre alimentation 200W 20BG-1 pour rail magn\xE9tique LED haute performance au meilleur prix.",
      "ar": "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0645\u062D\u0648\u0644 \u0627\u0644\u0637\u0627\u0642\u0629 200 \u0648\u0627\u0637 20BG-1 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0628\u0623\u0639\u0644\u0649 \u062C\u0648\u062F\u0629 \u0648\u0623\u0641\u0636\u0644 \u062B\u0645\u0646."
    }
  },
  {
    "id": "prod-sbt-101-wh",
    "slug": "support-spot-encastrable-carre-aluminium-blanc-sbt-101-wh",
    "reference": "SBT-101-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carr\xE9 Aluminium Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot carr\xE9 orientable en aluminium blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support de spot encastrable 1 t\xEAte en aluminium blanc durable et r\xE9sistant avec ressorts de fixation.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0628\u0641\u062A\u062D\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0635\u0646\u0648\u0639 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0627\u0644\u0645\u062A\u064A\u0646 \u0645\u0639 \u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_04.jpg",
    "galleryImages": [
      "/assets/products/img_04.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 55,
    "discountPriceMad": 70,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carr\xE9 Aluminium Blanc SBT 101",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636 SBT 101"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carr\xE9 en aluminium blanc SBT 101 orientable et robuste pour faux plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 SBT 101 \u0639\u0645\u0644\u064A \u0648\u0645\u062A\u064A\u0646 \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    }
  },
  {
    "id": "prod-bm-app-chg-g",
    "slug": "applique-murale-moderne-led-chargeur-sans-fil-usb-spot-gauche-bm-app-chg-g",
    "reference": "BM-APP-CHG-G",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Moderne LED Chargeur Sans Fil & USB (Spot Gauche)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A LED \u0645\u0639 \u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648USB (\u0633\u0628\u0648\u062A \u064A\u0633\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Applique murale noir mat avec chargeur sans fil port USB et spot orientable.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A \u0645\u0639 \u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0648\u0633\u0628\u0648\u062A \u0645\u0648\u062C\u0647."
    },
    "detailedDescription": {
      "fr": "Applique murale multifonction de chevet noir mat \xE9quip\xE9e d'un chargeur induction sans fil port USB commandes tactiles et spot LED orientable \xE0 gauche.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0632\u0648\u062F \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0648\u0623\u0632\u0631\u0627\u0631 \u062A\u062D\u0643\u0645 \u0648\u0633\u0628\u0648\u062A LED \u0645\u0648\u062C\u0647 \u0639\u0644\u0649 \u0627\u0644\u064A\u0633\u0627\u0631."
    },
    "image": "/assets/products/img_05.jpg",
    "galleryImages": [
      "/assets/products/img_05.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 380,
    "discountPriceMad": 450,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Spot Gauche"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "\u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "\u0627\u0644\u062C\u0647\u062F"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 \u0641\u0648\u0644\u062A"
        }
      },
      {
        "label": {
          "fr": "Options",
          "ar": "\u0627\u0644\u0645\u0632\u0627\u064A\u0627"
        },
        "value": {
          "fr": "Chargeur sans fil, USB, Tactile",
          "ar": "\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A\u060C USB\u060C \u062A\u062D\u0643\u0645 \u0644\u0645\u0633\u064A"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale LED Chargeur Sans Fil & USB | Best Mark",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648USB | Best Mark"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark avec chargeur sans fil port USB et spot LED id\xE9ale pour chambre et h\xF4tel.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0645\u062B\u0627\u0644\u064A \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645 \u0648\u0627\u0644\u0641\u0646\u0627\u062F\u0642."
    }
  },
  {
    "id": "prod-833-2",
    "slug": "suspension-moderne-doree-2-boules-verre-opalin-833-2",
    "reference": "833/2",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dor\xE9e 2 Boules Verre Opalin",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0643\u0631\u062A\u064A\u0646 \u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Suspension \xE9l\xE9gante finition dor\xE9e avec 2 globes en verre blanc.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0623\u0646\u064A\u0642\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0639 \u0643\u0631\u062A\u064A\u0646 \u0632\u062C\u0627\u062C\u064A\u062A\u064A\u0646."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu design minimaliste en m\xE9tal dor\xE9 bross\xE9 et deux diffuseurs sph\xE9riques en verre opalin offrant une lumi\xE8re douce.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0628\u0633\u064A\u0637 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0648\u0643\u0631\u062A\u064A\u0646 \u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0645\u062B\u0644\u062C \u0644\u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0648\u0645\u0631\u064A\u062D\u0629."
    },
    "image": "/assets/products/img_06.jpg",
    "galleryImages": [
      "/assets/products/img_06.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "\u0627\u0644\u063A\u0637\u0627\u0621"
        },
        "value": {
          "fr": "Verre opalin",
          "ar": "\u0632\u062C\u0627\u062C \u0645\u062B\u0644\u062C"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D"
        },
        "value": {
          "fr": "2",
          "ar": "2"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dor\xE9e 2 Boules Verre 833/2 | Luminaire Moderne",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 \u0643\u0631\u062A\u064A\u0646 \u0632\u062C\u0627\u062C 833/2 | \u0625\u0636\u0627\u0621\u0629 \u0639\u0635\u0631\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Apportez une touche raffin\xE9e \xE0 votre chambre ou salon avec cette suspension dor\xE9e \xE0 2 boules en verre.",
      "ar": "\u0623\u0636\u0641 \u0644\u0645\u0633\u0629 \u0631\u0627\u0642\u064A\u0629 \u0644\u063A\u0631\u0641\u062A\u0643 \u0645\u0639 \u0647\u0630\u0647 \u0627\u0644\u062B\u0631\u064A\u0627 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 \u0627\u0644\u0639\u0635\u0631\u064A\u0629 \u0630\u0627\u062A \u0627\u0644\u0643\u0631\u062A\u064A\u0646 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u062A\u064A\u0646."
    }
  },
  {
    "id": "prod-a01-bk",
    "slug": "support-spot-encastrable-rond-aluminium-noir-a01-bk",
    "reference": "A01-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot rond en aluminium finition noir et chrome.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0643\u0631\u0648\u0645."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond \xE9l\xE9gant A01 finition noire avec anneau int\xE9rieur chrom\xE9 et clips de fixation solides.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u063A\u0627\u0637\u0633 A01 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u062D\u0644\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0643\u0631\u0648\u0645 \u0648\u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_07.jpg",
    "galleryImages": [
      "/assets/products/img_07.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir / Chrome",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0643\u0631\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Encastrable Rond Noir A01 | Aluminium",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0623\u0633\u0648\u062F A01 | \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond A01 en aluminium noir r\xE9sistant et design moderne pour plafonds.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u063A\u0627\u0637\u0633 A01 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0645\u062A\u064A\u0646 \u0644\u0644\u0623\u0633\u0642\u0641."
    }
  },
  {
    "id": "prod-857-3",
    "slug": "suspension-moderne-doree-3-boules-verre-opalin-857-3",
    "reference": "857/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dor\xE9e 3 Boules Verre Opalin",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629"
    },
    "shortDescription": {
      "fr": "Suspension dor\xE9e design contemporain \xE0 3 globes en verre opalin.",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u06483 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Lustre suspendu dor\xE9 \xE0 3 sph\xE8res en verre d\xE9poli offrant un \xE9clairage chaleureux parfait pour chambre ou salon.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0645\u062B\u0644\u062C \u062A\u0645\u0646\u062D \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645 \u0648\u0627\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A."
    },
    "image": "/assets/products/img_08.jpg",
    "galleryImages": [
      "/assets/products/img_08.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 350,
    "discountPriceMad": 420,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dor\xE9e 3 Boules Verre 857/3 | \xC9clairage Design",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C 857/3 | \u0625\u0646\u0627\u0631\u0629 \u0639\u0635\u0631\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Suspension moderne 857/3 finition dor\xE9e avec 3 globes en verre pour une d\xE9coration int\xE9rieure \xE9l\xE9gante.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 857/3 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0639 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0644\u062F\u064A\u0643\u0648\u0631 \u062F\u0627\u062E\u0644\u064A \u0623\u0646\u064A\u0642."
    }
  },
  {
    "id": "prod-mg-48v-200w",
    "slug": "transformateur-led-driver-48v-200w-rail-magnetique-mg-48v-200w",
    "reference": "MG-48V/200W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Driver 48V 200W Rail Magn\xE9tique",
      "ar": "\u0645\u062D\u0648\u0644 LED \u062F\u0631\u0627\u064A\u0641\u0631 48 \u0641\u0648\u0644\u062A 200 \u0648\u0627\u0637 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629"
    },
    "shortDescription": {
      "fr": "Driver LED 48V DC 200W 4A pour syst\xE8me rail magn\xE9tique.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 48 \u0641\u0648\u0644\u062A 200 \u0648\u0627\u0637 4 \u0623\u0645\u0628\u064A\u0631 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629."
    },
    "detailedDescription": {
      "fr": "Alimentation Best Mark mod\xE8le 48V 200W con\xE7ue pour rails magn\xE9tiques entr\xE9e 185-265V sortie 48V DC 4A.",
      "ar": "\u0645\u062D\u0648\u0644 LED \u0645\u0646 Best Mark \u0628\u0642\u062F\u0631\u0629 200 \u0648\u0627\u0637 \u0648\u062C\u0647\u062F 48 \u0641\u0648\u0644\u062A \u0645\u0635\u0645\u0645 \u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629."
    },
    "image": "/assets/products/img_09.jpg",
    "galleryImages": [
      "/assets/products/img_09.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 180,
    "discountPriceMad": 220,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "48V 200W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "200W",
          "ar": "200 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "48V DC 4A",
          "ar": "48 \u0641\u0648\u0644\u062A 4 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Entr\xE9e",
          "ar": "\u0627\u0644\u062F\u062E\u0644"
        },
        "value": {
          "fr": "185-265V",
          "ar": "185-265 \u0641\u0648\u0644\u062A"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "LED Driver 48V 200W MG-48V/200W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED \u062F\u0631\u0627\u064A\u0641\u0631 48 \u0641\u0648\u0644\u062A 200 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "LED Driver 48V 200W haute fiabilit\xE9 pour rail magn\xE9tique Best Mark disponible au Maroc.",
      "ar": "\u0645\u062D\u0648\u0644 LED \u062F\u0631\u0627\u064A\u0641\u0631 48 \u0641\u0648\u0644\u062A 200 \u0648\u0627\u0637 \u0639\u0627\u0644\u064A \u0627\u0644\u0643\u0641\u0627\u0621\u0629 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0645\u062A\u0648\u0641\u0631 \u0627\u0644\u0622\u0646."
    }
  },
  {
    "id": "prod-811c",
    "slug": "lampe-de-bureau-articulee-e27-4-couleurs-811c",
    "reference": "811C",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Bureau Articul\xE9e E27 (4 Couleurs)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0645\u0641\u0635\u0644\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 E27 (4 \u0623\u0644\u0648\u0627\u0646)"
    },
    "shortDescription": {
      "fr": "Lampe de bureau \xE0 bras articul\xE9 r\xE9glable douille E27 base stable.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0628\u0630\u0631\u0627\u0639 \u0645\u0641\u0635\u0644\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u0648\u0642\u0627\u0639\u062F\u0629 \u062B\u0627\u0628\u062A\u0629."
    },
    "detailedDescription": {
      "fr": "Lampe de table pratique avec bras articul\xE9 orientable base stable interrupteur sur c\xE2ble et douille standard E27 disponible en 4 couleurs.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0648\u0637\u0627\u0648\u0644\u0629 \u0639\u0645\u0644\u064A \u0628\u0630\u0631\u0627\u0639 \u0645\u062A\u062D\u0631\u0643 \u0648\u0642\u0627\u0639\u062F\u0629 \u062B\u0627\u0628\u062A\u0629 \u0645\u0639 \u0645\u0641\u062A\u0627\u062D \u062A\u0634\u063A\u064A\u0644 \u0639\u0644\u0649 \u0627\u0644\u0633\u0644\u0643 \u0648\u0645\u0642\u0628\u0633 E27 \u0645\u062A\u0648\u0641\u0631 \u0628\u0640 4 \u0623\u0644\u0648\u0627\u0646."
    },
    "image": "/assets/products/img_10.jpg",
    "galleryImages": [
      "/assets/products/img_10.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 180,
    "discountPriceMad": 220,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Blanc",
      "Noir",
      "Rose",
      "Rouge"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "\u0627\u0644\u0645\u0642\u0628\u0633"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Bras",
          "ar": "\u0627\u0644\u0630\u0631\u0627\u0639"
        },
        "value": {
          "fr": "Articul\xE9 r\xE9glable",
          "ar": "\u0645\u0641\u0635\u0644\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe de Bureau Articul\xE9e E27 811C | 4 Couleurs",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0645\u0641\u0635\u0644\u064A E27 \u0645\u0648\u062F\u064A\u0644 811C | 4 \u0623\u0644\u0648\u0627\u0646"
    },
    "seoDescription": {
      "fr": "Lampe de bureau articul\xE9e 811C avec douille E27 et base stable id\xE9ale pour \xE9tude et travail.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0645\u0643\u062A\u0628 \u0645\u0641\u0635\u0644\u064A 811C \u0639\u0645\u0644\u064A \u0628\u0642\u0627\u0639\u062F\u0629 \u062B\u0627\u0628\u062A\u0629 \u0648\u0645\u0642\u0628\u0633 E27 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0627\u0644\u0639\u0645\u0644."
    }
  },
  {
    "id": "prod-a01-wh",
    "slug": "support-spot-encastrable-rond-aluminium-chrome-blanc-a01-wh",
    "reference": "A01-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Chrome/Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0643\u0631\u0648\u0645 \u0648\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot rond en aluminium finition argent et chrome.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u0644\u0648\u0646 \u0641\u0636\u064A \u0648\u0643\u0631\u0648\u0645."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond A01 finition argent\xE9e chrom\xE9e avec ressorts de fixation robustes.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u063A\u0627\u0637\u0633 A01 \u0628\u062A\u0634\u0637\u064A\u0628 \u0641\u0636\u064A \u0648\u0643\u0631\u0648\u0645 \u0644\u0627\u0645\u0639 \u0645\u0639 \u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_11.jpg",
    "galleryImages": [
      "/assets/products/img_11.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Argent / Chrome",
          "ar": "\u0641\u0636\u064A \u0648\u0643\u0631\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Encastrable Rond A01-WH | Aluminium",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A A01-WH | \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond A01-WH en aluminium finition chrome brillant pour plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u063A\u0627\u0637\u0633 A01-WH \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u062A\u0634\u0637\u064A\u0628 \u0643\u0631\u0648\u0645 \u0644\u0627\u0645\u0639 \u0644\u0644\u0623\u0633\u0642\u0641."
    }
  },
  {
    "id": "prod-sbt-103-wh",
    "slug": "support-spot-encastrable-triple-aluminium-blanc-sbt-103-wh",
    "reference": "SBT-103-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Triple Aluminium Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0644\u0627\u062B\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot triple orientable en aluminium blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0644\u0627\u062B\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support de spot encastrable rectangulaire \xE0 3 t\xEAtes orientables en aluminium blanc pour un \xE9clairage cibl\xE9 et puissant.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0633\u062A\u0637\u064A\u0644 \u0628\u0640 3 \u0641\u062A\u062D\u0627\u062A \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0644\u0625\u0636\u0627\u0621\u0629 \u0642\u0648\u064A\u0629 \u0648\u0645\u0648\u062C\u0647\u0629."
    },
    "image": "/assets/products/img_12.jpg",
    "galleryImages": [
      "/assets/products/img_12.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 95,
    "discountPriceMad": 115,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "25 pi\xE8ces",
          "ar": "25 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Triple Aluminium Blanc SBT 103",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0644\u0627\u062B\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636 SBT 103"
    },
    "seoDescription": {
      "fr": "Support spot encastrable triple SBT 103 en aluminium blanc id\xE9al pour salons cuisines et magasins.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0644\u0627\u062B\u064A SBT 103 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0637\u0627\u0628\u062E \u0648\u0627\u0644\u0645\u062D\u0644\u0627\u062A."
    }
  },
  {
    "id": "prod-led-2835-120d",
    "slug": "rouleau-ruban-led-2835-120d-haute-luminosite-led-2835-120d",
    "reference": "LED-2835-120D",
    "categoryId": "eclairage-led",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rouleau Ruban LED 2835 120D Haute Luminosit\xE9",
      "ar": "\u0634\u0631\u064A\u0637 \u0644\u064A\u062F LED 2835 120D \u0639\u0627\u0644\u064A \u0627\u0644\u0625\u0636\u0627\u0621\u0629 (\u0644\u0644\u0645\u062A\u0631)"
    },
    "shortDescription": {
      "fr": "Ruban LED flexible 2835 haute densit\xE9 120 LED/m (prix au m\xE8tre).",
      "ar": "\u0634\u0631\u064A\u0637 \u0625\u0636\u0627\u0621\u0629 LED \u0645\u0631\u0646 2835 \u0628\u0643\u062B\u0627\u0641\u0629 120 \u0644\u0645\u0628\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0631 (\u0627\u0644\u062B\u0645\u0646 \u0644\u0644\u0645\u062A\u0631)."
    },
    "detailedDescription": {
      "fr": "Bande LED flexible professionnelle sous gaine protectrice transparente type 2835-120D pour d\xE9coration et \xE9clairage indirect vendue au m\xE8tre.",
      "ar": "\u0634\u0631\u064A\u0637 LED \u0645\u0631\u0646 \u0627\u062D\u062A\u0631\u0627\u0641\u064A \u0628\u063A\u0644\u0627\u0641 \u0634\u0641\u0627\u0641 \u0648\u0627\u0642\u064A \u0645\u0646 \u0646\u0648\u0639 2835-120D \u0644\u0644\u062F\u064A\u0643\u0648\u0631 \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u064A\u0628\u0627\u0639 \u0628\u0627\u0644\u0645\u062A\u0631."
    },
    "image": "/assets/products/img_13.jpg",
    "galleryImages": [
      "/assets/products/img_13.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "m\xE8tre",
      "ar": "\u0645\u062A\u0631"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Type",
          "ar": "\u0627\u0644\u0646\u0648\u0639"
        },
        "value": {
          "fr": "SMD 2835",
          "ar": "SMD 2835"
        }
      },
      {
        "label": {
          "fr": "Densit\xE9",
          "ar": "\u0627\u0644\u0643\u062B\u0627\u0641\u0629"
        },
        "value": {
          "fr": "120 LED/m",
          "ar": "120 LED/\u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark / Sinolit",
          "ar": "Best Mark / Sinolit"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Ruban LED 2835-120D au M\xE8tre | \xC9clairage Architectural",
      "ar": "\u0634\u0631\u064A\u0637 LED 2835-120D \u0628\u0627\u0644\u0645\u062A\u0631 | \u0625\u0636\u0627\u0621\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Ruban LED 2835-120D haute luminosit\xE9 \xE0 15 DH/m pour corniches profil\xE9s et fa\xE7ades.",
      "ar": "\u0634\u0631\u064A\u0637 \u0625\u0636\u0627\u0621\u0629 LED 2835-120D \u0639\u0627\u0644\u064A \u0627\u0644\u0633\u0637\u0648\u0639 \u0628\u0640 15 \u062F\u0631\u0647\u0645 \u0644\u0644\u0645\u062A\u0631 \u0644\u0644\u062C\u0628\u0633 \u0648\u0627\u0644\u0628\u0631\u0648\u0641\u064A\u0644\u064A\u0627\u062A."
    }
  },
  {
    "id": "prod-prof-2010-1-3m",
    "slug": "profile-aluminium-led-dore-2010-1-3-metres-prof-2010-1-3m",
    "reference": "PROF-2010-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profil\xE9 Aluminium LED Dor\xE9 2010-1 (3 M\xE8tres)",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F LED \u0630\u0647\u0628\u064A 2010-1 (3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 aluminium gold pour ruban LED barre de 3 m\xE8tres.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0630\u0647\u0628\u064A \u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631."
    },
    "detailedDescription": {
      "fr": "Profil\xE9 en aluminium anodis\xE9 dor\xE9 mod\xE8le 2010-1 avec diffuseur opale assurant dissipation thermique et finition esth\xE9tique.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0648\u062F\u064A\u0644 2010-1 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0644\u0636\u0648\u0621 \u0644\u062A\u0634\u062A\u064A\u062A \u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0648\u0645\u0646\u062D \u062A\u0634\u0637\u064A\u0628 \u0623\u0646\u064A\u0642."
    },
    "image": "/assets/products/img_14.jpg",
    "galleryImages": [
      "/assets/products/img_14.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "\u0627\u0644\u0637\u0648\u0644"
        },
        "value": {
          "fr": "3 m\xE8tres",
          "ar": "3 \u0623\u0645\u062A\u0627\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profil\xE9 LED Aluminium Gold 2010-1 / 3M",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 2010-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profil\xE9 LED en aluminium dor\xE9 2010-1 longueur 3m avec diffuseur pour ruban LED.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 2010-1 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0639\u0627\u0632\u0644 \u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F."
    }
  },
  {
    "id": "prod-faz-4x4",
    "slug": "echelle-aluminium-multi-positions-4-4-faz-4x4",
    "reference": "FAZ-4x4",
    "categoryId": "quincaillerie",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "\xC9chelle Aluminium Multi-Positions 4\xD74",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A 4\xD74"
    },
    "shortDescription": {
      "fr": "\xC9chelle articul\xE9e multifonction en aluminium haute r\xE9sistance 4\xD74.",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0623\u0648\u0636\u0627\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u064A \u0628\u0645\u062A\u0627\u0646\u0629 \u0639\u0627\u0644\u064A\u0629 4\xD74."
    },
    "detailedDescription": {
      "fr": "\xC9chelle pliante polyvalente 4\xD74 en aluminium avec articulations renforc\xE9es barres stabilisatrices et grande capacit\xE9 de charge.",
      "ar": "\u0633\u0644\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A 4\xD74 \u0645\u0646 \u0627\u0644\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u062E\u0641\u064A\u0641 \u0648\u0627\u0644\u0645\u062A\u064A\u0646 \u0645\u0639 \u0645\u0641\u0635\u0644\u0627\u062A \u0642\u0648\u064A\u0629 \u0648\u0642\u0648\u0627\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0622\u0645\u0646\u0629."
    },
    "image": "/assets/products/img_15.jpg",
    "galleryImages": [
      "/assets/products/img_15.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1800,
    "discountPriceMad": 2130,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4x4"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Structure",
          "ar": "\u0627\u0644\u0647\u064A\u0643\u0644"
        },
        "value": {
          "fr": "4\xD74 articul\xE9e",
          "ar": "4\xD74 \u0645\u0641\u0635\u0644\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u064A"
        }
      },
      {
        "label": {
          "fr": "Pieds",
          "ar": "\u0627\u0644\u0642\u0648\u0627\u0639\u062F"
        },
        "value": {
          "fr": "Antid\xE9rapants",
          "ar": "\u0645\u0627\u0646\u0639\u0629 \u0644\u0644\u0627\u0646\u0632\u0644\u0627\u0642"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "\xC9chelle Aluminium Multi-Positions FAZ-4\xD74 | Quincaillerie",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A FAZ-4\xD74 | \u0639\u062F\u0629 \u0645\u0647\u0646\u064A\u0629"
    },
    "seoDescription": {
      "fr": "\xC9chelle aluminium multi-positions FAZ-4\xD74 robuste s\xFBre et facile \xE0 transporter pour tous travaux.",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A FAZ-4\xD74 \u0645\u062A\u064A\u0646 \u0648\u0622\u0645\u0646 \u0648\u0633\u0647\u0644 \u0627\u0644\u0646\u0642\u0644 \u0644\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0634\u063A\u0627\u0644."
    }
  },
  {
    "id": "prod-218-12",
    "slug": "lustre-spoutnik-dore-12-lampes-cristal-218-12",
    "reference": "218/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Dor\xE9 12 Lampes Cristal",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0645\u0635\u0628\u0627\u062D \u0643\u0631\u064A\u0633\u062A\u0627\u0644"
    },
    "shortDescription": {
      "fr": "Lustre contemporain dor\xE9 12 bras avec coupelles cristal textur\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 12 \u0630\u0631\u0627\u0639 \u0648\u0623\u0642\u0631\u0627\u0635 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0632\u062E\u0631\u0641\u0629."
    },
    "detailedDescription": {
      "fr": "Lustre spectaculaire style Spoutnik en m\xE9tal dor\xE9 brillant dot\xE9 de 12 diffuseurs en cristal textur\xE9 cr\xE9ant un effet lumineux luxueux.",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u0627\u062E\u0631\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0644\u0627\u0645\u0639 \u0645\u0632\u0648\u062F\u0629 \u0628\u0640 12 \u0642\u0637\u0639\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0632\u062E\u0631\u0641\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0641\u062E\u0645\u0629."
    },
    "image": "/assets/products/img_16.jpg",
    "galleryImages": [
      "/assets/products/img_16.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Nombre de t\xEAtes",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Cristal",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Dor\xE9 12 Lampes Cristal 218/12",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0644\u0645\u0628\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 218/12"
    },
    "seoDescription": {
      "fr": "Lustre design 218/12 \xE0 12 lampes en cristal et m\xE9tal dor\xE9 id\xE9al pour salon salle \xE0 manger et restaurant.",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u0627\u062E\u0631\u0629 218/12 \u0628\u0640 12 \u0645\u0635\u0628\u0627\u062D \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u0627\u0644\u0645\u0637\u0627\u0639\u0645."
    }
  },
  {
    "id": "prod-x3771-3",
    "slug": "suspension-lineaire-doree-3-boules-verre-x3771-3",
    "reference": "X3771/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Lin\xE9aire Dor\xE9e 3 Boules Verre",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629"
    },
    "shortDescription": {
      "fr": "Suspension barre lin\xE9aire dor\xE9e avec 3 globes en verre blanc.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 \u062E\u0637\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u0639 3 \u0643\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu horizontal finition laiton dor\xE9 avec 3 boules en verre opalin id\xE9al au-dessus d'une table \xE0 manger ou \xEElot.",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 \u0623\u0646\u064A\u0642\u0629 \u0628\u062A\u0634\u0637\u064A\u0628 \u0630\u0647\u0628\u064A \u06483 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u062B\u0627\u0644\u064A\u0629 \u0641\u0648\u0642 \u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645 \u0623\u0648 \u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u0645\u0637\u0628\u062E."
    },
    "image": "/assets/products/img_17.jpg",
    "galleryImages": [
      "/assets/products/img_17.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 600,
    "discountPriceMad": 710,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "\u0627\u0644\u063A\u0637\u0627\u0621"
        },
        "value": {
          "fr": "Verre opalin",
          "ar": "\u0632\u062C\u0627\u062C \u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Lin\xE9aire Dor\xE9e 3 Boules X3771/3",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 3 \u0643\u0631\u0627\u062A X3771/3"
    },
    "seoDescription": {
      "fr": "Suspension lin\xE9aire dor\xE9e X3771/3 \xE0 3 boules en verre opalin pour salle \xE0 manger moderne.",
      "ar": "\u062B\u0631\u064A\u0627 \u062E\u0637\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 X3771/3 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0623\u0646\u064A\u0642\u0629 \u0644\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0637\u0639\u0627\u0645."
    }
  },
  {
    "id": "prod-prof-1210-2-3m",
    "slug": "profile-aluminium-led-encastrable-dore-1210-2-3-metres-prof-1210-2-3m",
    "reference": "PROF-1210-2-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profil\xE9 Aluminium LED Encastrable Dor\xE9 1210-2 (3 M\xE8tres)",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 1210-2 (3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 LED encastrable en U dor\xE9 longueur 3 m\xE8tres.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0644\u064A\u062F LED \u063A\u0627\u0637\u0633 \u0639\u0644\u0649 \u0634\u0643\u0644 U \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631."
    },
    "detailedDescription": {
      "fr": "Profil\xE9 encastrable en aluminium dor\xE9 \xE0 ailettes mod\xE8le 1210-2 avec diffuseur opale pour faux plafonds et meubles.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u063A\u0627\u0637\u0633 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0623\u062C\u0646\u062D\u0629 \u062A\u062B\u0628\u064A\u062A \u0645\u0648\u062F\u064A\u0644 1210-2 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0644\u0636\u0648\u0621 \u0644\u0644\u0623\u0633\u0642\u0641 \u0648\u0627\u0644\u0623\u062B\u0627\u062B."
    },
    "image": "/assets/products/img_18.jpg",
    "galleryImages": [
      "/assets/products/img_18.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Type",
          "ar": "\u0627\u0644\u0646\u0648\u0639"
        },
        "value": {
          "fr": "Encastrable 3M",
          "ar": "\u063A\u0627\u0637\u0633 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profil\xE9 LED Encastrable Gold 1210-2 / 3M",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 1210-2 / 3M"
    },
    "seoDescription": {
      "fr": "Profil\xE9 aluminium LED encastrable dor\xE9 1210-2 barre de 3m finition professionnelle.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 1210-2 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631 \u0628\u062A\u0634\u0637\u064A\u0628 \u0627\u062D\u062A\u0631\u0627\u0641\u064A."
    }
  },
  {
    "id": "prod-bm-app-chg-d",
    "slug": "applique-murale-moderne-led-chargeur-sans-fil-usb-spot-droit-bm-app-chg-d",
    "reference": "BM-APP-CHG-D",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Moderne LED Chargeur Sans Fil & USB (Spot Droit)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A LED \u0645\u0639 \u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648USB (\u0633\u0628\u0648\u062A \u064A\u0645\u064A\u0646)"
    },
    "shortDescription": {
      "fr": "Applique de chevet noire avec chargeur sans fil USB et spot orientable droit.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0623\u0633\u0648\u062F \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0648\u0633\u0628\u0648\u062A \u0645\u0648\u062C\u0647 \u0639\u0644\u0649 \u0627\u0644\u064A\u0645\u064A\u0646."
    },
    "detailedDescription": {
      "fr": "Applique murale moderne Best Mark noir mat avec plateau chargeur sans fil int\xE9gr\xE9 port USB boutons tactiles et spot LED orientable \xE0 droite.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0632\u0648\u062F \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0648\u0623\u0632\u0631\u0627\u0631 \u0644\u0645\u0633 \u0648\u0633\u0628\u0648\u062A \u0645\u0648\u062C\u0647 \u0639\u0644\u0649 \u0627\u0644\u064A\u0645\u064A\u0646."
    },
    "image": "/assets/products/img_19.jpg",
    "galleryImages": [
      "/assets/products/img_19.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 380,
    "discountPriceMad": 450,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Spot Droit"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "\u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "\u0627\u0644\u062C\u0647\u062F"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 \u0641\u0648\u0644\u062A"
        }
      },
      {
        "label": {
          "fr": "Options",
          "ar": "\u0627\u0644\u0645\u0632\u0627\u064A\u0627"
        },
        "value": {
          "fr": "Chargeur sans fil, USB, Tactile",
          "ar": "\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A\u060C USB\u060C \u0623\u0632\u0631\u0627\u0631 \u0644\u0645\u0633"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale LED Chargeur Sans Fil Spot Droit | Best Mark",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0633\u0628\u0648\u062A \u064A\u0645\u064A\u0646 | Best Mark"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark avec chargeur sans fil et USB spot orientable droit pour chambre.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0645\u0646\u0641\u0630 USB \u0648\u0633\u0628\u0648\u062A \u064A\u0645\u064A\u0646 \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645."
    }
  },
  {
    "id": "prod-sbt-102-bw",
    "slug": "support-spot-encastrable-double-aluminium-noir-blanc-sbt-102-bw",
    "reference": "SBT-102-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Noir & Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium cadre noir int\xE9rieur blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 t\xEAtes orientables en aluminium finition bicolore noir et blanc pour \xE9clairage architectural.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0628\u0641\u062A\u062D\u062A\u064A\u0646 \u0642\u0627\u0628\u0644\u062A\u064A\u0646 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u0627\u0644\u0644\u0648\u0646\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "image": "/assets/products/img_20.jpg",
    "galleryImages": [
      "/assets/products/img_20.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Noir & Blanc SBT 102 BW",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 SBT 102 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 BW en aluminium robuste et design moderne bicolore.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A SBT 102 BW \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0645\u062A\u064A\u0646 \u0628\u062A\u0635\u0645\u064A\u0645 \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0644\u0648\u0646."
    }
  },
  {
    "id": "prod-sd-202-bk",
    "slug": "support-spot-encastrable-rond-pvc-noir-standard-sd-202-bk",
    "reference": "SD-202-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir (Standard)",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F (\u0639\u0627\u062F\u064A)"
    },
    "shortDescription": {
      "fr": "Support spot rond \xE9conomique en PVC noir.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0627\u0642\u062A\u0635\u0627\u062F\u064A \u0645\u0646 PVC \u0627\u0644\u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC noir mat l\xE9ger anti-corrosion avec clips de montage faciles.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u062E\u0641\u064A\u0641 \u0648\u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0631\u0637\u0648\u0628\u0629 \u0645\u0639 \u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0633\u0647\u0644\u0629."
    },
    "image": "/assets/products/img_22.jpg",
    "galleryImages": [
      "/assets/products/img_22.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir SD 202",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F SD 202"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond SD 202 en PVC noir pratique et \xE9conomique.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A SD 202 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0639\u0645\u0644\u064A \u0648\u0627\u0642\u062A\u0635\u0627\u062F\u064A."
    }
  },
  {
    "id": "prod-6122-w-bg",
    "slug": "applique-murale-lanterne-vintage-dore-antique-6122-w-bg",
    "reference": "6122/W-BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Lanterne Vintage Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "shortDescription": {
      "fr": "Applique ext\xE9rieure lanterne cylindrique verre clair dor\xE9 antique.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0641\u0627\u0646\u0648\u0633 \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0628\u0632\u062C\u0627\u062C \u0634\u0641\u0627\u0641 \u0648\u0644\u0648\u0646 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642."
    },
    "detailedDescription": {
      "fr": "Applique murale ext\xE9rieure design lanterne classique finition or antique avec cylindre en verre transparent pour une diffusion optimale.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0648\u062A\u0634\u0637\u064A\u0628 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642 \u0645\u0639 \u0632\u062C\u0627\u062C \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0634\u0641\u0627\u0641 \u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u0645\u062A\u0627\u0632\u0629."
    },
    "image": "/assets/products/img_23.jpg",
    "galleryImages": [
      "/assets/products/img_23.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Dor\xE9 Antique",
          "ar": "\u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "\u0627\u0644\u0632\u062C\u0627\u062C"
        },
        "value": {
          "fr": "Verre clair",
          "ar": "\u0634\u0641\u0627\u0641"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Lanterne 6122/W-BG | Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u0646\u0648\u0633 6122/W-BG | \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 6122/W-BG finition dor\xE9 antique r\xE9sistante pour entr\xE9e et jardin.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 6122/W-BG \u0628\u0644\u0648\u0646 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642 \u0645\u0642\u0627\u0648\u0645 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u062F\u0627\u062E\u0644 \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-a511-3color",
    "slug": "applique-murale-cristal-or-led-3-couleurs-a511-3color",
    "reference": "A511-3COLOR",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Cristal & Or LED 3 Couleurs",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A LED \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646"
    },
    "shortDescription": {
      "fr": "Applique murale luxe en cristal taill\xE9 et m\xE9tal dor\xE9 3 temp\xE9ratures de couleur.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u062E\u0631 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646 \u0625\u0636\u0627\u0621\u0629."
    },
    "detailedDescription": {
      "fr": "Applique murale d\xE9corative haut de gamme avec globe en cristal facett\xE9 et bras dor\xE9 orn\xE9 de cristaux \xE9clairage LED 3 couleurs.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u062E\u0645 \u0628\u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0632\u062E\u0631\u0641\u0629 \u0648\u0630\u0631\u0627\u0639 \u0630\u0647\u0628\u064A \u0645\u0631\u0635\u0639 \u0628\u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0639 \u0625\u0636\u0627\u0621\u0629 LED \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646."
    },
    "image": "/assets/products/img_24.jpg",
    "galleryImages": [
      "/assets/products/img_24.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Couleurs LED"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal Dor\xE9 & Cristal",
          "ar": "\u0645\u0639\u062F\u0646 \u0630\u0647\u0628\u064A \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      },
      {
        "label": {
          "fr": "\xC9clairage",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3 Couleurs",
          "ar": "3 \u0623\u0644\u0648\u0627\u0646"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Cristal & Or A511 3 Couleurs",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A A511 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0644\u0648\u0627\u0646"
    },
    "seoDescription": {
      "fr": "Applique murale \xE9l\xE9gante A511 en cristal et m\xE9tal dor\xE9 avec LED 3 couleurs pour salon et couloir.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0623\u0646\u064A\u0642 A511 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0625\u0636\u0627\u0621\u0629 3 \u0623\u0644\u0648\u0627\u0646 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u0627\u0644\u0645\u0645\u0631\u0627\u062A."
    }
  },
  {
    "id": "prod-219-12",
    "slug": "lustre-spoutnik-dore-12-tetes-verre-texture-219-12",
    "reference": "219/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Dor\xE9 12 T\xEAtes Verre Textur\xE9",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0631\u0623\u0633 \u0632\u062C\u0627\u062C \u0645\u0632\u062E\u0631\u0641"
    },
    "shortDescription": {
      "fr": "Lustre design dor\xE9 \xE0 12 tulipes en verre cristal textur\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 12 \u0643\u0648\u0628 \u0632\u062C\u0627\u062C\u064A \u0645\u0632\u062E\u0631\u0641."
    },
    "detailedDescription": {
      "fr": "Lustre moderne dor\xE9 style Spoutnik \xE9quip\xE9 de 12 abat-jours en verre textur\xE9 cr\xE9ant une ambiance lumineuse chaleureuse et prestigieuse.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0645\u0632\u0648\u062F\u0629 \u0628\u0640 12 \u063A\u0637\u0627\u0621 \u0632\u062C\u0627\u062C\u064A \u0645\u0632\u062E\u0631\u0641 \u0644\u0625\u0636\u0627\u0621\u0629 \u0641\u0627\u062E\u0631\u0629 \u0648\u062F\u0627\u0641\u0626\u0629."
    },
    "image": "/assets/products/img_25.jpg",
    "galleryImages": [
      "/assets/products/img_25.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Nombre de t\xEAtes",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0645\u0635\u0627\u0628\u064A\u062D"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre textur\xE9",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C \u0645\u0632\u062E\u0631\u0641"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Dor\xE9 12 T\xEAtes 219/12 | Luminaire Luxe",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0631\u0623\u0633 219/12 | \u0625\u0636\u0627\u0621\u0629 \u0641\u0627\u062E\u0631\u0629"
    },
    "seoDescription": {
      "fr": "Lustre 219/12 dor\xE9 \xE0 12 t\xEAtes en verre textur\xE9 pour salon moderne salle \xE0 manger et caf\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 219/12 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 12 \u0631\u0623\u0633 \u0632\u062C\u0627\u062C \u0645\u0632\u062E\u0631\u0641 \u0644\u0644\u0635\u0627\u0644\u0648\u0646\u0627\u062A \u0627\u0644\u0639\u0635\u0631\u064A\u0629 \u0648\u0627\u0644\u0645\u0642\u0627\u0647\u064A \u0627\u0644\u0631\u0627\u0642\u064A\u0629."
    }
  },
  {
    "id": "prod-zbph03",
    "slug": "rail-magnetique-encastrable-noir-2m-3m-zbph03",
    "reference": "ZBPH03",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rail Magn\xE9tique Encastrable Noir (2M / 3M)",
      "ar": "\u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F (2 \u0645\u062A\u0631 / 3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 rail magn\xE9tique encastrable noir pour faux plafond.",
      "ar": "\u0633\u0643\u0629 \u0625\u0636\u0627\u0621\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    },
    "detailedDescription": {
      "fr": "Rail magn\xE9tique encastr\xE9 \xE0 ailettes en aluminium noir con\xE7u pour spots et barres LED magn\xE9tiques disponible en 2m et 3m.",
      "ar": "\u0633\u0643\u0629 \u0625\u0636\u0627\u0621\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0623\u062C\u0646\u062D\u0629 \u062A\u062B\u0628\u064A\u062A \u0645\u062E\u0635\u0635\u0629 \u0644\u0633\u0628\u0648\u062A\u0627\u062A \u0627\u0644\u0644\u064A\u062F \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0645\u062A\u0648\u0641\u0631\u0629 \u0628\u0637\u0648\u0644 2 \u06483 \u0623\u0645\u062A\u0627\u0631."
    },
    "image": "/assets/products/img_26.jpg",
    "galleryImages": [
      "/assets/products/img_26.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 220,
    "discountPriceMad": 260,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2M",
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Montage",
          "ar": "\u0627\u0644\u062A\u0631\u0643\u064A\u0628"
        },
        "value": {
          "fr": "Encastr\xE9",
          "ar": "\u063A\u0627\u0637\u0633"
        }
      },
      {
        "label": {
          "fr": "Prix variantes",
          "ar": "\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A"
        },
        "value": {
          "fr": "2M (220.00 MAD) / 3M (280.00 MAD)",
          "ar": "2 \u0645\u062A\u0631 (220.00 \u062F\u0631\u0647\u0645) / 3 \u0623\u0645\u062A\u0627\u0631 (280.00 \u062F\u0631\u0647\u0645)"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Rail Magn\xE9tique Encastrable Noir ZBPH03 | 2M & 3M",
      "ar": "\u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0633\u0648\u062F\u0627\u0621 ZBPH03 | 2 \u06483 \u0623\u0645\u062A\u0627\u0631"
    },
    "seoDescription": {
      "fr": "Rail magn\xE9tique encastrable noir ZBPH03 en aluminium robuste pour \xE9clairage architectural moderne.",
      "ar": "\u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u063A\u0627\u0637\u0633\u0629 \u0633\u0648\u062F\u0627\u0621 ZBPH03 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0645\u062A\u064A\u0646 \u0644\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0627\u0644\u062D\u062F\u064A\u062B\u0629."
    }
  },
  {
    "id": "prod-sd-202-bk-pro",
    "slug": "support-spot-encastrable-rond-pvc-noir-anneau-givre-sd-202-bk-pro",
    "reference": "SD-202-BK-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir Anneau Givr\xE9",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0628\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir avec anneau diffuseur givr\xE9.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0645\u0639 \u062D\u0644\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0645\u062B\u0644\u062C\u0629."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC noir dot\xE9 d'un anneau translucide diffusant pour un rendu lumineux doux.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0632\u0648\u062F \u0628\u062D\u0644\u0642\u0629 \u0639\u0627\u0643\u0633\u0629 \u0645\u062B\u0644\u062C\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u0631\u064A\u062D\u0629 \u0644\u0644\u0639\u064A\u0646."
    },
    "image": "/assets/products/img_27.jpg",
    "galleryImages": [
      "/assets/products/img_27.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Anneau Givr\xE9",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir Anneau Givr\xE9 SD 202",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0623\u0633\u0648\u062F \u0628\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629 SD 202"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond en PVC noir avec anneau givr\xE9 design moderne et durable.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0623\u0633\u0648\u062F \u0628\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A \u0648\u0645\u062A\u064A\u0646."
    }
  },
  {
    "id": "prod-20bg-1-100w",
    "slug": "alimentation-rail-magnetique-100w-lux-20bg-1-100w",
    "reference": "20BG-1-100W",
    "categoryId": "materiel-electrique",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Alimentation Rail Magn\xE9tique 100W LUX",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 100 \u0648\u0627\u0637 LUX"
    },
    "shortDescription": {
      "fr": "Power supply 100W pour rail magn\xE9tique LED.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0628\u0642\u0648\u0629 100 \u0648\u0627\u0637 \u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 LED."
    },
    "detailedDescription": {
      "fr": "Alimentation compacte 100W pour rail magn\xE9tique 220-240V 50/60Hz IP20 avec protection int\xE9gr\xE9e norme CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0645\u062F\u0645\u062C \u0628\u0642\u0648\u0629 100 \u0648\u0627\u0637 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 220-240 \u0641\u0648\u0644\u062A \u062D\u0645\u0627\u064A\u0629 IP20 \u0648\u0645\u0639\u064A\u0627\u0631 CE."
    },
    "image": "/assets/products/img_28.jpg",
    "galleryImages": [
      "/assets/products/img_28.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "100W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "100W",
          "ar": "100 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "\u0627\u0644\u062C\u0647\u062F"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 \u0641\u0648\u0644\u062A"
        }
      },
      {
        "label": {
          "fr": "Indice",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP20",
          "ar": "IP20"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Alimentation Rail Magn\xE9tique 100W 20BG-1 | LUX",
      "ar": "\u0645\u062D\u0648\u0644 \u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 100 \u0648\u0627\u0637 20BG-1 | LUX"
    },
    "seoDescription": {
      "fr": "Alimentation 100W 20BG-1 pour rail magn\xE9tique LED fiable et certifi\xE9e CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 100 \u0648\u0627\u0637 20BG-1 \u0644\u0644\u0633\u0643\u0629 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0639\u0627\u0644\u064A \u0627\u0644\u0645\u0648\u062B\u0648\u0642\u064A\u0629 \u0648\u0645\u0639\u062A\u0645\u062F \u0628\u0645\u0639\u064A\u0627\u0631 CE."
    }
  },
  {
    "id": "prod-a563-3color",
    "slug": "applique-murale-cylindre-cristal-or-led-3-couleurs-a563-3color",
    "reference": "A563-3COLOR",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Cylindre Cristal & Or LED 3 Couleurs",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A LED 3 \u0623\u0644\u0648\u0627\u0646"
    },
    "shortDescription": {
      "fr": "Applique murale cylindre cristal et base dor\xE9e avec pampille LED 3 couleurs.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0642\u0627\u0639\u062F\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0623\u0644\u0648\u0627\u0646."
    },
    "detailedDescription": {
      "fr": "Applique murale luxueuse avec tube en cristal bulles d'air socle dor\xE9 et pampille cristal suspendue 3 temp\xE9ratures d'\xE9clairage.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u062E\u0631 \u0628\u0623\u0646\u0628\u0648\u0628 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u0632\u062E\u0631\u0641 \u0648\u0642\u0627\u0639\u062F\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u0639 \u062D\u062C\u0631 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0645\u062A\u062F\u0644\u064A \u0648\u0625\u0636\u0627\u0621\u0629 3 \u0623\u0644\u0648\u0627\u0646."
    },
    "image": "/assets/products/img_29.jpg",
    "galleryImages": [
      "/assets/products/img_29.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Couleurs LED"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal Dor\xE9 & Cristal",
          "ar": "\u0645\u0639\u062F\u0646 \u0630\u0647\u0628\u064A \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      },
      {
        "label": {
          "fr": "\xC9clairage",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3 Couleurs",
          "ar": "3 \u0623\u0644\u0648\u0627\u0646"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Cristal & Or A563 3 Couleurs",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0630\u0647\u0628\u064A A563 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0644\u0648\u0627\u0646"
    },
    "seoDescription": {
      "fr": "Applique murale luxe A563 en cristal cylindrique et m\xE9tal dor\xE9 avec LED 3 couleurs.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u062E\u0631 A563 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0648\u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0625\u0636\u0627\u0621\u0629 LED 3 \u0623\u0644\u0648\u0627\u0646."
    }
  },
  {
    "id": "prod-sd-202-wh-pro",
    "slug": "support-spot-encastrable-rond-pvc-blanc-anneau-givre-sd-202-wh-pro",
    "reference": "SD-202-WH-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Blanc Anneau Givr\xE9",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0628\u064A\u0636 \u0628\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC blanc avec anneau diffuseur givr\xE9.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0628\u064A\u0636 \u0645\u0639 \u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC blanc avec anneau diffuseur translucide et ressorts de fixation noirs.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0645\u0639 \u062D\u0644\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0645\u062B\u0644\u062C\u0629 \u0648\u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_30.jpg",
    "galleryImages": [
      "/assets/products/img_30.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc & Anneau Givr\xE9",
          "ar": "\u0623\u0628\u064A\u0636 \u0648\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Blanc SD 202 WH",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0628\u064A\u0636 SD 202 WH"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond SD 202 WH en PVC blanc avec anneau givr\xE9 pour faux plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A SD 202 WH \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0628\u064A\u0636 \u0628\u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629 \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    }
  },
  {
    "id": "prod-sd-202-bw-pro",
    "slug": "support-spot-encastrable-rond-pvc-noir-blanc-sd-202-bw-pro",
    "reference": "SD-202-BW-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir & Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC bicolore noir et blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0628\u0627\u0644\u0644\u0648\u0646\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC cadre ext\xE9rieur noir et int\xE9rieur blanc avec anneau givr\xE9 esth\xE9tique.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0640 PVC \u0628\u0625\u0637\u0627\u0631 \u062E\u0627\u0631\u062C\u064A \u0623\u0633\u0648\u062F \u0648\u062F\u0627\u062E\u0644 \u0623\u0628\u064A\u0636 \u0645\u0639 \u062D\u0644\u0642\u0629 \u0645\u062B\u0644\u062C\u0629."
    },
    "image": "/assets/products/img_31.jpg",
    "galleryImages": [
      "/assets/products/img_31.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir & Blanc SD 202 BW",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 SD 202 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond bicolore SD 202 BW en PVC robuste et design moderne.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0644\u0648\u0646 SD 202 BW \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0645\u062A\u064A\u0646 \u0648\u0627\u0644\u0639\u0635\u0631\u064A."
    }
  },
  {
    "id": "prod-222-12",
    "slug": "lustre-spoutnik-dore-12-boules-cristal-222-12",
    "reference": "222/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Dor\xE9 12 Boules Cristal",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644"
    },
    "shortDescription": {
      "fr": "Lustre contemporain dor\xE9 avec 12 sph\xE8res en cristal textur\xE9.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 12 \u0643\u0631\u0629 \u0645\u0646 \u0627\u0644\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0627\u0644\u0645\u0632\u062E\u0631\u0641."
    },
    "detailedDescription": {
      "fr": "Lustre magistral style Spoutnik en finition dor\xE9e muni de 12 boules en cristal \xE9tincelant pour un \xE9clairage brillant.",
      "ar": "\u062B\u0631\u064A\u0627 \u0641\u062E\u0645\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0632\u0648\u062F\u0629 \u0628\u0640 12 \u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0628\u0631\u0627\u0642\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0633\u0627\u062D\u0631\u0629."
    },
    "image": "/assets/products/img_32.jpg",
    "galleryImages": [
      "/assets/products/img_32.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Nombre de boules",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0643\u0631\u0627\u062A"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Cristal",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0643\u0631\u064A\u0633\u062A\u0627\u0644"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Dor\xE9 12 Boules Cristal 222/12",
      "ar": "\u062B\u0631\u064A\u0627 \u0633\u0628\u0648\u062A\u0646\u064A\u0643 \u0630\u0647\u0628\u064A\u0629 12 \u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 222/12"
    },
    "seoDescription": {
      "fr": "Lustre moderne 222/12 en m\xE9tal dor\xE9 \xE0 12 boules de cristal pour un int\xE9rieur luxueux.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 222/12 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0640 12 \u0643\u0631\u0629 \u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0644\u062F\u064A\u0643\u0648\u0631 \u0641\u0627\u062E\u0631."
    }
  },
  {
    "id": "prod-sbt-102-bk",
    "slug": "support-spot-encastrable-double-aluminium-noir-sbt-102-bk",
    "reference": "SBT-102-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium noir.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 t\xEAtes orientables enti\xE8rement noir en aluminium de qualit\xE9 professionnelle.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0628\u0641\u062A\u062D\u062A\u064A\u0646 \u0642\u0627\u0628\u0644\u062A\u064A\u0646 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0627\u062D\u062A\u0631\u0627\u0641\u064A."
    },
    "image": "/assets/products/img_33.jpg",
    "galleryImages": [
      "/assets/products/img_33.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Aluminium Noir SBT 102 BK",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F SBT 102 BK"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 BK en aluminium noir orientable pour plafond.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A SBT 102 BK \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0644\u0644\u0623\u0633\u0642\u0641."
    }
  },
  {
    "id": "prod-sbt-102-wh",
    "slug": "support-spot-encastrable-double-aluminium-blanc-sbt-102-wh",
    "reference": "SBT-102-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium blanc/argent.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0648\u0627\u0644\u0641\u0636\u064A."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 t\xEAtes orientables en aluminium finition blanc bross\xE9 pour un \xE9clairage homog\xE8ne.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0628\u0641\u062A\u062D\u062A\u064A\u0646 \u0642\u0627\u0628\u0644\u062A\u064A\u0646 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0644\u0625\u0636\u0627\u0621\u0629 \u0645\u062A\u0646\u0627\u0633\u0642\u0629."
    },
    "image": "/assets/products/img_34.jpg",
    "galleryImages": [
      "/assets/products/img_34.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc / Argent",
          "ar": "\u0623\u0628\u064A\u0636 / \u0641\u0636\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Aluminium Blanc SBT 102 WH",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0646\u0627\u0626\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0628\u064A\u0636 SBT 102 WH"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 WH en aluminium blanc solide et \xE9l\xE9gant.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0646\u0627\u0626\u064A SBT 102 WH \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0628\u064A\u0636 \u0645\u062A\u064A\u0646 \u0648\u0623\u0646\u064A\u0642."
    }
  },
  {
    "id": "prod-835-3",
    "slug": "suspension-triple-metal-decoupe-laser-noir-or-motif-etoile-835-3",
    "reference": "835/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Triple M\xE9tal D\xE9coup\xE9 Laser Noir & Or (Motif \xC9toile)",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0645\u0639\u062F\u0646 \u0645\u0642\u0635\u0648\u0635 \u0628\u0627\u0644\u0644\u064A\u0632\u0631 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A (\u0646\u0642\u0634 \u0646\u062C\u0648\u0645)"
    },
    "shortDescription": {
      "fr": "Set de 3 suspensions coniques en m\xE9tal noir d\xE9coup\xE9 laser int\xE9rieur dor\xE9.",
      "ar": "\u0637\u0642\u0645 \u0645\u0646 3 \u062B\u0631\u064A\u0627\u062A \u0645\u062E\u0631\u0648\u0637\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0646\u0642\u0634 \u0627\u0644\u0644\u064A\u0632\u0631 \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A."
    },
    "detailedDescription": {
      "fr": "Suspension triple en m\xE9tal noir mat avec d\xE9coupe laser motif feu d'artifice et int\xE9rieur dor\xE9 refl\xE9tant une lumi\xE8re chaude.",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0628\u0646\u0642\u0634 \u0627\u0644\u0644\u064A\u0632\u0631 \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A \u064A\u0639\u0643\u0633 \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 \u0648\u0633\u0627\u062D\u0631\u0629."
    },
    "image": "/assets/products/img_35.jpg",
    "galleryImages": [
      "/assets/products/img_35.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Suspensions"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Int\xE9rieur Dor\xE9",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal d\xE9coup\xE9 laser",
          "ar": "\u0645\u0639\u062F\u0646 \u0645\u0642\u0635\u0648\u0635 \u0628\u0627\u0644\u0644\u064A\u0632\u0631"
        }
      },
      {
        "label": {
          "fr": "Nombre",
          "ar": "\u0627\u0644\u0639\u062F\u062F"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Triple M\xE9tal Noir & Or 835/3 | Motif Laser",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A 835/3 | \u0646\u0642\u0634 \u0644\u064A\u0632\u0631"
    },
    "seoDescription": {
      "fr": "Suspension triple 835/3 en m\xE9tal d\xE9coup\xE9 laser noir et dor\xE9 id\xE9ale pour salon et s\xE9jour.",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 835/3 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0646\u0642\u0634 \u0627\u0644\u0644\u064A\u0632\u0631 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646 \u0648\u063A\u0631\u0641 \u0627\u0644\u062C\u0644\u0648\u0633."
    }
  },
  {
    "id": "prod-sbt-9625-bk",
    "slug": "support-spot-encastrable-rond-aluminium-noir-mat-sbt-9625-bk",
    "reference": "SBT-9625-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Noir Mat",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
    },
    "shortDescription": {
      "fr": "Support spot rond \xE9pais en aluminium noir mat.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0633\u0645\u064A\u0643 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en aluminium massif finition noir mat anti-reflet avec ressorts de maintien.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0635\u0644\u0628 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0645\u0639 \u0645\u0634\u0627\u0628\u0643 \u062A\u062B\u0628\u064A\u062A \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_36.jpg",
    "galleryImages": [
      "/assets/products/img_36.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 35,
    "discountPriceMad": 45,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "\u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond Aluminium Noir Mat SBT 9625",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A SBT 9625"
    },
    "seoDescription": {
      "fr": "Support spot encastrable SBT 9625 en aluminium noir mat robuste et finition haut de gamme.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 SBT 9625 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0628\u062A\u0634\u0637\u064A\u0628 \u0641\u0627\u062E\u0631 \u0648\u0645\u062A\u064A\u0646."
    }
  },
  {
    "id": "prod-faz-4x3",
    "slug": "echelle-aluminium-multi-positions-4-3-faz-4x3",
    "reference": "FAZ-4x3",
    "categoryId": "quincaillerie",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "\xC9chelle Aluminium Multi-Positions 4\xD73",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A 4\xD73"
    },
    "shortDescription": {
      "fr": "\xC9chelle pliante multi-positions 4\xD73 en aluminium l\xE9ger et r\xE9sistant.",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A 4\xD73 \u062E\u0641\u064A\u0641 \u0627\u0644\u0648\u0632\u0646 \u0648\u0645\u062A\u064A\u0646."
    },
    "detailedDescription": {
      "fr": "\xC9chelle Best Mark FAZ-4\xD73 en aluminium \xE0 marches antid\xE9rapantes barres stabilisatrices et articulations verrouillables.",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 Best Mark FAZ-4\xD73 \u0628\u062F\u0631\u062C\u0627\u062A \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0627\u0646\u0632\u0644\u0627\u0642 \u0648\u0642\u0648\u0627\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0622\u0645\u0646\u0629 \u0648\u0645\u0641\u0635\u0644\u0627\u062A \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u064A."
    },
    "image": "/assets/products/img_37.jpg",
    "galleryImages": [
      "/assets/products/img_37.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1450,
    "discountPriceMad": 1720,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4x3"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Structure",
          "ar": "\u0627\u0644\u0647\u064A\u0643\u0644"
        },
        "value": {
          "fr": "4\xD73",
          "ar": "4\xD73"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "\xC9chelle Aluminium Multi-Positions FAZ-4\xD73 | Best Mark",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A FAZ-4\xD73 | Best Mark"
    },
    "seoDescription": {
      "fr": "\xC9chelle aluminium Best Mark FAZ-4\xD73 compacte s\xFBre et polyvalente pour maison et chantier.",
      "ar": "\u0633\u0644\u0645 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 Best Mark FAZ-4\xD73 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0636\u0639\u064A\u0627\u062A \u0622\u0645\u0646 \u0648\u0639\u0645\u0644\u064A \u0644\u0644\u0645\u0646\u0632\u0644 \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0634."
    }
  },
  {
    "id": "prod-bt-3401",
    "slug": "lampe-de-table-intelligente-g-shape-rgb-chargeur-sans-fil-bluetooth-bt-3401",
    "reference": "BT-3401",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Intelligente G-Shape RGB Chargeur Sans Fil & Bluetooth",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0630\u0643\u064A \u062D\u0631\u0641 G \u0625\u0636\u0627\u0621\u0629 RGB \u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0628\u0644\u0648\u062A\u0648\u062B"
    },
    "shortDescription": {
      "fr": "Lampe de chevet multifonction en forme de G avec chargeur sans fil horloge et RGB.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0648\u0638\u0627\u0626\u0641 \u0639\u0644\u0649 \u0634\u0643\u0644 G \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0633\u0627\u0639\u0629 \u0631\u0642\u0645\u064A\u0629 \u0648\u0625\u0636\u0627\u0621\u0629 RGB."
    },
    "detailedDescription": {
      "fr": "Lampe intelligente BT-3401 int\xE9grant chargeur sans fil rapide haut-parleur Bluetooth r\xE9veil digital et \xE9clairage d'ambiance LED RGB.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0630\u0643\u064A BT-3401 \u064A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0627\u0644\u0634\u0627\u062D\u0646 \u0627\u0644\u0644\u0627\u0633\u0644\u0643\u064A \u0627\u0644\u0633\u0631\u064A\u0639 \u0648\u0645\u0643\u0628\u0631 \u0635\u0648\u062A \u0628\u0644\u0648\u062A\u0648\u062B \u0648\u0633\u0627\u0639\u0629 \u0645\u0646\u0628\u0647 \u0631\u0642\u0645\u064A\u0629 \u0648\u0625\u0636\u0627\u0621\u0629 LED RGB \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646."
    },
    "image": "/assets/products/img_38.jpg",
    "galleryImages": [
      "/assets/products/img_38.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 220,
    "discountPriceMad": 260,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Fonctions",
          "ar": "\u0627\u0644\u0648\u0638\u0627\u0626\u0641"
        },
        "value": {
          "fr": "Chargeur sans fil, Bluetooth, Horloge, LED RGB",
          "ar": "\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A\u060C \u0628\u0644\u0648\u062A\u0648\u062B\u060C \u0633\u0627\u0639\u0629\u060C \u0625\u0636\u0627\u0621\u0629 RGB"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Blanc",
          "ar": "\u0623\u0628\u064A\u0636"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Intelligente G-Shape RGB Chargeur Sans Fil BT-3401",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0630\u0643\u064A \u062D\u0631\u0641 G \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A BT-3401"
    },
    "seoDescription": {
      "fr": "Lampe de table BT-3401 avec chargeur sans fil Bluetooth et r\xE9veil LED id\xE9ale comme cadeau ou veilleuse.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0637\u0627\u0648\u0644\u0629 \u0630\u0643\u064A BT-3401 \u0628\u0634\u0627\u062D\u0646 \u0644\u0627\u0633\u0644\u0643\u064A \u0648\u0628\u0644\u0648\u062A\u0648\u062B \u0648\u0633\u0627\u0639\u0629 \u0631\u0642\u0645\u064A\u0629 \u0645\u062B\u0627\u0644\u064A \u0644\u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645."
    }
  },
  {
    "id": "prod-833-3",
    "slug": "suspension-triple-metal-decoupe-laser-noir-or-motif-arbre-833-3",
    "reference": "833/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Triple M\xE9tal D\xE9coup\xE9 Laser Noir & Or (Motif Arbre)",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0645\u0639\u062F\u0646 \u0645\u0642\u0635\u0648\u0635 \u0628\u0627\u0644\u0644\u064A\u0632\u0631 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A (\u0646\u0642\u0634 \u0623\u0634\u062C\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Set de 3 suspensions coniques en m\xE9tal noir motif branches et int\xE9rieur dor\xE9.",
      "ar": "\u0637\u0642\u0645 \u0645\u0646 3 \u062B\u0631\u064A\u0627\u062A \u0645\u062E\u0631\u0648\u0637\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0646\u0642\u0634 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A."
    },
    "detailedDescription": {
      "fr": "Ensemble de 3 luminaires suspendus en m\xE9tal noir d\xE9coup\xE9 au laser motif nature avec int\xE9rieur dor\xE9 diffusant une lumi\xE8re chaleureuse.",
      "ar": "\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646 3 \u062B\u0631\u064A\u0627\u062A \u0645\u0639\u0644\u0642\u0629 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u0646\u0642\u0634 \u0623\u063A\u0635\u0627\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A \u064A\u0628\u0639\u062B \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629."
    },
    "image": "/assets/products/img_39.jpg",
    "galleryImages": [
      "/assets/products/img_39.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Suspensions"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Int\xE9rieur Dor\xE9",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u062F\u0627\u062E\u0644 \u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal d\xE9coup\xE9 laser",
          "ar": "\u0645\u0639\u062F\u0646 \u0645\u0642\u0635\u0648\u0635 \u0628\u0627\u0644\u0644\u064A\u0632\u0631"
        }
      },
      {
        "label": {
          "fr": "Nombre",
          "ar": "\u0627\u0644\u0639\u062F\u062F"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Triple M\xE9tal Noir & Or 833/3 | Motif Nature",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0623\u0633\u0648\u062F \u0648\u0630\u0647\u0628\u064A 833/3 | \u0646\u0642\u0634 \u0623\u0634\u062C\u0627\u0631"
    },
    "seoDescription": {
      "fr": "Suspension triple 833/3 au design nature d\xE9coup\xE9 laser noir et or pour salon et salle \xE0 manger.",
      "ar": "\u062B\u0631\u064A\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 833/3 \u0628\u062A\u0635\u0645\u064A\u0645 \u0637\u0628\u064A\u0639\u064A \u0645\u0642\u0635\u0648\u0635 \u0628\u0627\u0644\u0644\u064A\u0632\u0631 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0630\u0647\u0628\u064A \u0644\u0644\u0635\u0627\u0644\u0648\u0646."
    }
  },
  {
    "id": "prod-sbt-101-bw",
    "slug": "support-spot-encastrable-carre-aluminium-noir-blanc-sbt-101-bw",
    "reference": "SBT-101-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carr\xE9 Aluminium Noir & Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot carr\xE9 orientable en aluminium cadre noir et c\u0153ur blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 1 t\xEAte orientable en aluminium finition bicolore noir et blanc \xE0 clips solides.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 \u0628\u0641\u062A\u062D\u0629 \u0648\u0627\u062D\u062F\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u0627\u0644\u0644\u0648\u0646\u064A\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0648\u0627\u0644\u0623\u0628\u064A\u0636."
    },
    "image": "/assets/products/img_40.jpg",
    "galleryImages": [
      "/assets/products/img_40.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 55,
    "discountPriceMad": 70,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carr\xE9 Noir & Blanc SBT 101 BW",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u0645\u0631\u0628\u0639 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 SBT 101 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carr\xE9 SBT 101 BW en aluminium bicolore durable et \xE9l\xE9gant.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0645\u0631\u0628\u0639 SBT 101 BW \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0644\u0648\u0646 \u0645\u062A\u064A\u0646 \u0648\u0623\u0646\u064A\u0642."
    }
  },
  {
    "id": "prod-prof-1707-1-3m",
    "slug": "profile-aluminium-led-dore-1707-1-3-metres-prof-1707-1-3m",
    "reference": "PROF-1707-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profil\xE9 Aluminium LED Dor\xE9 1707-1 (3 M\xE8tres)",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F LED \u0630\u0647\u0628\u064A 1707-1 (3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 aluminium fin dor\xE9 1707-1 pour ruban LED barre 3m.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0631\u0641\u064A\u0639 \u0630\u0647\u0628\u064A 1707-1 \u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A\u062F \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631."
    },
    "detailedDescription": {
      "fr": "Profil\xE9 LED plat en aluminium anodis\xE9 dor\xE9 mod\xE8le 1707-1 avec diffuseur opale facile \xE0 installer en saillie.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0644\u064A\u062F \u0645\u0633\u0637\u062D \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0645\u0648\u062F\u064A\u0644 1707-1 \u0645\u0639 \u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0644\u0636\u0648\u0621 \u0633\u0647\u0644 \u0627\u0644\u062A\u0631\u0643\u064A\u0628."
    },
    "image": "/assets/products/img_41.jpg",
    "galleryImages": [
      "/assets/products/img_41.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "\u0627\u0644\u0637\u0648\u0644"
        },
        "value": {
          "fr": "3 m\xE8tres",
          "ar": "3 \u0623\u0645\u062A\u0627\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profil\xE9 LED Aluminium Gold 1707-1 / 3M",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 1707-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profil\xE9 aluminium LED dor\xE9 1707-1 longueur 3m id\xE9al pour \xE9clairage d\xE9coratif et vitrines.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u0630\u0647\u0628\u064A 1707-1 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u062A\u0632\u064A\u064A\u0646\u064A\u0629 \u0648\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A."
    }
  },
  {
    "id": "prod-neon-flex-bm",
    "slug": "rouleau-neon-flex-led-silicone-architecte-neon-flex-bm",
    "reference": "NEON-FLEX-BM",
    "categoryId": "eclairage-led",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rouleau N\xE9on Flex LED Silicone Architecte",
      "ar": "\u0646\u064A\u0648\u0646 \u0641\u0644\u064A\u0643\u0633 LED \u0633\u064A\u0644\u064A\u0643\u0648\u0646 \u0644\u0644\u062F\u064A\u0643\u0648\u0631 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A (\u0644\u0644\u0645\u062A\u0631)"
    },
    "shortDescription": {
      "fr": "N\xE9on LED flexible en gaine silicone blanche diffuse (prix au m\xE8tre).",
      "ar": "\u0646\u064A\u0648\u0646 \u0641\u0644\u064A\u0643\u0633 LED \u0645\u0631\u0646 \u0628\u063A\u0644\u0627\u0641 \u0633\u064A\u0644\u064A\u0643\u0648\u0646 \u0623\u0628\u064A\u0636 \u0646\u0627\u0634\u0631 \u0644\u0644\u0636\u0648\u0621 (\u0627\u0644\u062B\u0645\u0646 \u0644\u0644\u0645\u062A\u0631)."
    },
    "detailedDescription": {
      "fr": "N\xE9on LED architectural flexible en silicone haute r\xE9sistance offrant une lumi\xE8re continue sans points visibles vendu au m\xE8tre.",
      "ar": "\u0646\u064A\u0648\u0646 \u0641\u0644\u064A\u0643\u0633 LED \u0645\u0639\u0645\u0627\u0631\u064A \u0645\u0631\u0646 \u0645\u0646 \u0627\u0644\u0633\u064A\u0644\u064A\u0643\u0648\u0646 \u0639\u0627\u0644\u064A \u0627\u0644\u062C\u0648\u062F\u0629 \u064A\u0645\u0646\u062D \u0625\u0636\u0627\u0621\u0629 \u0645\u062A\u062C\u0627\u0646\u0633\u0629 \u0628\u062F\u0648\u0646 \u0646\u0642\u0627\u0637 \u064A\u0628\u0627\u0639 \u0628\u0627\u0644\u0645\u062A\u0631."
    },
    "image": "/assets/products/img_42.jpg",
    "galleryImages": [
      "/assets/products/img_42.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "m\xE8tre",
      "ar": "\u0645\u062A\u0631"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Silicone",
          "ar": "\u0633\u064A\u0644\u064A\u0643\u0648\u0646"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "\u0627\u0644\u0639\u0644\u0627\u0645\u0629"
        },
        "value": {
          "fr": "Best Mark / Sinolit",
          "ar": "Best Mark / Sinolit"
        }
      },
      {
        "label": {
          "fr": "Effet",
          "ar": "\u0627\u0644\u062A\u0623\u062B\u064A\u0631"
        },
        "value": {
          "fr": "Lumi\xE8re continue",
          "ar": "\u0625\u0636\u0627\u0621\u0629 \u0645\u062A\u0635\u0644\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "N\xE9on Flex LED Silicone au M\xE8tre | Best Mark",
      "ar": "\u0646\u064A\u0648\u0646 \u0641\u0644\u064A\u0643\u0633 LED \u0633\u064A\u0644\u064A\u0643\u0648\u0646 \u0628\u0627\u0644\u0645\u062A\u0631 | Best Mark"
    },
    "seoDescription": {
      "fr": "N\xE9on Flex LED en silicone haute qualit\xE9 \xE0 15 DH/m pour \xE9clairage architectural continu.",
      "ar": "\u0646\u064A\u0648\u0646 \u0641\u0644\u064A\u0643\u0633 LED \u0645\u0646 \u0627\u0644\u0633\u064A\u0644\u064A\u0643\u0648\u0646 \u0639\u0627\u0644\u064A \u0627\u0644\u062C\u0648\u062F\u0629 \u0628\u0640 15 \u062F\u0631\u0647\u0645 \u0644\u0644\u0645\u062A\u0631 \u0644\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629."
    }
  },
  {
    "id": "prod-8106-3",
    "slug": "suspension-moderne-doree-3-boules-verre-bras-courbes-8106-3",
    "reference": "8106/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dor\xE9e 3 Boules Verre (Bras Courb\xE9s)",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 (\u0623\u0630\u0631\u0639 \u0645\u0646\u062D\u0646\u064A\u0629)"
    },
    "shortDescription": {
      "fr": "Lustre dor\xE9 moderne \xE0 3 bras courb\xE9s et globes en verre blanc.",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 \u0639\u0635\u0631\u064A\u0629 \u0628\u0640 3 \u0623\u0630\u0631\u0639 \u0645\u0646\u062D\u0646\u064A\u0629 \u0648\u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Suspension design 8106/3 en m\xE9tal dor\xE9 bross\xE9 avec 3 bras \xE9l\xE9gamment courb\xE9s et boules en verre opalin parfaite pour salon.",
      "ar": "\u062B\u0631\u064A\u0627 \u0645\u0639\u0644\u0642\u0629 8106/3 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0640 3 \u0623\u0630\u0631\u0639 \u0645\u0646\u062D\u0646\u064A\u0629 \u0623\u0646\u064A\u0642\u0629 \u0648\u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u0635\u0627\u0644\u0648\u0646."
    },
    "image": "/assets/products/img_43.jpg",
    "galleryImages": [
      "/assets/products/img_43.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Dor\xE9",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Nombre de boules",
          "ar": "\u0639\u062F\u062F \u0627\u0644\u0643\u0631\u0627\u062A"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dor\xE9e 3 Boules Verre 8106/3",
      "ar": "\u062B\u0631\u064A\u0627 \u0630\u0647\u0628\u064A\u0629 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C 8106/3"
    },
    "seoDescription": {
      "fr": "Suspension moderne 8106/3 dor\xE9e \xE0 3 globes en verre opalin pour sublimer votre salon.",
      "ar": "\u062B\u0631\u064A\u0627 \u0639\u0635\u0631\u064A\u0629 8106/3 \u0630\u0647\u0628\u064A\u0629 \u0628\u0640 3 \u0643\u0631\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629 \u0644\u062A\u0632\u064A\u064A\u0646 \u0627\u0644\u0635\u0627\u0644\u0648\u0646 \u0628\u0623\u0646\u0627\u0642\u0629."
    }
  },
  {
    "id": "prod-prof-2020-2-3m",
    "slug": "profile-aluminium-led-encastrable-dore-2020-2-3-metres-prof-2020-2-3m",
    "reference": "PROF-2020-2-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profil\xE9 Aluminium LED Encastrable Dor\xE9 2020-2 (3 M\xE8tres)",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 2020-2 (3 \u0623\u0645\u062A\u0627\u0631)"
    },
    "shortDescription": {
      "fr": "Profil\xE9 LED large encastrable en aluminium dor\xE9 2020-2 (3m).",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u064A\u062F \u0639\u0631\u064A\u0636 \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 2020-2 (3 \u0623\u0645\u062A\u0627\u0631)."
    },
    "detailedDescription": {
      "fr": "Profil\xE9 encastrable large 20\xD720 mm en aluminium anodis\xE9 dor\xE9 avec ailettes et diffuseur opale pour \xE9clairage architectural puissant.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u063A\u0627\u0637\u0633 \u0639\u0631\u064A\u0636 20\xD720 \u0645\u0644\u0645 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0623\u062C\u0646\u062D\u0629 \u062A\u062B\u0628\u064A\u062A \u0648\u063A\u0637\u0627\u0621 \u0646\u0627\u0634\u0631 \u0644\u0625\u0636\u0627\u0621\u0629 \u0642\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_44.jpg",
    "galleryImages": [
      "/assets/products/img_44.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "\u0630\u0647\u0628\u064A"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "\u0627\u0644\u0645\u0642\u0627\u0633"
        },
        "value": {
          "fr": "2020 / 3M",
          "ar": "2020 / 3 \u0623\u0645\u062A\u0627\u0631"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profil\xE9 LED Encastrable Gold 2020-2 / 3M",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 2020-2 / 3M"
    },
    "seoDescription": {
      "fr": "Profil\xE9 aluminium LED encastrable dor\xE9 2020-2 barre de 3m pour faux plafond.",
      "ar": "\u0628\u0631\u0648\u0641\u064A\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 LED \u063A\u0627\u0637\u0633 \u0630\u0647\u0628\u064A 2020-2 \u0628\u0637\u0648\u0644 3 \u0623\u0645\u062A\u0627\u0631 \u0644\u0644\u0623\u0633\u0642\u0641 \u0627\u0644\u0645\u0639\u0644\u0642\u0629."
    }
  },
  {
    "id": "prod-sbt-103-bw",
    "slug": "support-spot-encastrable-triple-aluminium-noir-blanc-sbt-103-bw",
    "reference": "SBT-103-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Triple Aluminium Noir & Blanc",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0644\u0627\u062B\u064A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
    },
    "shortDescription": {
      "fr": "Support spot triple orientable en aluminium noir et blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0644\u0627\u062B\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 3 t\xEAtes orientables en aluminium finition bicolore cadre noir et int\xE9rieur blanc.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u0628\u0640 3 \u0641\u062A\u062D\u0627\u062A \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0628\u0625\u0637\u0627\u0631 \u0623\u0633\u0648\u062F \u0648\u062F\u0627\u062E\u0644 \u0623\u0628\u064A\u0636."
    },
    "image": "/assets/products/img_45.jpg",
    "galleryImages": [
      "/assets/products/img_45.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 95,
    "discountPriceMad": 115,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 T\xEAtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "25 pi\xE8ces",
          "ar": "25 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Triple Noir & Blanc SBT 103 BW",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062B\u0644\u0627\u062B\u064A \u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636 SBT 103 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable triple SBT 103 BW en aluminium bicolore pour \xE9clairage professionnel.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062B\u0644\u0627\u062B\u064A SBT 103 BW \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0644\u0648\u0646 \u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629."
    }
  },
  {
    "id": "prod-sbt-8201",
    "slug": "applique-liseuse-led-flexible-noire-4000k-sbt-8201",
    "reference": "SBT-8201",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Liseuse LED Flexible Noire 4000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0642\u0631\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A LED \u0645\u0631\u0646 \u0623\u0633\u0648\u062F 4000K"
    },
    "shortDescription": {
      "fr": "Applique liseuse LED col de cygne flexible noire lumi\xE8re neutre 4000K.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0642\u0631\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A LED \u0628\u0639\u0646\u0642 \u0645\u0631\u0646 \u0623\u0633\u0648\u062F \u0648\u0625\u0636\u0627\u0621\u0629 \u0637\u0628\u064A\u0639\u064A\u0629 4000K."
    },
    "detailedDescription": {
      "fr": "Liseuse murale LED noire avec bras flexible orientable \xE0 360\xB0 lumi\xE8re neutre 4000K et interrupteur int\xE9gr\xE9 sur la base.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0642\u0631\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A \u0623\u0633\u0648\u062F \u0628\u0630\u0631\u0627\u0639 \u0645\u0631\u0646 \u064A\u062F\u0648\u0631 360 \u062F\u0631\u062C\u0629 \u0648\u0625\u0636\u0627\u0621\u0629 4000K \u0645\u0639 \u0632\u0631 \u062A\u0634\u063A\u064A\u0644 \u0645\u062F\u0645\u062C \u0628\u0627\u0644\u0642\u0627\u0639\u062F\u0629."
    },
    "image": "/assets/products/img_46.jpg",
    "galleryImages": [
      "/assets/products/img_46.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Temp\xE9rature",
          "ar": "\u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "4000K",
          "ar": "4000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "50 pi\xE8ces",
          "ar": "50 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Liseuse LED Flexible SBT-8201 4000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0642\u0631\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A LED \u0645\u0631\u0646 SBT-8201 4000K"
    },
    "seoDescription": {
      "fr": "Applique liseuse murale flexible SBT-8201 noire 4000K id\xE9ale pour t\xEAte de lit et bureau.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0642\u0631\u0627\u0621\u0629 \u062C\u062F\u0627\u0631\u064A \u0645\u0631\u0646 SBT-8201 \u0623\u0633\u0648\u062F 4000K \u0645\u062B\u0627\u0644\u064A \u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0633\u0631\u064A\u0631 \u0648\u0627\u0644\u0645\u0643\u062A\u0628."
    }
  },
  {
    "id": "prod-6915w-bg",
    "slug": "applique-murale-lanterne-marocaine-dore-antique-6915w-bg",
    "reference": "6915W/BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Lanterne Marocaine Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0641\u0627\u0646\u0648\u0633 \u0628\u0646\u0642\u0634 \u0647\u0646\u062F\u0633\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure motif g\xE9om\xE9trique ajour\xE9 finition dor\xE9 antique.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0628\u0646\u0642\u0634 \u0647\u0646\u062F\u0633\u064A \u0645\u0641\u0631\u063A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642."
    },
    "detailedDescription": {
      "fr": "Applique murale d\xE9corative avec cage cylindrique \xE0 motifs orientaux ajour\xE9s et toit pagode finition or antique.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062A\u0632\u064A\u064A\u0646\u064A \u0628\u0642\u0641\u0635 \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0630\u0648 \u0646\u0642\u0648\u0634 \u0647\u0646\u062F\u0633\u064A\u0629 \u0645\u0641\u0631\u063A\u0629 \u0648\u0633\u0642\u0641 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642."
    },
    "image": "/assets/products/img_47.jpg",
    "galleryImages": [
      "/assets/products/img_47.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Dor\xE9 Antique",
          "ar": "\u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
        }
      },
      {
        "label": {
          "fr": "Motif",
          "ar": "\u0627\u0644\u062A\u0635\u0645\u064A\u0645"
        },
        "value": {
          "fr": "G\xE9om\xE9trique ajour\xE9",
          "ar": "\u0646\u0642\u0634 \u0647\u0646\u062F\u0633\u064A \u0645\u0641\u0631\u063A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Ajour\xE9e 6915W/BG | Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0628\u0646\u0642\u0634 \u0647\u0646\u062F\u0633\u064A 6915W/BG | \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "seoDescription": {
      "fr": "Applique murale 6915W/BG en dor\xE9 antique avec motifs g\xE9om\xE9triques ajour\xE9s pour fa\xE7ade et terrasse.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A 6915W/BG \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642 \u0648\u0646\u0642\u0648\u0634 \u0647\u0646\u062F\u0633\u064A\u0629 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0641\u0627\u062A."
    }
  },
  {
    "id": "prod-6099w-bg",
    "slug": "applique-murale-exterieure-classique-dore-antique-6099w-bg",
    "reference": "6099W/BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Ext\xE9rieure Classique Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "shortDescription": {
      "fr": "Applique murale ext\xE9rieure lanterne classique \xE0 anneaux dor\xE9 antique.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0641\u0627\u0646\u0648\u0633 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642."
    },
    "detailedDescription": {
      "fr": "Applique ext\xE9rieure \xE9l\xE9gante avec diffuseur cylindrique en verre ambr\xE9 et structure dor\xE9 antique r\xE9sistante aux intemp\xE9ries.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A \u0623\u0646\u064A\u0642 \u0628\u0632\u062C\u0627\u062C \u0623\u0633\u0637\u0648\u0627\u0646\u064A \u0648\u0647\u064A\u0643\u0644 \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062C\u0648\u064A\u0629."
    },
    "image": "/assets/products/img_49.jpg",
    "galleryImages": [
      "/assets/products/img_49.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "\u0627\u0644\u062A\u0634\u0637\u064A\u0628"
        },
        "value": {
          "fr": "Dor\xE9 Antique",
          "ar": "\u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
        }
      },
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "M\xE9tal & Verre",
          "ar": "\u0645\u0639\u062F\u0646 \u0648\u0632\u062C\u0627\u062C"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "12 pi\xE8ces",
          "ar": "12 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Classique 6099W/BG | Dor\xE9 Antique",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0643\u0644\u0627\u0633\u064A\u0643\u064A 6099W/BG | \u0630\u0647\u0628\u064A \u0639\u062A\u064A\u0642"
    },
    "seoDescription": {
      "fr": "Applique murale ext\xE9rieure 6099W/BG dor\xE9 antique solide et raffin\xE9e pour murs et entr\xE9es.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u062E\u0627\u0631\u062C\u064A 6099W/BG \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0639\u062A\u064A\u0642 \u0645\u062A\u064A\u0646 \u0648\u0623\u0646\u064A\u0642 \u0644\u0644\u0645\u062F\u0627\u062E\u0644 \u0648\u0627\u0644\u062C\u062F\u0631\u0627\u0646."
    }
  },
  {
    "id": "prod-dp-12v-3a-36w",
    "slug": "transformateur-led-slim-12v-3a-36w-dp-12v-3a-36w",
    "reference": "DP-12V-3A-36W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 3A 36W",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED \u0633\u0644\u064A\u0645 12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631 36 \u0648\u0627\u0637"
    },
    "shortDescription": {
      "fr": "Alimentation LED compacte ventil\xE9e 12V DC 3A 36W.",
      "ar": "\u0645\u062D\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A LED \u0645\u062F\u0645\u062C 12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631 36 \u0648\u0627\u0637."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-36W-12V format slim ventil\xE9 entr\xE9e 100-240V sortie 12V 3A 36W norme CE.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 \u0633\u0644\u064A\u0645 \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 DP-36W-12V \u0645\u0647\u0648\u0649 \u062F\u062E\u0644 100-240 \u0641\u0648\u0644\u062A \u0648\u062E\u0631\u062C 12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631 36 \u0648\u0627\u0637."
    },
    "image": "/assets/products/img_50.jpg",
    "galleryImages": [
      "/assets/products/img_50.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "36W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u062F\u0631\u0629"
        },
        "value": {
          "fr": "36W",
          "ar": "36 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "\u0627\u0644\u062E\u0631\u062C"
        },
        "value": {
          "fr": "12V 3A",
          "ar": "12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "\u0627\u0644\u0645\u0639\u064A\u0627\u0631"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "100 pi\xE8ces",
          "ar": "100 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 3A 36W | Best Mark",
      "ar": "\u0645\u062D\u0648\u0644 LED 12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631 36 \u0648\u0627\u0637 | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 3A 36W Best Mark fiable et ventil\xE9e pour rubans LED.",
      "ar": "\u0645\u062D\u0648\u0644 \u0637\u0627\u0642\u0629 LED 12 \u0641\u0648\u0644\u062A 3 \u0623\u0645\u0628\u064A\u0631 36 \u0648\u0627\u0637 \u0645\u0646 Best Mark \u0644\u0634\u0631\u0627\u0626\u0637 \u0627\u0644\u0644\u064A\u062F."
    }
  },
  {
    "id": "prod-20355-0-50-bk",
    "slug": "borne-exterieure-jardin-boule-0-50m-noire-20355-0-50-bk",
    "reference": "20355-0.50-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Ext\xE9rieure Jardin Boule 0.50m Noire",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 0.50 \u0645\u062A\u0631 \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Borne de jardin 50 cm m\xE2t noir et globe opalin blanc.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u0644\u0644\u062D\u062F\u064A\u0642\u0629 50 \u0633\u0645 \u0628\u0633\u0627\u0642 \u0623\u0633\u0648\u062F \u0648\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621."
    },
    "detailedDescription": {
      "fr": "Potelet d'\xE9clairage ext\xE9rieur hauteur 0.50m en m\xE9tal noir avec globe blanc opalin id\xE9al pour all\xE9es et jardins.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0628\u0627\u0631\u062A\u0641\u0627\u0639 0.50 \u0645\u062A\u0631 \u0645\u0646 \u0627\u0644\u0645\u0639\u062F\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u0645\u0639 \u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0645\u062B\u0627\u0644\u064A \u0644\u0644\u0645\u0645\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_51.jpg",
    "galleryImages": [
      "/assets/products/img_51.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 249,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.50M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639"
        },
        "value": {
          "fr": "0.50 m",
          "ar": "0.50 \u0645\u062A\u0631"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "\u0623\u0633\u0648\u062F \u0648\u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "4 pi\xE8ces",
          "ar": "4 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Boule 0.50m 20355-(0,50)-BK",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062D\u062F\u064A\u0642\u0629 0.50\u0645 20355-(0,50)-BK"
    },
    "seoDescription": {
      "fr": "Borne ext\xE9rieure de jardin 20355-(0,50)-BK noire avec globe blanc pour all\xE9es et terrasses.",
      "ar": "\u0639\u0645\u0648\u062F \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0631\u062C\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629 20355-(0,50)-BK \u0623\u0633\u0648\u062F \u0628\u0643\u0631\u0629 \u0628\u064A\u0636\u0627\u0621 \u0644\u0644\u0645\u0645\u0631\u0627\u062A."
    }
  },
  {
    "id": "prod-mx-5066-3000k-bk",
    "slug": "applique-murale-up-down-led-ip65-noire-3000k-mx-5066-3000k-bk",
    "reference": "MX-5066/3000K-BK",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Noire 3000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0623\u0633\u0648\u062F 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down noire lumi\xE8re chaude 3000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0623\u0633\u0648\u062F \u062F\u0627\u0641\u0626 3000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3\xD73W \xE9tanche IP65 finition noire diffusant un faisceau lumineux chaud 3000K vers le haut et le bas.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0642\u0648\u0629 3\xD73 \u0648\u0627\u0637 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0648\u062F \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u062F\u0627\u0641\u0626\u0629 3000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644."
    },
    "image": "/assets/products/img_52.jpg",
    "galleryImages": [
      "/assets/products/img_52.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "3\xD73W",
          "ar": "3\xD73 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K \u062F\u0627\u0641\u0626"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Noire 3000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0623\u0633\u0648\u062F 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 noire IP65 3000K pour fa\xE7ade jardin et terrasse.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0623\u0633\u0648\u062F IP65 3000K \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-20351-sn",
    "slug": "piquet-jardin-exterieur-inox-sn-20351-sn",
    "reference": "20351-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Piquet Jardin Ext\xE9rieur Inox (SN)",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u0644\u0644\u062D\u062F\u0627\u0626\u0642 \u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 (SN)"
    },
    "shortDescription": {
      "fr": "Borne piquet \xE0 planter en acier inoxydable avec lamelles anti-\xE9blouissement.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062D\u062F\u064A\u0642\u0629 \u0628\u063A\u0631\u0633 \u0623\u0631\u0636\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u062D\u062C\u0628 \u0627\u0644\u062A\u0648\u0647\u062C."
    },
    "detailedDescription": {
      "fr": "Piquet d'\xE9clairage ext\xE9rieur en inox bross\xE9 (SN) avec diffuseur \xE0 lamelles id\xE9al pour pelouses massifs et bordures.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u062E\u0627\u0631\u062C\u064A \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0627\u0644\u0645\u0635\u0642\u0648\u0644 \u0645\u0639 \u062D\u0644\u0642\u0627\u062A \u0645\u0639\u062F\u0646\u064A\u0629 \u0645\u062B\u0627\u0644\u064A \u0644\u063A\u0631\u0633\u0647 \u0641\u064A \u0627\u0644\u0639\u0634\u0628 \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    },
    "image": "/assets/products/img_53.jpg",
    "galleryImages": [
      "/assets/products/img_53.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 149,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644"
        }
      },
      {
        "label": {
          "fr": "Installation",
          "ar": "\u0627\u0644\u062A\u0631\u0643\u064A\u0628"
        },
        "value": {
          "fr": "\xC0 piquer",
          "ar": "\u063A\u0631\u0633 \u0623\u0631\u0636\u064A"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "6 pi\xE8ces",
          "ar": "6 \u0642\u0637\u0639"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Piquet Jardin Inox 20351-SN | \xC9clairage Ext\xE9rieur",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u062D\u062F\u0627\u0626\u0642 \u0633\u062A\u0627\u0646\u0644\u0633 20351-SN | \u0625\u0646\u0627\u0631\u0629 \u062E\u0627\u0631\u062C\u064A\u0629"
    },
    "seoDescription": {
      "fr": "Piquet de jardin ext\xE9rieur en inox 20351-SN r\xE9sistant aux intemp\xE9ries pour \xE9clairage paysager.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u0648\u062A\u062F \u0644\u0644\u062D\u062F\u0627\u0626\u0642 20351-SN \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062C\u0648\u064A\u0629 \u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u062D\u062F\u0627\u0626\u0642."
    }
  },
  {
    "id": "prod-qd-1-bk-pvc",
    "slug": "support-spot-encastrable-rond-profond-pvc-noir-qd-1-bk-pvc",
    "reference": "QD-1-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Profond PVC Noir",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A \u0639\u0645\u064A\u0642 PVC \u0623\u0633\u0648\u062F"
    },
    "shortDescription": {
      "fr": "Support spot rond profond anti-\xE9blouissement en PVC noir.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A \u0639\u0645\u064A\u0642 \u0645\u0627\u0646\u0639 \u0644\u0644\u062A\u0648\u0647\u062C \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC noir mat \xE0 bord arrondi profond pour un confort visuel optimal.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-1 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0627\u0644\u0645\u0637\u0641\u064A \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u064A\u0642 \u0645\u0631\u064A\u062D \u0644\u0644\u0639\u064A\u0646."
    },
    "image": "/assets/products/img_54.jpg",
    "galleryImages": [
      "/assets/products/img_54.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Mat\xE9riau",
          "ar": "\u0627\u0644\u0645\u0627\u062F\u0629"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "\u0627\u0644\u0644\u0648\u0646"
        },
        "value": {
          "fr": "Noir",
          "ar": "\u0623\u0633\u0648\u062F"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "200 pi\xE8ces",
          "ar": "200 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir QD-1 | Anti-\xC9blouissement",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u062F\u0627\u0626\u0631\u064A PVC \u0623\u0633\u0648\u062F QD-1 | \u0645\u0627\u0646\u0639 \u0644\u0644\u062A\u0648\u0647\u062C"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC noir design profond anti-\xE9blouissement \xE0 petit prix.",
      "ar": "\u0647\u064A\u0643\u0644 \u0633\u0628\u0648\u062A \u063A\u0627\u0637\u0633 \u062F\u0627\u0626\u0631\u064A QD-1 \u0645\u0646 \u0627\u0644\u0640 PVC \u0627\u0644\u0623\u0633\u0648\u062F \u0628\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u064A\u0642 \u0645\u0627\u0646\u0639 \u0644\u0644\u062A\u0648\u0647\u062C \u0648\u062B\u0645\u0646 \u0645\u0646\u0627\u0633\u0628."
    }
  },
  {
    "id": "prod-mx-5066-6000k-wh",
    "slug": "applique-murale-up-down-led-ip65-blanche-6000k-mx-5066-6000k-wh",
    "reference": "MX-5066/6000K-WH",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Blanche 6000K",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0645\u0632\u062F\u0648\u062C \u0627\u0644\u0625\u0636\u0627\u0621\u0629 LED IP65 \u0623\u0628\u064A\u0636 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down blanche lumi\xE8re froide 6000K IP65.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0628\u0625\u0636\u0627\u0621\u0629 \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644 \u0623\u0628\u064A\u0636 \u0628\u0627\u0631\u062F 6000K \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3\xD73W \xE9tanche IP65 finition blanche diffusant un faisceau lumineux blanc froid 6000K haut et bas.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0628\u0642\u0648\u0629 3\xD73 \u0648\u0627\u0637 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621 IP65 \u0628\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0628\u064A\u0636 \u064A\u0648\u0632\u0639 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u0636\u0627\u0621 \u0646\u0642\u064A\u0629 6000K \u0644\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644."
    },
    "image": "/assets/products/img_55.jpg",
    "galleryImages": [
      "/assets/products/img_55.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pi\xE8ce",
      "ar": "\u0642\u0637\u0639\u0629"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Blanc"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "\u0627\u0644\u0642\u0648\u0629"
        },
        "value": {
          "fr": "3\xD73W",
          "ar": "3\xD73 \u0648\u0627\u0637"
        }
      },
      {
        "label": {
          "fr": "Couleur lumi\xE8re",
          "ar": "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K \u0623\u0628\u064A\u0636"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "\u0627\u0644\u062A\u0639\u0628\u0626\u0629"
        },
        "value": {
          "fr": "20 pi\xE8ces",
          "ar": "20 \u0642\u0637\u0639\u0629"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Blanche 6000K MX-5066",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A LED \u0645\u0632\u062F\u0648\u062C \u0623\u0628\u064A\u0636 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 blanche IP65 6000K pour int\xE9rieur et ext\xE9rieur.",
      "ar": "\u0645\u0635\u0628\u0627\u062D \u062C\u062F\u0627\u0631\u064A \u0639\u0635\u0631\u064A \u0645\u0646 Best Mark \u0645\u0648\u062F\u064A\u0644 MX-5066 \u0623\u0628\u064A\u0636 IP65 6000K \u0644\u0644\u062F\u0627\u062E\u0644 \u0648\u0627\u0644\u062E\u0627\u0631\u062C."
    }
  }
];
var SEED_HOMEPAGE_SECTIONS = [
  {
    id: "hero",
    sectionKey: "hero",
    displayOrder: 1,
    visible: true,
    bgImage: HERO_IMAGE,
    eyebrowFr: "\xC9quipements \xC9lectriques \u2022 \xC9clairage Public \u2022 Solutions Domotiques",
    eyebrowAr: "\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u2022 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u2022 \u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629",
    titleFr: "Votre partenaire de confiance en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques",
    titleAr: "\u0634\u0631\u064A\u0643\u0643\u0645 \u0627\u0644\u0645\u0648\u062B\u0648\u0642 \u0641\u064A \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique)",
    subtitleFr: "D\xE9couvrez une large gamme de produits de qualit\xE9 pour r\xE9pondre aux besoins des professionnels et des particuliers.",
    subtitleAr: "\u0627\u0643\u062A\u0634\u0641\u0648\u0627 \u0645\u062C\u0645\u0648\u0639\u0629 \u0648\u0627\u0633\u0639\u0629 \u0645\u0646 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u062C\u0648\u062F\u0629 \u0644\u062A\u0644\u0628\u064A\u0629 \u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0627\u0644\u0645\u0647\u0646\u064A\u064A\u0646 \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062F.",
    primaryBtnLabelFr: "D\xE9couvrir nos produits",
    primaryBtnLabelAr: "\u0627\u0643\u062A\u0634\u0641 \u0645\u0646\u062A\u062C\u0627\u062A\u0646\u0627",
    primaryBtnLink: "/products",
    secondaryBtnLabelFr: "Voir le panier",
    secondaryBtnLabelAr: "\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629",
    secondaryBtnLink: "quote_drawer"
  },
  {
    id: "categories",
    sectionKey: "categories",
    displayOrder: 2,
    visible: true,
    eyebrowFr: "Gammes de produits",
    eyebrowAr: "\u062A\u0634\u0643\u064A\u0644\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
    titleFr: "Nos sp\xE9cialit\xE9s pour tous vos projets",
    titleAr: "\u062A\u062E\u0635\u0635\u0627\u062A\u0646\u0627 \u0644\u062C\u0645\u064A\u0639 \u0645\u0634\u0627\u0631\u064A\u0639\u0643\u0645",
    subtitleFr: "\xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques pour b\xE2timents, chantiers et espaces r\xE9sidentiels.",
    subtitleAr: "\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique) \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0634 \u0648\u0627\u0644\u0645\u0628\u0627\u0646\u064A.",
    featuredCategoryIds: []
  },
  {
    id: "why_us",
    sectionKey: "why_us",
    displayOrder: 3,
    visible: true,
    eyebrowFr: "Engagements qualit\xE9",
    eyebrowAr: "\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u062C\u0648\u062F\u0629",
    titleFr: "Pourquoi choisir notre entreprise ?",
    titleAr: "\u0644\u0645\u0627\u0630\u0627 \u062A\u062E\u062A\u0627\u0631\u0648\u0646 \u0634\u0631\u0643\u062A\u0646\u0627\u061F"
  },
  {
    id: "featured_products",
    sectionKey: "featured_products",
    displayOrder: 4,
    visible: true,
    eyebrowFr: "S\xE9lection d\xE9monstrative",
    eyebrowAr: "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0646\u0645\u0648\u0630\u062C\u064A\u0629",
    titleFr: "Produits phares du catalogue",
    titleAr: "\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C",
    subtitleFr: "Contenu de d\xE9monstration : les r\xE9f\xE9rences, variantes et visuels ci-dessous illustrent la structure du catalogue en attendant l\u2019importation de vos fiches r\xE9elles.",
    subtitleAr: "\u0645\u062D\u062A\u0648\u0649 \u062A\u062C\u0631\u064A\u0628\u064A: \u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0648\u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0623\u062F\u0646\u0627\u0647 \u062A\u0645\u062B\u0644 \u0628\u0646\u064A\u0629 \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C \u0641\u064A \u0627\u0646\u062A\u0638\u0627\u0631 \u0625\u062F\u0631\u0627\u062C \u0645\u0646\u062A\u062C\u0627\u062A\u0643\u0645 \u0627\u0644\u0641\u0639\u0644\u064A\u0629.",
    featuredProductIds: ["prod-1", "prod-2", "prod-3", "prod-9", "prod-11", "prod-13"]
  },
  {
    id: "promo_banner",
    sectionKey: "promo_banner",
    displayOrder: 5,
    visible: false,
    eyebrowFr: "Offre Sp\xE9ciale Chantiers & Entreprises",
    eyebrowAr: "\u0639\u0631\u0636 \u062E\u0627\u0635 \u0644\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639",
    titleFr: "Tarifs d\xE9gressifs en MAD sur commandes group\xE9es",
    titleAr: "\u0623\u0633\u0639\u0627\u0631 \u062A\u0641\u0636\u064A\u0644\u064A\u0629 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0627\u0644\u0645\u063A\u0631\u0628\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0628\u0627\u0644\u062C\u0645\u0644\u0629",
    subtitleFr: "Pr\xE9parez votre liste de devis en ligne et recevez une offre chiffr\xE9e sous 24h ouvr\xE9es.",
    subtitleAr: "\u0623\u0639\u062F\u0648\u0627 \u0642\u0627\u0626\u0645\u0629 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631 \u0639\u0628\u0631 \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u062D\u0635\u0644\u0648\u0627 \u0639\u0644\u0649 \u062A\u0633\u0639\u064A\u0631 \u062F\u0642\u064A\u0642 \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629.",
    primaryBtnLabelFr: "Demander un devis",
    primaryBtnLabelAr: "\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631",
    primaryBtnLink: "/products"
  },
  {
    id: "about_preview",
    sectionKey: "about_preview",
    displayOrder: 6,
    visible: true,
    bgImage: ABOUT_WAREHOUSE_IMAGE,
    eyebrowFr: "\xC0 propos de nous",
    eyebrowAr: "\u0646\u0628\u0630\u0629 \u0639\u0646\u0627",
    titleFr: "Un partenaire fiable pour les professionnels et les particuliers au Maroc",
    titleAr: "\u0645\u0648\u0631\u062F \u0645\u0647\u0646\u064A \u0645\u0648\u062B\u0648\u0642 \u0644\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628",
    bodyFr: "Nous accompagnons les entreprises, installateurs \xE9lectriciens, architectes et particuliers dans l\u2019approvisionnement en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques. Notre priorit\xE9 repose sur la clart\xE9 de l\u2019offre, la disponibilit\xE9 des gammes essentielles et la r\xE9activit\xE9 sur chaque demande de devis.",
    bodyAr: "\u0646\u0648\u0627\u0643\u0628 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0644\u0627\u062A \u0648\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u064A\u0646 \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062F \u0641\u064A \u0627\u0644\u062A\u0632\u0648\u062F \u0628\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique). \u0646\u0631\u0643\u0632 \u0639\u0644\u0649 \u0648\u0636\u0648\u062D \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u062A\u0648\u0641\u0631 \u0627\u0644\u0641\u0626\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0648\u0633\u0631\u0639\u0629 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0644\u0643\u0644 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631.",
    primaryBtnLabelFr: "D\xE9couvrir notre entreprise",
    primaryBtnLabelAr: "\u062A\u0639\u0631\u0641\u0648\u0627 \u0639\u0644\u0649 \u0634\u0631\u0643\u062A\u0646\u0627",
    primaryBtnLink: "/about"
  },
  {
    id: "cta_banner",
    sectionKey: "cta_banner",
    displayOrder: 7,
    visible: true,
    titleFr: "Besoin d\u2019un produit ou d\u2019un devis ? Contactez notre \xE9quipe d\xE8s aujourd\u2019hui.",
    titleAr: "\u0647\u0644 \u062A\u0628\u062D\u062B\u0648\u0646 \u0639\u0646 \u0645\u0646\u062A\u062C \u0645\u0639\u064A\u0646 \u0623\u0648 \u062A\u0631\u063A\u0628\u0648\u0646 \u0641\u064A \u0627\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u0633\u0639\u0631\u061F \u062A\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639\u0646\u0627 \u0627\u0644\u064A\u0648\u0645.",
    subtitleFr: "Transmettez vos r\xE9f\xE9rences par formulaire ou discutez directement avec un conseiller sur WhatsApp.",
    subtitleAr: "\u0623\u0631\u0633\u0644\u0648\u0627 \u0645\u0631\u0627\u062C\u0639\u0643\u0645 \u0639\u0628\u0631 \u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0637\u0644\u0628 \u0623\u0648 \u062A\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0639 \u0641\u0631\u064A\u0642\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.",
    primaryBtnLabelFr: "Contacter notre \xE9quipe",
    primaryBtnLabelAr: "\u062A\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639 \u0641\u0631\u064A\u0642\u0646\u0627",
    primaryBtnLink: "/contact",
    secondaryBtnLabelFr: "Discuter sur WhatsApp",
    secondaryBtnLabelAr: "\u062A\u0648\u0627\u0635\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628"
  }
];
var SEED_WEBSITE_CONTENT = [
  {
    id: "about_us",
    contentKey: "about_us",
    titleFr: "\xC0 propos de STE SAM RISE",
    titleAr: "\u0645\u0646 \u0646\u062D\u0646 \u2014 \u0634\u0631\u0643\u0629 STE SAM RISE",
    subtitleFr: "Votre sp\xE9cialiste au Maroc en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
    subtitleAr: "\u0634\u0631\u064A\u0643\u0643\u0645 \u0627\u0644\u0645\u062A\u062E\u0635\u0635 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 \u0644\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique).",
    bodyFr: "STE SAM RISE est structur\xE9e pour r\xE9pondre aux besoins quotidiens d\u2019approvisionnement en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques. Que vous g\xE9riez un chantier, un projet d\u2019infrastructure ou des travaux r\xE9sidentiels, nous centralisons les gammes essentielles dans un parcours clair et professionnel.",
    bodyAr: "\u062A\u0623\u0633\u0633\u062A \u0634\u0631\u0643\u0629 STE SAM RISE \u0644\u062A\u0644\u0628\u064A\u0629 \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0632\u0648\u062F \u0627\u0644\u064A\u0648\u0645\u064A \u0628\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique). \u0633\u0648\u0627\u0621 \u0643\u0646\u062A\u0645 \u062A\u062F\u064A\u0631\u0648\u0646 \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0639\u0645\u0648\u0645\u064A\u0627\u064B \u0623\u0648 \u0648\u0631\u0634 \u0628\u0646\u0627\u0621 \u0623\u0648 \u0645\u0634\u0631\u0648\u0639\u0627\u064B \u0633\u0643\u0646\u064A\u0627\u064B\u060C \u0646\u0648\u0641\u0631 \u0644\u0643\u0645 \u062A\u0634\u0643\u064A\u0644\u0629 \u0645\u0646\u0638\u0645\u0629 \u0636\u0645\u0646 \u0648\u0627\u062C\u0647\u0629 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629 \u0648\u0627\u0636\u062D\u0629.",
    missionTitleFr: "Notre mission",
    missionTitleAr: "\u0631\u0633\u0627\u0644\u062A\u0646\u0627",
    missionBodyFr: "Simplifier l\u2019acc\xE8s aux \xE9quipements \xE9lectriques, \xE0 l\u2019\xE9clairage public et aux solutions domotiques fiables au Maroc, gr\xE2ce \xE0 une information produit structur\xE9e, une \xE9coute technique attentive et des devis \xE9tablis avec transparence.",
    missionBodyAr: "\u062A\u064A\u0633\u064A\u0631 \u0627\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u062D\u0644\u0648\u0644 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0630\u0643\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0648\u0642\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 \u0645\u0646 \u062E\u0644\u0627\u0644 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u062A\u0642\u0646\u064A\u0629 \u062F\u0642\u064A\u0642\u0629 \u0648\u062E\u062F\u0645\u0629 \u0645\u0631\u0627\u0641\u0642\u0629 \u0633\u0631\u064A\u0639\u0629 \u0648\u0639\u0631\u0648\u0636 \u0623\u0633\u0639\u0627\u0631 \u0634\u0641\u0627\u0641\u0629.",
    visionTitleFr: "Notre vision",
    visionTitleAr: "\u0631\u0624\u064A\u062A\u0646\u0627",
    visionBodyFr: "Devenir une r\xE9f\xE9rence de confiance pour l\u2019approvisionnement B2B et particulier en r\xE9unissant sous une m\xEAme enseigne \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
    visionBodyAr: "\u0623\u0646 \u0646\u0643\u0648\u0646 \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0623\u0648\u0644 \u0644\u062B\u0642\u0629 \u0627\u0644\u0645\u0647\u0646\u064A\u064A\u0646 \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062F \u0639\u0628\u0631 \u0627\u0644\u062C\u0645\u0639 \u062A\u062D\u062A \u0633\u0642\u0641 \u0648\u0627\u062D\u062F \u0628\u064A\u0646 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique)."
  },
  {
    id: "company_values",
    contentKey: "company_values",
    titleFr: "Nos valeurs",
    titleAr: "\u0642\u064A\u0645\u0646\u0627",
    items: [
      {
        id: "val-1",
        titleFr: "Fiabilit\xE9 technique",
        titleAr: "\u0627\u0644\u0645\u0648\u062B\u0648\u0642\u064A\u0629 \u0627\u0644\u0641\u0646\u064A\u0629",
        descriptionFr: "Priorit\xE9 \xE0 la conformit\xE9 d\u2019usage et \xE0 la durabilit\xE9 des mat\xE9riaux propos\xE9s sur chaque poste.",
        descriptionAr: "\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645 \u0628\u062C\u0648\u062F\u0629 \u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0648\u0645\u0644\u0627\u0621\u0645\u062A\u0647\u0627 \u0627\u0644\u0641\u0639\u0644\u064A\u0629 \u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629."
      },
      {
        id: "val-2",
        titleFr: "Clart\xE9 & transparence",
        titleAr: "\u0627\u0644\u0648\u0636\u0648\u062D \u0648\u0627\u0644\u0634\u0641\u0627\u0641\u064A\u0629",
        descriptionFr: "Des fiches structur\xE9es et des offres chiffr\xE9es sur mesure sans promesses artificielles.",
        descriptionAr: "\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646\u0638\u0645\u0629 \u0648\u0639\u0631\u0648\u0636 \u0623\u0633\u0639\u0627\u0631 \u0645\u062E\u0635\u0635\u0629 \u062F\u0648\u0646 \u0645\u0628\u0627\u0644\u063A\u0629 \u0623\u0648 \u0648\u0639\u0648\u062F \u063A\u064A\u0631 \u062F\u0642\u064A\u0642\u0629."
      },
      {
        id: "val-3",
        titleFr: "R\xE9activit\xE9 commerciale",
        titleAr: "\u0633\u0631\u0639\u0629 \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629",
        descriptionFr: "Traitement rapide des demandes de devis pour limiter les arr\xEAts sur vos chantiers.",
        descriptionAr: "\u0645\u0639\u0627\u0644\u062C\u0629 \u0633\u0631\u064A\u0639\u0629 \u0644\u0637\u0644\u0628\u0627\u062A \u0639\u0631\u0648\u0636 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0644\u062F\u0639\u0645 \u0627\u0633\u062A\u0645\u0631\u0627\u0631\u064A\u0629 \u0623\u0639\u0645\u0627\u0644\u0643\u0645 \u0648\u0645\u0634\u0627\u0631\u064A\u0639\u0643\u0645."
      },
      {
        id: "val-4",
        titleFr: "Proximit\xE9 client",
        titleAr: "\u062E\u062F\u0645\u0629 \u0645\u062A\u0645\u062D\u0648\u0631\u0629 \u062D\u0648\u0644 \u0627\u0644\u0639\u0645\u064A\u0644",
        descriptionFr: "Un accompagnement humain adapt\xE9 aussi bien aux acheteurs industriels qu\u2019aux particuliers.",
        descriptionAr: "\u0645\u0631\u0627\u0641\u0642\u0629 \u0639\u0645\u0644\u064A\u0629 \u062A\u0646\u0627\u0633\u0628 \u0641\u0631\u0642 \u0627\u0644\u0645\u0634\u062A\u0631\u064A\u0627\u062A \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u064A\u064A\u0646 \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062F \u0639\u0644\u0649 \u062D\u062F \u0633\u0648\u0627\u0621."
      }
    ]
  },
  {
    id: "services",
    contentKey: "services",
    titleFr: "Nos engagements & services",
    titleAr: "\u062E\u062F\u0645\u0627\u062A\u0646\u0627 \u0648\u0627\u0644\u062A\u0632\u0627\u0645\u0627\u062A\u0646\u0627",
    bodyFr: "Chaque commande ou demande de devis fait l\u2019objet d\u2019une v\xE9rification attentive des r\xE9f\xE9rences, diam\xE8tres, calibres ou sections demand\xE9s afin de vous orienter vers des produits pleinement adapt\xE9s \xE0 votre installation.",
    bodyAr: "\u064A\u062E\u0636\u0639 \u0643\u0644 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0623\u0648 \u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0642\u064A\u0642\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639 \u0648\u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u0627\u0644\u0642\u062F\u0631\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u0644\u0636\u0645\u0627\u0646 \u062A\u0648\u062C\u064A\u0647\u0643\u0645 \u0646\u062D\u0648 \u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0623\u0646\u0633\u0628 \u0644\u0645\u0634\u0627\u0631\u064A\u0639\u0643\u0645.",
    items: [
      {
        id: "srv-1",
        titleFr: "Qualit\xE9 des produits",
        titleAr: "\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
        descriptionFr: "S\xE9lection rigoureuse d\u2019\xE9quipements \xE9lectriques, d\u2019\xE9clairage public et de solutions domotiques conformes aux exigences des projets modernes.",
        descriptionAr: "\u0627\u0646\u062A\u0642\u0627\u0621 \u062F\u0642\u064A\u0642 \u0644\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u062D\u0644\u0648\u0644 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0630\u0643\u064A\u0629 \u0628\u0645\u0627 \u064A\u0644\u0627\u0626\u0645 \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u062D\u062F\u064A\u062B\u0629."
      },
      {
        id: "srv-2",
        titleFr: "Large choix de r\xE9f\xE9rences",
        titleAr: "\u062A\u0646\u0648\u0639 \u0643\u0628\u064A\u0631 \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
        descriptionFr: "Des solutions compl\xE9mentaires r\xE9unies au m\xEAme endroit : \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
        descriptionAr: "\u062D\u0644\u0648\u0644 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F: \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629\u060C \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique)."
      },
      {
        id: "srv-3",
        titleFr: "Prix comp\xE9titifs",
        titleAr: "\u0623\u0633\u0639\u0627\u0631 \u062A\u0646\u0627\u0641\u0633\u064A\u0629",
        descriptionFr: "Offres \xE9tudi\xE9es sur devis pour les entreprises du b\xE2timent, industriels, \xE9lectriciens et particuliers.",
        descriptionAr: "\u0639\u0631\u0648\u0636 \u0645\u062F\u0631\u0648\u0633\u0629 \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628 \u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0627\u0644\u0645\u0635\u0627\u0646\u0639 \u0648\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u064A\u0646 \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062F."
      },
      {
        id: "srv-4",
        titleFr: "Service client professionnel",
        titleAr: "\u062E\u062F\u0645\u0629 \u0639\u0645\u0644\u0627\u0621 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629",
        descriptionFr: "Conseil r\xE9actif par t\xE9l\xE9phone, formulaire ou WhatsApp pour identifier la r\xE9f\xE9rence exacte adapt\xE9e \xE0 votre besoin.",
        descriptionAr: "\u062A\u0648\u062C\u064A\u0647 \u062A\u0642\u0646\u064A \u0633\u0631\u064A\u0639 \u0639\u0628\u0631 \u0627\u0644\u0647\u0627\u062A\u0641 \u0623\u0648 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0623\u0648 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0628\u062F\u0642\u0629."
      }
    ]
  },
  {
    id: "contact_page",
    contentKey: "contact_page",
    titleFr: "Contactez notre \xE9quipe",
    titleAr: "\u0627\u062A\u0635\u0644\u0648\u0627 \u0628\u0641\u0631\u064A\u0642\u0646\u0627",
    subtitleFr: "Une question sur une r\xE9f\xE9rence, un besoin en volume ou une demande de devis ? Remplissez le formulaire ci-dessous ou utilisez nos coordonn\xE9es directes.",
    subtitleAr: "\u0647\u0644 \u0644\u062F\u064A\u0643\u0645 \u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u062D\u0648\u0644 \u0645\u0631\u062C\u0639 \u0645\u0639\u064A\u0646 \u0623\u0648 \u062D\u0627\u062C\u0629 \u0644\u0643\u0645\u064A\u0627\u062A \u0645\u0647\u0646\u064A\u0629 \u0623\u0648 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631\u061F \u0639\u0628\u0626\u0648\u0627 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0623\u062F\u0646\u0627\u0647 \u0623\u0648 \u062A\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629."
  },
  {
    id: "footer_nav",
    contentKey: "footer_nav",
    titleFr: "Site vitrine et catalogue B2B/B2C configurable.",
    titleAr: "\u0645\u0648\u0642\u0639 \u0634\u0631\u0643\u0629 \u0648\u0643\u062A\u0627\u0644\u0648\u062C \u0645\u0646\u062A\u062C\u0627\u062A \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062E\u0635\u064A\u0635.",
    bodyFr: "Tous droits r\xE9serv\xE9s.",
    bodyAr: "\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.",
    items: [
      { id: "home", titleFr: "Accueil", titleAr: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", descriptionFr: "/", descriptionAr: "/" },
      { id: "about", titleFr: "\xC0 propos", titleAr: "\u0645\u0646 \u0646\u062D\u0646", descriptionFr: "/about", descriptionAr: "/about" },
      { id: "products", titleFr: "Produits", titleAr: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", descriptionFr: "/products", descriptionAr: "/products" },
      { id: "categories", titleFr: "Cat\xE9gories", titleAr: "\u0627\u0644\u0641\u0626\u0627\u062A", descriptionFr: "/categories", descriptionAr: "/categories" },
      { id: "brands", titleFr: "Marques", titleAr: "\u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629", descriptionFr: "/brands", descriptionAr: "/brands" },
      { id: "contact", titleFr: "Contact", titleAr: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627", descriptionFr: "/contact", descriptionAr: "/contact" }
    ]
  }
];
var SEED_COMPANY_SETTINGS = {
  id: "main",
  companyNameFr: "STE SAM RISE",
  companyNameAr: "\u0634\u0631\u0643\u0629 STE SAM RISE",
  logoUrl: DEFAULT_LOGO_URL,
  shortDescriptorFr: "\xC9quipements \xC9lectriques \u2022 \xC9clairage Public \u2022 Solutions Domotiques au Maroc.",
  shortDescriptorAr: "\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u2022 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u2022 \u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique) \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628.",
  phone: "+212 6 61 85 59 18",
  whatsapp: "212661855918",
  email: "contact@stesamgold.example",
  addressFr: "Marrakech, Maroc",
  addressAr: "\u0645\u0631\u0627\u0643\u0634\u060C \u0627\u0644\u0645\u063A\u0631\u0628",
  cityFr: "Marrakech",
  cityAr: "\u0645\u0631\u0627\u0643\u0634",
  countryFr: "Maroc",
  countryAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
  googleMapsUrl: "https://maps.google.com/?q=33.5731,-7.5898",
  mapLat: "33.5731\xB0 N",
  mapLng: "7.5898\xB0 W",
  facebookUrl: "",
  instagramUrl: "",
  linkedinUrl: "",
  businessHoursFr: "Lundi \u2013 Vendredi : 08h30 \u2013 18h00 \xB7 Samedi : 08h30 \u2013 13h00",
  businessHoursAr: "\u0627\u0644\u0625\u062B\u0646\u064A\u0646 \u2013 \u0627\u0644\u062C\u0645\u0639\u0629: 08:30 \u2013 18:00 \xB7 \u0627\u0644\u0633\u0628\u062A: 08:30 \u2013 13:00",
  currency: "MAD",
  defaultLanguage: "fr",
  showPrices: true,
  enableQuoteCart: true,
  maintenanceMode: false
};
var SEED_SEO_SETTINGS = [
  {
    id: "home",
    pageKey: "home",
    titleFr: "STE SAM RISE \u2013 \xC9quipements \xC9lectriques \u2022 \xC9clairage Public \u2022 Solutions Domotiques",
    titleAr: "\u0634\u0631\u0643\u0629 STE SAM RISE \u2013 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u2022 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u2022 \u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629",
    descriptionFr: "Fournisseur professionnel au Maroc : \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques. Demandez votre devis.",
    descriptionAr: "\u0645\u0648\u0631\u062F \u0645\u0647\u0646\u064A \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628: \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique). \u0627\u0637\u0644\u0628\u0648\u0627 \u0639\u0631\u0636 \u0633\u0639\u0631.",
    ogTitleFr: "STE SAM RISE \u2013 \xC9quipements \xC9lectriques \u2022 \xC9clairage Public \u2022 Solutions Domotiques",
    ogTitleAr: "\u0634\u0631\u0643\u0629 STE SAM RISE \u2013 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u2022 \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u2022 \u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629",
    ogDescriptionFr: "\xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques au Maroc.",
    ogDescriptionAr: "\u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628.",
    ogImage: HERO_IMAGE
  },
  {
    id: "about",
    pageKey: "about",
    titleFr: "\xC0 propos \u2013 STE SAM RISE | \xC9quipements \xC9lectriques & \xC9clairage Public",
    titleAr: "\u0645\u0646 \u0646\u062D\u0646 \u2013 \u0634\u0631\u0643\u0629 STE SAM RISE | \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629",
    descriptionFr: "D\xE9couvrez notre entreprise, notre mission, nos valeurs et notre expertise en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques au Maroc.",
    descriptionAr: "\u062A\u0639\u0631\u0641\u0648\u0627 \u0639\u0644\u0649 \u0631\u0633\u0627\u0644\u062A\u0646\u0627 \u0648\u0631\u0624\u064A\u062A\u0646\u0627 \u0648\u062E\u062F\u0645\u0627\u062A\u0646\u0627 \u0641\u064A \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 \u0628\u0627\u0644\u0645\u063A\u0631\u0628.",
    ogTitleFr: "\xC0 propos de STE SAM RISE",
    ogTitleAr: "\u0645\u0646 \u0646\u062D\u0646 \u2014 \u0634\u0631\u0643\u0629 STE SAM RISE",
    ogDescriptionFr: "Sp\xE9cialiste en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques au Maroc.",
    ogDescriptionAr: "\u0645\u062A\u062E\u0635\u0635\u0648\u0646 \u0641\u064A \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 \u0628\u0627\u0644\u0645\u063A\u0631\u0628.",
    ogImage: ABOUT_WAREHOUSE_IMAGE
  },
  {
    id: "products",
    pageKey: "products",
    titleFr: "Catalogue Produits \u2013 STE SAM RISE | \xC9quipements \xC9lectriques & \xC9clairage",
    titleAr: "\u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u2013 \u0634\u0631\u0643\u0629 STE SAM RISE | \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629",
    descriptionFr: "Parcourez notre catalogue d\u2019\xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques au Maroc.",
    descriptionAr: "\u062A\u0635\u0641\u062D\u0648\u0627 \u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 \u0648\u0627\u0637\u0644\u0628\u0648\u0627 \u0639\u0631\u0636 \u0633\u0639\u0631.",
    ogTitleFr: "Catalogue Produits STE SAM RISE",
    ogTitleAr: "\u0643\u062A\u0627\u0644\u0648\u062C \u0645\u0646\u062A\u062C\u0627\u062A STE SAM RISE",
    ogDescriptionFr: "Catalogue complet avec prix en MAD et demande de devis en ligne.",
    ogDescriptionAr: "\u0643\u062A\u0627\u0644\u0648\u062C \u0645\u062A\u0643\u0627\u0645\u0644 \u0628\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0627\u0644\u0645\u063A\u0631\u0628\u064A \u0648\u0637\u0644\u0628 \u0639\u0631\u0648\u0636 \u0627\u0644\u0623\u0633\u0639\u0627\u0631.",
    ogImage: IMG_PENDANT_LAMP
  },
  {
    id: "categories",
    pageKey: "categories",
    titleFr: "Cat\xE9gories \u2013 STE SAM RISE | \xC9quipements \xC9lectriques & Domotique",
    titleAr: "\u0641\u0626\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u2013 \u0634\u0631\u0643\u0629 STE SAM RISE | \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629",
    descriptionFr: "Toutes nos gammes : \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
    descriptionAr: "\u062C\u0645\u064A\u0639 \u0627\u0644\u0641\u0626\u0627\u062A: \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629 (Domotique).",
    ogTitleFr: "Cat\xE9gories STE SAM RISE",
    ogTitleAr: "\u0641\u0626\u0627\u062A STE SAM RISE",
    ogDescriptionFr: "Explorez nos familles de produits techniques.",
    ogDescriptionAr: "\u0627\u0643\u062A\u0634\u0641\u0648\u0627 \u062C\u0645\u064A\u0639 \u0641\u0626\u0627\u062A \u0645\u0646\u062A\u062C\u0627\u062A\u0646\u0627 \u0627\u0644\u062A\u0642\u0646\u064A\u0629.",
    ogImage: IMG_CABLES_BREAKERS
  },
  {
    id: "brands",
    pageKey: "brands",
    titleFr: "Marques Partenaires \u2013 STE SAM RISE Maroc",
    titleAr: "\u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0634\u0631\u0643\u0627\u0621 \u2013 \u0634\u0631\u0643\u0629 STE SAM RISE",
    descriptionFr: "D\xE9couvrez nos partenaires sp\xE9cialis\xE9s en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
    descriptionAr: "\u0634\u0631\u0643\u0627\u0624\u0646\u0627 \u0641\u064A \u0645\u062C\u0627\u0644 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629.",
    ogTitleFr: "Marques & Partenaires STE SAM RISE",
    ogTitleAr: "\u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 STE SAM RISE",
    ogDescriptionFr: "R\xE9seau de fabricants et partenaires sp\xE9cialis\xE9s.",
    ogDescriptionAr: "\u0634\u0628\u0643\u0629 \u0627\u0644\u0645\u0648\u0631\u062F\u064A\u0646 \u0648\u0627\u0644\u0634\u0631\u0643\u0627\u0621.",
    ogImage: DEFAULT_LOGO_URL
  },
  {
    id: "contact",
    pageKey: "contact",
    titleFr: "Contact & Devis \u2013 STE SAM RISE Maroc",
    titleAr: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627 \u2013 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 | \u0634\u0631\u0643\u0629 STE SAM RISE",
    descriptionFr: "Contactez notre \xE9quipe commerciale par formulaire, t\xE9l\xE9phone ou WhatsApp pour tout devis en \xC9quipements \xC9lectriques, \xC9clairage Public et Solutions Domotiques.",
    descriptionAr: "\u062A\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0627\u0644\u0647\u0627\u062A\u0641 \u0623\u0648 \u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648 \u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0641\u064A \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u060C \u0627\u0644\u0625\u0646\u0627\u0631\u0629 \u0627\u0644\u0639\u0645\u0648\u0645\u064A\u0629 \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0630\u0643\u064A\u0629.",
    ogTitleFr: "Contact STE SAM RISE",
    ogTitleAr: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0634\u0631\u0643\u0629 STE SAM RISE",
    ogDescriptionFr: "Service commercial et technique au Maroc.",
    ogDescriptionAr: "\u062E\u062F\u0645\u0629 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0648\u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0642\u0646\u064A\u0629 \u0628\u0627\u0644\u0645\u063A\u0631\u0628.",
    ogImage: DEFAULT_LOGO_URL
  }
];
var SEED_MEDIA_ASSETS = [
  {
    id: "media-logo",
    url: DEFAULT_LOGO_URL,
    fileName: "Navy_Gold_Industrial_Power_Logo.png",
    folder: "general",
    mimeType: "image/png",
    sizeBytes: 128e3,
    uploadedBy: "system"
  },
  {
    id: "media-hero",
    url: HERO_IMAGE,
    fileName: "hero_industrial_supplies.jpg",
    folder: "homepage",
    mimeType: "image/jpeg",
    sizeBytes: 245e3,
    uploadedBy: "system"
  },
  {
    id: "media-about",
    url: ABOUT_WAREHOUSE_IMAGE,
    fileName: "about_industrial_warehouse.jpg",
    folder: "homepage",
    mimeType: "image/jpeg",
    sizeBytes: 215e3,
    uploadedBy: "system"
  },
  {
    id: "media-pendant",
    url: IMG_PENDANT_LAMP,
    fileName: "product_modern_pendant_lamp.jpg",
    folder: "products",
    mimeType: "image/jpeg",
    sizeBytes: 184e3,
    uploadedBy: "system"
  },
  {
    id: "media-wall-lamp",
    url: IMG_WALL_LAMP,
    fileName: "product_modern_wall_lamp.jpg",
    folder: "products",
    mimeType: "image/jpeg",
    sizeBytes: 172e3,
    uploadedBy: "system"
  },
  {
    id: "media-table-lamp",
    url: IMG_TABLE_LAMP,
    fileName: "product_modern_table_lamp.jpg",
    folder: "products",
    mimeType: "image/jpeg",
    sizeBytes: 169e3,
    uploadedBy: "system"
  },
  {
    id: "media-cables",
    url: IMG_CABLES_BREAKERS,
    fileName: "cat_electrical_cables_breakers.jpg",
    folder: "categories",
    mimeType: "image/jpeg",
    sizeBytes: 196e3,
    uploadedBy: "system"
  },
  {
    id: "media-switches",
    url: IMG_SWITCHES_LED,
    fileName: "cat_switches_led_lighting.jpg",
    folder: "categories",
    mimeType: "image/jpeg",
    sizeBytes: 188e3,
    uploadedBy: "system"
  },
  {
    id: "media-bolts",
    url: IMG_BOLTS_SCREWS,
    fileName: "cat_bolts_screws_nuts.jpg",
    folder: "categories",
    mimeType: "image/jpeg",
    sizeBytes: 204e3,
    uploadedBy: "system"
  },
  {
    id: "media-anchors",
    url: IMG_ANCHORS_HW,
    fileName: "cat_anchors_hardware.jpg",
    folder: "categories",
    mimeType: "image/jpeg",
    sizeBytes: 192e3,
    uploadedBy: "system"
  }
];

// src/server/database.ts
var DATA_DIR = path.resolve(process.cwd(), "data");
var DB_FILE = path.join(DATA_DIR, "samgold-db.json");
function cloneSeed() {
  return {
    version: 2,
    adminCredentialHash: null,
    categories: JSON.parse(JSON.stringify(SEED_CATEGORIES)),
    brands: JSON.parse(JSON.stringify(SEED_BRANDS)),
    products: JSON.parse(JSON.stringify(SEED_PRODUCTS)),
    inquiries: [],
    quotes: [],
    homepageSections: JSON.parse(JSON.stringify(SEED_HOMEPAGE_SECTIONS)),
    websiteContent: JSON.parse(JSON.stringify(SEED_WEBSITE_CONTENT)),
    companySettings: JSON.parse(JSON.stringify(SEED_COMPANY_SETTINGS)),
    seoSettings: JSON.parse(JSON.stringify(SEED_SEO_SETTINGS)),
    mediaLibrary: JSON.parse(JSON.stringify(SEED_MEDIA_ASSETS)),
    adminProfiles: [],
    adminInvites: []
  };
}
var ServerDatabase = class {
  constructor() {
    this.localState = null;
    this.neonInitPromise = null;
  }
  get databaseUrl() {
    const url = process.env.DATABASE_URL?.trim();
    return url && url.length > 0 ? url : void 0;
  }
  get sql() {
    const url = this.databaseUrl;
    if (!url) {
      throw new Error("DATABASE_URL is not configured.");
    }
    return neon(url);
  }
  async ensureNeonReady() {
    if (!this.databaseUrl) return;
    if (!this.neonInitPromise) {
      this.neonInitPromise = this.initNeonSchemaAndSeed().catch((err) => {
        this.neonInitPromise = null;
        throw err;
      });
    }
    await this.neonInitPromise;
  }
  async initNeonSchemaAndSeed() {
    const sql = this.sql;
    await sql`
      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS brands (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        sort_order INTEGER NOT NULL DEFAULT 0,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS inquiries (
        ticket_id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS quotes (
        ticket_id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS media_assets (
        storage_path TEXT PRIMARY KEY,
        mime_type TEXT NOT NULL,
        data_base64 TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS homepage_sections (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL DEFAULT 0,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS website_content (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS company_settings (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS seo_settings (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS media_library (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS admin_profiles (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS admin_invites (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL
      )
    `;
    const existingCatRows = await sql`SELECT id FROM categories`;
    const existingCatIds = new Set(existingCatRows.map((r) => r.id));
    for (let i = 0; i < SEED_CATEGORIES.length; i++) {
      const cat = SEED_CATEGORIES[i];
      if (!existingCatIds.has(cat.id)) {
        await sql`
          INSERT INTO categories (id, sort_order, data)
          VALUES (${cat.id}, ${cat.displayOrder ?? i}, ${JSON.stringify(cat)}::jsonb)
          ON CONFLICT DO NOTHING
        `;
      }
    }
    const existingBrandRows = await sql`SELECT id FROM brands`;
    const existingBrandIds = new Set(existingBrandRows.map((r) => r.id));
    for (let i = 0; i < SEED_BRANDS.length; i++) {
      const brand = SEED_BRANDS[i];
      if (!existingBrandIds.has(brand.id)) {
        await sql`
          INSERT INTO brands (id, sort_order, data)
          VALUES (${brand.id}, ${brand.displayOrder ?? i}, ${JSON.stringify(brand)}::jsonb)
          ON CONFLICT DO NOTHING
        `;
      }
    }
    await sql`DELETE FROM products WHERE (data->>'isDemo')::boolean = true`;
    const existingProdRows = await sql`SELECT id FROM products`;
    const existingProdIds = new Set(existingProdRows.map((r) => r.id));
    for (let i = 0; i < SEED_PRODUCTS.length; i++) {
      const product = SEED_PRODUCTS[i];
      if (!product.isDemo && !existingProdIds.has(product.id)) {
        await sql`
          INSERT INTO products (id, slug, sort_order, data)
          VALUES (${product.id}, ${product.slug}, ${i}, ${JSON.stringify(product)}::jsonb)
          ON CONFLICT DO NOTHING
        `;
      }
    }
    const existingHome = await sql`SELECT COUNT(*)::int AS count FROM homepage_sections`;
    if ((existingHome[0]?.count ?? 0) === 0) {
      for (let i = 0; i < SEED_HOMEPAGE_SECTIONS.length; i++) {
        const sec = SEED_HOMEPAGE_SECTIONS[i];
        await sql`
          INSERT INTO homepage_sections (id, sort_order, data)
          VALUES (${sec.id}, ${sec.displayOrder ?? i}, ${JSON.stringify(sec)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    } else {
      for (let i = 0; i < SEED_HOMEPAGE_SECTIONS.length; i++) {
        const sec = SEED_HOMEPAGE_SECTIONS[i];
        await sql`
          UPDATE homepage_sections
          SET data = ${JSON.stringify(sec)}::jsonb
          WHERE id = ${sec.id}
            AND (data::text ~* 'boulonnerie|visserie|البراغي|التثبيت')
        `;
      }
    }
    const existingContent = await sql`SELECT COUNT(*)::int AS count FROM website_content`;
    if ((existingContent[0]?.count ?? 0) === 0) {
      for (const item of SEED_WEBSITE_CONTENT) {
        await sql`
          INSERT INTO website_content (id, data)
          VALUES (${item.id}, ${JSON.stringify(item)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    } else {
      for (const item of SEED_WEBSITE_CONTENT) {
        await sql`
          UPDATE website_content
          SET data = ${JSON.stringify(item)}::jsonb
          WHERE id = ${item.id}
            AND (data::text ~* 'boulonnerie|visserie|البراغي|التثبيت')
        `;
      }
    }
    const existingSettings = await sql`SELECT COUNT(*)::int AS count FROM company_settings`;
    if ((existingSettings[0]?.count ?? 0) === 0) {
      await sql`
        INSERT INTO company_settings (id, data)
        VALUES ('main', ${JSON.stringify(SEED_COMPANY_SETTINGS)}::jsonb)
        ON CONFLICT (id) DO NOTHING
      `;
    } else {
      await sql`
        UPDATE company_settings
        SET data = jsonb_set(
          jsonb_set(data, '{shortDescriptorFr}', ${JSON.stringify(SEED_COMPANY_SETTINGS.shortDescriptorFr)}::jsonb),
          '{shortDescriptorAr}', ${JSON.stringify(SEED_COMPANY_SETTINGS.shortDescriptorAr)}::jsonb
        )
        WHERE id = 'main'
          AND (data::text ~* 'boulonnerie|visserie|البراغي|التثبيت')
      `;
    }
    const existingSeo = await sql`SELECT COUNT(*)::int AS count FROM seo_settings`;
    if ((existingSeo[0]?.count ?? 0) === 0) {
      for (const seo of SEED_SEO_SETTINGS) {
        await sql`
          INSERT INTO seo_settings (id, data)
          VALUES (${seo.id}, ${JSON.stringify(seo)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    } else {
      for (const seo of SEED_SEO_SETTINGS) {
        await sql`
          UPDATE seo_settings
          SET data = ${JSON.stringify(seo)}::jsonb
          WHERE id = ${seo.id}
            AND (data::text ~* 'boulonnerie|visserie|البراغي|التثبيت')
        `;
      }
    }
    const existingMediaLib = await sql`SELECT COUNT(*)::int AS count FROM media_library`;
    if ((existingMediaLib[0]?.count ?? 0) === 0) {
      for (const asset of SEED_MEDIA_ASSETS) {
        await sql`
          INSERT INTO media_library (id, data)
          VALUES (${asset.id}, ${JSON.stringify(asset)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
  }
  getLocalState() {
    if (this.localState) return this.localState;
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, "utf8");
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.categories) && Array.isArray(parsed.products) && Array.isArray(parsed.brands)) {
          const seed = cloneSeed();
          const mergedBrands = parsed.brands.length < seed.brands.length ? [
            ...parsed.brands,
            ...seed.brands.filter((sb) => !parsed.brands.some((b) => b.id === sb.id))
          ] : parsed.brands;
          this.localState = {
            version: 2,
            adminCredentialHash: typeof parsed.adminCredentialHash === "string" ? parsed.adminCredentialHash : null,
            categories: parsed.categories,
            brands: mergedBrands,
            products: parsed.products,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
            homepageSections: Array.isArray(parsed.homepageSections) ? parsed.homepageSections : seed.homepageSections,
            websiteContent: Array.isArray(parsed.websiteContent) ? parsed.websiteContent : seed.websiteContent,
            companySettings: parsed.companySettings || seed.companySettings,
            seoSettings: Array.isArray(parsed.seoSettings) ? parsed.seoSettings : seed.seoSettings,
            mediaLibrary: Array.isArray(parsed.mediaLibrary) ? parsed.mediaLibrary : seed.mediaLibrary,
            adminProfiles: Array.isArray(parsed.adminProfiles) ? parsed.adminProfiles : [],
            adminInvites: Array.isArray(parsed.adminInvites) ? parsed.adminInvites : []
          };
          return this.localState;
        }
      }
    } catch (err) {
      console.error("Database read error, re-seeding default state:", err);
    }
    const seeded = cloneSeed();
    this.localState = seeded;
    this.persistLocal(seeded);
    return seeded;
  }
  persistLocal(nextState) {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${DB_FILE}.${crypto.randomBytes(4).toString("hex")}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(nextState, null, 2), "utf8");
      fs.renameSync(tmpFile, DB_FILE);
    } catch (err) {
      console.warn("Local persistence skipped (read-only filesystem):", err.message);
    }
  }
  async getAdminHash() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT value FROM app_settings WHERE key = 'admin_credential_hash' LIMIT 1
      `;
      return rows[0]?.value ?? null;
    }
    return this.getLocalState().adminCredentialHash;
  }
  async setAdminHash(hash) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO app_settings (key, value)
        VALUES ('admin_credential_hash', ${hash})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
      `;
      return;
    }
    const state = this.getLocalState();
    state.adminCredentialHash = hash;
    this.persistLocal(state);
  }
  async getSocialConfig() {
    let parsed = null;
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT value FROM app_settings WHERE key = 'social_integration_config' LIMIT 1
      `;
      const raw = rows[0]?.value;
      if (raw) {
        try {
          parsed = JSON.parse(raw);
        } catch {
          parsed = null;
        }
      }
    } else {
      parsed = this.getLocalState().socialConfig ?? null;
    }
    if (!parsed) return null;
    const decryptedToken = decryptSecret(parsed.pageAccessToken);
    if (!decryptedToken) return null;
    return { ...parsed, pageAccessToken: decryptedToken };
  }
  async saveSocialConfig(config) {
    const encryptedConfig = {
      ...config,
      pageAccessToken: encryptSecret(config.pageAccessToken)
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO app_settings (key, value)
        VALUES ('social_integration_config', ${JSON.stringify(encryptedConfig)})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
      `;
      return;
    }
    const state = this.getLocalState();
    state.socialConfig = encryptedConfig;
    this.persistLocal(state);
  }
  async clearSocialConfig() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM app_settings WHERE key = 'social_integration_config'`;
      return;
    }
    const state = this.getLocalState();
    state.socialConfig = null;
    this.persistLocal(state);
  }
  // --- Categories ---
  async listCategories() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM categories ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data);
    }
    return [...this.getLocalState().categories].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }
  async saveCategory(category) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...category,
      createdAt: category.createdAt || now,
      updatedAt: now
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO categories (id, sort_order, data)
        VALUES (${record.id}, ${record.displayOrder ?? 0}, ${JSON.stringify(record)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET sort_order = EXCLUDED.sort_order,
              data = EXCLUDED.data
      `;
      return record;
    }
    const state = this.getLocalState();
    const idx = state.categories.findIndex((c) => c.id === record.id);
    if (idx >= 0) {
      state.categories[idx] = record;
    } else {
      state.categories.push(record);
    }
    this.persistLocal(state);
    return record;
  }
  async deleteCategory(id) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM categories WHERE id = ${id} RETURNING id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.categories.length;
    state.categories = state.categories.filter((c) => c.id !== id);
    if (state.categories.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  async replaceCategories(categories) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM categories`;
      for (let i = 0; i < categories.length; i++) {
        const cat = categories[i];
        await this.sql`
          INSERT INTO categories (id, sort_order, data)
          VALUES (${cat.id}, ${cat.displayOrder ?? i}, ${JSON.stringify(cat)}::jsonb)
          ON CONFLICT (id) DO UPDATE
            SET sort_order = EXCLUDED.sort_order,
                data = EXCLUDED.data
        `;
      }
      return this.listCategories();
    }
    const state = this.getLocalState();
    state.categories = categories;
    this.persistLocal(state);
    return state.categories;
  }
  // --- Brands ---
  async listBrands() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM brands ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data);
    }
    return [...this.getLocalState().brands].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }
  async saveBrand(brand) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...brand,
      createdAt: brand.createdAt || now,
      updatedAt: now
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO brands (id, sort_order, data)
        VALUES (${record.id}, ${record.displayOrder ?? 0}, ${JSON.stringify(record)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET sort_order = EXCLUDED.sort_order,
              data = EXCLUDED.data
      `;
      return record;
    }
    const state = this.getLocalState();
    const idx = state.brands.findIndex((b) => b.id === record.id);
    if (idx >= 0) {
      state.brands[idx] = record;
    } else {
      state.brands.push(record);
    }
    this.persistLocal(state);
    return record;
  }
  async deleteBrand(id) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM brands WHERE id = ${id} RETURNING id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.brands.length;
    state.brands = state.brands.filter((b) => b.id !== id);
    if (state.brands.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  async replaceBrands(brands) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM brands`;
      for (let i = 0; i < brands.length; i++) {
        const b = brands[i];
        await this.sql`
          INSERT INTO brands (id, sort_order, data)
          VALUES (${b.id}, ${b.displayOrder ?? i}, ${JSON.stringify(b)}::jsonb)
          ON CONFLICT (id) DO UPDATE
            SET sort_order = EXCLUDED.sort_order,
                data = EXCLUDED.data
        `;
      }
      return this.listBrands();
    }
    const state = this.getLocalState();
    state.brands = brands;
    this.persistLocal(state);
    return state.brands;
  }
  // --- Products ---
  async listProducts(filters) {
    let result;
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM products ORDER BY sort_order ASC, created_at DESC
      `;
      result = rows.map((r) => r.data);
    } else {
      result = [...this.getLocalState().products];
    }
    if (filters?.publishedOnly) {
      result = result.filter((p) => p.published);
    }
    if (filters?.category && filters.category !== "all") {
      result = result.filter((p) => p.categoryId === filters.category);
    }
    if (filters?.application && filters.application !== "all") {
      result = result.filter(
        (p) => p.application === filters.application || p.application === "both"
      );
    }
    if (filters?.featured) {
      result = result.filter((p) => p.featured);
    }
    if (filters?.query && filters.query.trim().length > 0) {
      const q = filters.query.trim().toLowerCase();
      result = result.filter(
        (p) => p.reference.toLowerCase().includes(q) || p.name.fr.toLowerCase().includes(q) || p.name.ar.toLowerCase().includes(q) || p.shortDescription.fr.toLowerCase().includes(q) || p.shortDescription.ar.toLowerCase().includes(q)
      );
    }
    return result;
  }
  async getProductBySlug(slug) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM products WHERE slug = ${slug} LIMIT 1`;
      return rows[0]?.data;
    }
    return this.getLocalState().products.find((p) => p.slug === slug);
  }
  async getProductById(id) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM products WHERE id = ${id} LIMIT 1`;
      return rows[0]?.data;
    }
    return this.getLocalState().products.find((p) => p.id === id);
  }
  async createProduct(input) {
    const id = `prod-${crypto.randomBytes(4).toString("hex")}`;
    const existing = await this.listProducts({ category: input.categoryId });
    const sameCategory = existing.slice(0, 3).map((p) => p.id);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const created = {
      ...input,
      id,
      relatedIds: sameCategory,
      createdAt: input.createdAt || now,
      updatedAt: now
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO products (id, slug, sort_order, data)
        VALUES (${created.id}, ${created.slug}, -1, ${JSON.stringify(created)}::jsonb)
      `;
      return created;
    }
    const state = this.getLocalState();
    state.products.unshift(created);
    this.persistLocal(state);
    return created;
  }
  async saveProduct(product) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...product,
      createdAt: product.createdAt || now,
      updatedAt: now
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO products (id, slug, sort_order, data)
        VALUES (${record.id}, ${record.slug}, -1, ${JSON.stringify(record)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET slug = EXCLUDED.slug,
              data = EXCLUDED.data
      `;
      return record;
    }
    const state = this.getLocalState();
    const idx = state.products.findIndex((p) => p.id === record.id);
    if (idx >= 0) {
      state.products[idx] = record;
    } else {
      state.products.unshift(record);
    }
    this.persistLocal(state);
    return record;
  }
  async updateProduct(id, patch) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const current2 = await this.getProductById(id);
      if (!current2) return null;
      const updated2 = {
        ...current2,
        ...patch,
        id: current2.id,
        name: patch.name ? { ...current2.name, ...patch.name } : current2.name,
        shortDescription: patch.shortDescription ? { ...current2.shortDescription, ...patch.shortDescription } : current2.shortDescription,
        detailedDescription: patch.detailedDescription ? { ...current2.detailedDescription, ...patch.detailedDescription } : current2.detailedDescription,
        priceUnit: patch.priceUnit ? { ...current2.priceUnit, ...patch.priceUnit } : current2.priceUnit,
        updatedAt: now
      };
      await this.sql`
        UPDATE products SET slug = ${updated2.slug}, data = ${JSON.stringify(updated2)}::jsonb WHERE id = ${id}
      `;
      return updated2;
    }
    const state = this.getLocalState();
    const index = state.products.findIndex((p) => p.id === id);
    if (index < 0) return null;
    const current = state.products[index];
    const updated = {
      ...current,
      ...patch,
      id: current.id,
      name: patch.name ? { ...current.name, ...patch.name } : current.name,
      shortDescription: patch.shortDescription ? { ...current.shortDescription, ...patch.shortDescription } : current.shortDescription,
      detailedDescription: patch.detailedDescription ? { ...current.detailedDescription, ...patch.detailedDescription } : current.detailedDescription,
      priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
      updatedAt: now
    };
    state.products[index] = updated;
    this.persistLocal(state);
    return updated;
  }
  async deleteProduct(id) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM products WHERE id = ${id} RETURNING id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.products.length;
    state.products = state.products.filter((p) => p.id !== id);
    if (state.products.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  async syncProducts(products) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      for (let i = 0; i < products.length; i++) {
        const p = products[i];
        await this.sql`
          INSERT INTO products (id, slug, sort_order, data)
          VALUES (${p.id}, ${p.slug}, ${i}, ${JSON.stringify(p)}::jsonb)
          ON CONFLICT (id) DO UPDATE
            SET slug = EXCLUDED.slug,
                data = EXCLUDED.data
        `;
      }
      return products.length;
    }
    const state = this.getLocalState();
    for (const p of products) {
      const idx = state.products.findIndex((existing) => existing.id === p.id);
      if (idx >= 0) state.products[idx] = p;
      else state.products.unshift(p);
    }
    this.persistLocal(state);
    return products.length;
  }
  // --- Inquiries ---
  async saveInquiry(payload) {
    const ticketId = `INQ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...payload,
      id: ticketId,
      ticketId,
      createdAt: now,
      updatedAt: now,
      type: "inquiry",
      status: "new"
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO inquiries (ticket_id, data)
        VALUES (${record.ticketId}, ${JSON.stringify(record)}::jsonb)
      `;
      return record;
    }
    const state = this.getLocalState();
    state.inquiries.unshift(record);
    if (state.inquiries.length > 500) {
      state.inquiries.pop();
    }
    this.persistLocal(state);
    return record;
  }
  async listInquiries() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries ORDER BY created_at DESC LIMIT 500
      `;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().inquiries;
  }
  async updateInquiryStatus(ticketId, status) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data;
      if (!current) return null;
      const updated = { ...current, status, updatedAt: now };
      await this.sql`
        UPDATE inquiries SET data = ${JSON.stringify(updated)}::jsonb WHERE ticket_id = ${ticketId}
      `;
      return updated;
    }
    const state = this.getLocalState();
    const target = state.inquiries.find((i) => i.ticketId === ticketId || i.id === ticketId);
    if (!target) return null;
    target.status = status;
    target.updatedAt = now;
    this.persistLocal(state);
    return target;
  }
  async deleteInquiry(ticketId) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM inquiries WHERE ticket_id = ${ticketId} RETURNING ticket_id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.inquiries.length;
    state.inquiries = state.inquiries.filter((i) => i.ticketId !== ticketId && i.id !== ticketId);
    if (state.inquiries.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  // --- Quotes ---
  async saveQuote(payload) {
    const products = await this.listProducts();
    const detailedItems = payload.items.map((item, idx) => {
      const product = products.find((p) => p.id === item.productId) || products.find((p) => p.reference === item.reference);
      const hasDiscount = product && typeof product.discountPriceMad === "number" && product.discountPriceMad > 0 && product.discountPriceMad < product.priceMad;
      const unitPrice = product ? hasDiscount ? product.discountPriceMad : product.priceMad : 0;
      const lineTotal = Math.round(unitPrice * item.quantity * 100) / 100;
      return {
        id: `qi-${idx}-${crypto.randomBytes(3).toString("hex")}`,
        quoteRequestId: "",
        productId: item.productId,
        reference: item.reference,
        productNameFr: product?.name.fr || item.productNameFr || item.reference,
        productNameAr: product?.name.ar || item.productNameAr || item.reference,
        variant: item.variant || "Standard",
        quantity: item.quantity,
        unitPriceMad: unitPrice,
        lineTotalMad: lineTotal
      };
    });
    const estimatedTotalMad = detailedItems.reduce((sum, item) => sum + item.lineTotalMad, 0);
    const ticketId = `DEV-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...payload,
      id: ticketId,
      ticketId,
      createdAt: now,
      updatedAt: now,
      type: "quote",
      status: "new",
      estimatedTotalMad: Number(estimatedTotalMad.toFixed(2)),
      itemsCount: detailedItems.length,
      detailedItems: detailedItems.map((di) => ({ ...di, quoteRequestId: ticketId }))
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO quotes (ticket_id, data)
        VALUES (${record.ticketId}, ${JSON.stringify(record)}::jsonb)
      `;
      return record;
    }
    const state = this.getLocalState();
    state.quotes.unshift(record);
    if (state.quotes.length > 500) {
      state.quotes.pop();
    }
    this.persistLocal(state);
    return record;
  }
  async listQuotes() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes ORDER BY created_at DESC LIMIT 500
      `;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().quotes;
  }
  async updateQuote(ticketId, patch) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data;
      if (!current) return null;
      const updated = {
        ...current,
        ...patch.status ? { status: patch.status } : {},
        ...patch.adminNotes !== void 0 ? { adminNotes: patch.adminNotes } : {},
        updatedAt: now
      };
      await this.sql`
        UPDATE quotes SET data = ${JSON.stringify(updated)}::jsonb WHERE ticket_id = ${ticketId}
      `;
      return updated;
    }
    const state = this.getLocalState();
    const target = state.quotes.find((q) => q.ticketId === ticketId || q.id === ticketId);
    if (!target) return null;
    if (patch.status) target.status = patch.status;
    if (patch.adminNotes !== void 0) target.adminNotes = patch.adminNotes;
    target.updatedAt = now;
    this.persistLocal(state);
    return target;
  }
  async deleteQuote(ticketId) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM quotes WHERE ticket_id = ${ticketId} RETURNING ticket_id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.quotes.length;
    state.quotes = state.quotes.filter((q) => q.ticketId !== ticketId && q.id !== ticketId);
    if (state.quotes.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  // --- Homepage Sections ---
  async listHomepageSections() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM homepage_sections ORDER BY sort_order ASC`;
      return rows.map((r) => r.data);
    }
    return [...this.getLocalState().homepageSections].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }
  async saveHomepageSection(section) {
    const record = { ...section, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO homepage_sections (id, sort_order, data)
        VALUES (${record.id}, ${record.displayOrder ?? 0}, ${JSON.stringify(record)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET sort_order = EXCLUDED.sort_order,
              data = EXCLUDED.data
      `;
      return record;
    }
    const state = this.getLocalState();
    const idx = state.homepageSections.findIndex((s) => s.id === record.id);
    if (idx >= 0) state.homepageSections[idx] = record;
    else state.homepageSections.push(record);
    this.persistLocal(state);
    return record;
  }
  // --- Website Content ---
  async listWebsiteContent() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM website_content ORDER BY id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().websiteContent;
  }
  async saveWebsiteContent(record) {
    const updated = { ...record, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO website_content (id, data)
        VALUES (${updated.id}, ${JSON.stringify(updated)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
      return updated;
    }
    const state = this.getLocalState();
    const idx = state.websiteContent.findIndex((c) => c.id === updated.id);
    if (idx >= 0) state.websiteContent[idx] = updated;
    else state.websiteContent.push(updated);
    this.persistLocal(state);
    return updated;
  }
  // --- Company Settings ---
  async getCompanySettings() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM company_settings WHERE id = 'main' LIMIT 1`;
      return rows[0]?.data || SEED_COMPANY_SETTINGS;
    }
    return this.getLocalState().companySettings;
  }
  async saveCompanySettings(settings) {
    const updated = {
      ...settings,
      id: "main",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO company_settings (id, data)
        VALUES ('main', ${JSON.stringify(updated)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
      return updated;
    }
    const state = this.getLocalState();
    state.companySettings = updated;
    this.persistLocal(state);
    return updated;
  }
  // --- SEO Settings ---
  async listSeoSettings() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM seo_settings ORDER BY id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().seoSettings;
  }
  async saveSeoSettings(seo) {
    const updated = { ...seo, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO seo_settings (id, data)
        VALUES (${updated.id}, ${JSON.stringify(updated)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
      return updated;
    }
    const state = this.getLocalState();
    const idx = state.seoSettings.findIndex((s) => s.id === updated.id);
    if (idx >= 0) state.seoSettings[idx] = updated;
    else state.seoSettings.push(updated);
    this.persistLocal(state);
    return updated;
  }
  // --- Media Library ---
  async listMediaLibrary() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM media_library ORDER BY created_at DESC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().mediaLibrary;
  }
  async registerMediaAsset(asset) {
    const record = {
      ...asset,
      id: `media-${crypto.randomBytes(4).toString("hex")}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO media_library (id, data)
        VALUES (${record.id}, ${JSON.stringify(record)}::jsonb)
      `;
      return record;
    }
    const state = this.getLocalState();
    state.mediaLibrary.unshift(record);
    this.persistLocal(state);
    return record;
  }
  async deleteMediaLibraryRecord(id) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM media_library WHERE id = ${id} RETURNING id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.mediaLibrary.length;
    state.mediaLibrary = state.mediaLibrary.filter((m) => m.id !== id);
    if (state.mediaLibrary.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  // --- Admin Profiles & Invites ---
  async listAdminProfiles() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_profiles ORDER BY id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().adminProfiles;
  }
  async updateAdminProfileRole(uid, role, active) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_profiles WHERE id = ${uid} LIMIT 1`;
      const current = rows[0]?.data;
      if (!current) return false;
      const updated = { ...current, role, active, updatedAt: now };
      await this.sql`UPDATE admin_profiles SET data = ${JSON.stringify(updated)}::jsonb WHERE id = ${uid}`;
      return true;
    }
    const state = this.getLocalState();
    const target = state.adminProfiles.find((p) => p.id === uid || p.uid === uid);
    if (!target) return false;
    target.role = role;
    target.active = active;
    target.updatedAt = now;
    this.persistLocal(state);
    return true;
  }
  async listAdminInvites() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_invites ORDER BY id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().adminInvites;
  }
  async saveAdminInvite(invite) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      ...invite,
      id: invite.email.trim().toLowerCase(),
      email: invite.email.trim().toLowerCase(),
      createdAt: invite.createdAt || now,
      updatedAt: now
    };
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO admin_invites (id, data)
        VALUES (${record.id}, ${JSON.stringify(record)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
      return record;
    }
    const state = this.getLocalState();
    const idx = state.adminInvites.findIndex((i) => i.id === record.id);
    if (idx >= 0) state.adminInvites[idx] = record;
    else state.adminInvites.push(record);
    this.persistLocal(state);
    return record;
  }
  async deleteAdminInvite(emailLower) {
    const key = emailLower.trim().toLowerCase();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`DELETE FROM admin_invites WHERE id = ${key} RETURNING id`;
      return rows.length > 0;
    }
    const state = this.getLocalState();
    const before = state.adminInvites.length;
    state.adminInvites = state.adminInvites.filter((i) => i.id !== key);
    if (state.adminInvites.length === before) return false;
    this.persistLocal(state);
    return true;
  }
  // --- Binary Media Storage ---
  async saveMediaAsset(asset) {
    if (!this.databaseUrl) return;
    await this.ensureNeonReady();
    await this.sql`
      INSERT INTO media_assets (storage_path, mime_type, data_base64)
      VALUES (${asset.storagePath}, ${asset.mimeType}, ${asset.dataBase64})
      ON CONFLICT (storage_path) DO UPDATE
        SET mime_type = EXCLUDED.mime_type,
            data_base64 = EXCLUDED.data_base64
    `;
  }
  async getMediaAsset(storagePath) {
    if (!this.databaseUrl) return null;
    await this.ensureNeonReady();
    const rows = await this.sql`
      SELECT storage_path, mime_type, data_base64
      FROM media_assets
      WHERE storage_path = ${storagePath}
      LIMIT 1
    `;
    const row = rows[0];
    if (!row) return null;
    return {
      storagePath: row.storage_path,
      mimeType: row.mime_type,
      dataBase64: row.data_base64
    };
  }
  async deleteMediaAsset(storagePath) {
    if (!this.databaseUrl) return;
    await this.ensureNeonReady();
    await this.sql`DELETE FROM media_assets WHERE storage_path = ${storagePath}`;
  }
  async getStats() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const [categories, products, inquiries, quotes] = await Promise.all([
        this.listCategories(),
        this.listProducts(),
        this.listInquiries(),
        this.listQuotes()
      ]);
      return {
        categoriesCount: categories.length,
        productsCount: products.length,
        inquiriesCount: inquiries.length,
        quotesCount: quotes.length,
        pendingQuotesCount: quotes.filter((q) => q.status === "pending" || q.status === "new").length,
        newInquiriesCount: inquiries.filter((i) => i.status === "new").length,
        storageMode: "neon-postgres"
      };
    }
    const state = this.getLocalState();
    return {
      categoriesCount: state.categories.length,
      productsCount: state.products.length,
      inquiriesCount: state.inquiries.length,
      quotesCount: state.quotes.length,
      pendingQuotesCount: state.quotes.filter((q) => q.status === "pending" || q.status === "new").length,
      newInquiriesCount: state.inquiries.filter((i) => i.status === "new").length,
      storageMode: "local-json"
    };
  }
};
var serverDb = new ServerDatabase();

// src/server/auth.ts
var SESSION_SECRET = process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16 ? process.env.ADMIN_SESSION_SECRET : (() => {
  if (process.env.NODE_ENV === "production") {
    console.warn("SECURITY WARNING: ADMIN_SESSION_SECRET is missing or < 16 chars in production.");
  }
  return crypto2.randomBytes(32).toString("hex");
})();
var TOKEN_TTL_MS = 1e3 * 60 * 60 * 8;
var ADMIN_COOKIE_NAME = "samrise_admin_session";
function getEncryptionKey() {
  return crypto2.createHash("sha256").update(SESSION_SECRET).digest();
}
function encryptSecret(plainText) {
  const iv = crypto2.randomBytes(12);
  const cipher = crypto2.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:v1:${iv.toString("base64url")}:${tag.toString("base64url")}:${encrypted.toString("base64url")}`;
}
function decryptSecret(cipherText) {
  if (!cipherText.startsWith("enc:v1:")) return cipherText;
  const parts = cipherText.split(":");
  if (parts.length !== 5) return "";
  const [, , ivB64, tagB64, dataB64] = parts;
  try {
    const decipher = crypto2.createDecipheriv(
      "aes-256-gcm",
      getEncryptionKey(),
      Buffer.from(ivB64, "base64url")
    );
    decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataB64, "base64url")),
      decipher.final()
    ]);
    return decrypted.toString("utf8");
  } catch {
    return "";
  }
}
function hashPassword(password) {
  const salt = crypto2.randomBytes(16).toString("hex");
  const derived = crypto2.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, "hex");
  const actual = crypto2.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto2.timingSafeEqual(expected, actual);
}
function hasEnvPasscode() {
  const pass = process.env.ADMIN_PASSCODE?.trim() || process.env.ADMIN_PASSWORD?.trim();
  return Boolean(pass && pass.length > 0);
}
function verifyAdminEmail(candidateEmail) {
  const normalized = candidateEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized) || normalized.length > 160) {
    return false;
  }
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!envEmail) return true;
  return normalized === envEmail;
}
async function isAdminInitialized() {
  return hasEnvPasscode() || Boolean(await serverDb.getAdminHash());
}
async function verifyAdminPasscode(candidate) {
  const envPass = process.env.ADMIN_PASSCODE?.trim() || process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(candidate);
    const b = Buffer.from(envPass);
    if (a.length !== b.length) return false;
    return crypto2.timingSafeEqual(a, b);
  }
  const storedHash = await serverDb.getAdminHash();
  if (!storedHash) return false;
  return verifyPassword(candidate, storedHash);
}
function issueAdminToken(email) {
  const payload = Buffer.from(
    JSON.stringify({
      role: "admin",
      email: email || process.env.ADMIN_EMAIL?.trim() || "admin@stesamrise.ma",
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto2.randomBytes(8).toString("hex")
    })
  ).toString("base64url");
  const sig = crypto2.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function decodeAdminToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;
  const expectedSig = crypto2.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto2.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (decoded.role === "admin" && typeof decoded.exp === "number" && decoded.exp > Date.now()) {
      return { role: "super_admin", email: decoded.email || "admin@stesamrise.ma" };
    }
    return null;
  } catch {
    return null;
  }
}
function verifyAdminToken(token) {
  return decodeAdminToken(token) !== null;
}
function extractAdminToken(req) {
  const authHeader = req.headers.authorization || "";
  if (authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookieHeader = req.headers.cookie || "";
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === ADMIN_COOKIE_NAME) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}
function setAdminSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === "production";
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(TOKEN_TTL_MS / 1e3)}`
  ];
  if (isProd) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
function clearAdminSessionCookie(res) {
  const isProd = process.env.NODE_ENV === "production";
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0"
  ];
  if (isProd) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
function requireAdminAuth(req, res, next) {
  const token = extractAdminToken(req);
  if (!token) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: "Invalid or expired session token." });
    return;
  }
  next();
}

// src/server/validators.ts
function sanitizeString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}
function sanitizeSafeUrl(value, maxLength = 500) {
  const s = sanitizeString(value, maxLength);
  if (!s) return "";
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  if (/^https?:\/\//i.test(s)) return s;
  return "";
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}
function isValidPhone(phone) {
  const digits = phone.replace(/[^0-9+]/g, "");
  return digits.length >= 8 && digits.length <= 20;
}
function isValidLanguage(lang) {
  return lang === "fr" || lang === "ar";
}
function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 72);
}

// src/server/routes/adminRoutes.ts
var adminRouter = Router();
adminRouter.get(
  "/status",
  asyncHandler(async (_req, res) => {
    res.json({
      initialized: await isAdminInitialized(),
      envPasscodeActive: hasEnvPasscode()
    });
  })
);
adminRouter.post(
  "/bootstrap",
  asyncHandler(async (req, res) => {
    if (process.env.NODE_ENV === "production" && process.env.ALLOW_ADMIN_BOOTSTRAP !== "true") {
      res.status(403).json({
        error: "Admin bootstrap is disabled in production. Configure ADMIN_PASSCODE in environment variables."
      });
      return;
    }
    if (await isAdminInitialized()) {
      res.status(409).json({ error: "Admin passcode is already configured." });
      return;
    }
    const body = req.body ?? {};
    const passcode = sanitizeString(body.passcode, 128);
    if (passcode.length < 6) {
      res.status(400).json({ error: "Passcode must be at least 6 characters." });
      return;
    }
    await serverDb.setAdminHash(hashPassword(passcode));
    const token = issueAdminToken();
    setAdminSessionCookie(res, token);
    res.status(201).json({ ok: true });
  })
);
adminRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    if (!await isAdminInitialized()) {
      res.status(400).json({
        error: "Admin credentials are not configured in environment variables."
      });
      return;
    }
    const body = req.body ?? {};
    const email = sanitizeString(body.email, 160);
    const passcode = sanitizeString(body.password ?? body.passcode, 128);
    if (!email || !verifyAdminEmail(email) || !passcode || !await verifyAdminPasscode(passcode)) {
      res.status(401).json({ error: "E-mail ou mot de passe administrateur incorrect." });
      return;
    }
    const token = issueAdminToken(email);
    setAdminSessionCookie(res, token);
    res.json({ email, role: "super_admin" });
  })
);
adminRouter.post(
  "/logout",
  asyncHandler(async (_req, res) => {
    clearAdminSessionCookie(res);
    res.json({ ok: true });
  })
);
adminRouter.get(
  "/session",
  asyncHandler(async (req, res) => {
    const token = extractAdminToken(req);
    if (!token) {
      res.status(401).json({ error: "Missing session token." });
      return;
    }
    const decoded = decodeAdminToken(token);
    if (!decoded) {
      clearAdminSessionCookie(res);
      res.status(401).json({ error: "Invalid or expired session token." });
      return;
    }
    res.json({ email: decoded.email, role: decoded.role });
  })
);
adminRouter.get(
  "/overview",
  requireAdminAuth,
  asyncHandler(async (_req, res) => {
    const [
      stats,
      categories,
      brands,
      products,
      quotes,
      inquiries,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
      mediaAssets,
      profiles,
      invites
    ] = await Promise.all([
      serverDb.getStats(),
      serverDb.listCategories(),
      serverDb.listBrands(),
      serverDb.listProducts(),
      serverDb.listQuotes(),
      serverDb.listInquiries(),
      serverDb.listHomepageSections(),
      serverDb.listWebsiteContent(),
      serverDb.getCompanySettings(),
      serverDb.listSeoSettings(),
      serverDb.listMediaLibrary(),
      serverDb.listAdminProfiles(),
      serverDb.listAdminInvites()
    ]);
    res.json({
      stats,
      categories,
      brands,
      products,
      productImages: [],
      quotes,
      inquiries,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
      mediaAssets,
      profiles,
      adminInvites: invites
    });
  })
);
adminRouter.post(
  "/products",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    if (body.id && body.name && body.reference) {
      const saved = await serverDb.saveProduct(body);
      res.status(201).json({ product: saved });
      return;
    }
    const raw = req.body ?? {};
    const reference = sanitizeString(raw.reference, 64).toUpperCase();
    const categoryId = sanitizeString(raw.categoryId, 64);
    const nameFr = sanitizeString(raw.nameFr, 180);
    const nameAr = sanitizeString(raw.nameAr, 180) || nameFr;
    const shortDescFr = sanitizeString(raw.shortDescriptionFr, 500);
    const shortDescAr = sanitizeString(raw.shortDescriptionAr, 500) || shortDescFr;
    const priceMad = Number(raw.priceMad);
    if (reference.length < 2 || nameFr.length < 2 || !Number.isFinite(priceMad) || priceMad <= 0) {
      res.status(400).json({ error: "Valid reference, name, and positive MAD price are required." });
      return;
    }
    const baseSlug = slugify(`${nameFr}-${reference}`) || `item-${Date.now()}`;
    const existingBySlug = await serverDb.getProductBySlug(baseSlug);
    const slug = existingBySlug ? `${baseSlug}-${Date.now()}` : baseSlug;
    const created = await serverDb.createProduct({
      slug,
      reference,
      categoryId,
      featured: Boolean(raw.featured),
      published: true,
      stockQuantity: 25,
      availabilityStatus: "in_stock",
      isDemo: false,
      application: raw.application === "industrial" || raw.application === "residential" ? raw.application : "both",
      name: { fr: nameFr, ar: nameAr },
      shortDescription: { fr: shortDescFr || nameFr, ar: shortDescAr || nameAr },
      detailedDescription: { fr: shortDescFr || nameFr, ar: shortDescAr || nameAr },
      image: sanitizeString(raw.image, 500) || "/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg",
      imageFocus: "object-center",
      schematic: "led",
      priceMad: Number(priceMad.toFixed(2)),
      priceUnit: {
        fr: sanitizeString(raw.priceUnitFr, 50) || "pi\xE8ce",
        ar: sanitizeString(raw.priceUnitAr, 50) || "\u0642\u0637\u0639\u0629"
      },
      variants: ["Standard"],
      specs: [{ label: { fr: "R\xE9f\xE9rence", ar: "\u0627\u0644\u0645\u0631\u062C\u0639" }, value: { fr: reference, ar: reference } }]
    });
    res.status(201).json({ product: created });
  })
);
adminRouter.put(
  "/products/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const body = req.body ?? {};
    const cleanImage = sanitizeSafeUrl(body.image, 500) || "/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg";
    const cleanGallery = Array.isArray(body.galleryImages) ? body.galleryImages.map((u) => sanitizeSafeUrl(u, 500)).filter(Boolean).slice(0, 12) : [cleanImage];
    const saved = await serverDb.saveProduct({
      ...body,
      id,
      image: cleanImage,
      galleryImages: cleanGallery.length > 0 ? cleanGallery : [cleanImage]
    });
    res.json({ product: saved });
  })
);
adminRouter.patch(
  "/products/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const body = req.body ?? {};
    const patch = {};
    if (body.priceMad !== void 0) {
      const num = Number(body.priceMad);
      if (!Number.isFinite(num) || num <= 0 || num > 1e7) {
        res.status(400).json({ error: "Price in MAD must be a positive number." });
        return;
      }
      patch.priceMad = Number(num.toFixed(2));
    }
    if (typeof body.featured === "boolean") patch.featured = body.featured;
    if (typeof body.published === "boolean") patch.published = body.published;
    if (typeof body.stockQuantity === "number") patch.stockQuantity = body.stockQuantity;
    if (typeof body.availabilityStatus === "string") {
      patch.availabilityStatus = body.availabilityStatus;
    }
    if (typeof body.nameFr === "string" && typeof body.nameAr === "string") {
      patch.name = {
        fr: sanitizeString(body.nameFr, 180),
        ar: sanitizeString(body.nameAr, 180)
      };
    }
    const updated = await serverDb.updateProduct(id, patch);
    if (!updated) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ product: updated });
  })
);
adminRouter.post(
  "/products/:id/duplicate",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const source = await serverDb.getProductById(id);
    if (!source) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    const suffix = Date.now().toString(36).slice(-4).toUpperCase();
    const { id: _oldId, relatedIds: _rel, ...rest } = source;
    const created = await serverDb.createProduct({
      ...rest,
      slug: `${source.slug}-copie-${suffix.toLowerCase()}`,
      reference: `${source.reference}-${suffix}`,
      published: false,
      name: {
        fr: `${source.name.fr} (Copie)`,
        ar: `${source.name.ar} (\u0646\u0633\u062E\u0629)`
      }
    });
    res.status(201).json({ product: created });
  })
);
adminRouter.delete(
  "/products/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteProduct(id);
    if (!deleted) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.post(
  "/products/sync",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    if (!Array.isArray(body.products) || body.products.length === 0) {
      res.status(400).json({ error: "Products array is required." });
      return;
    }
    const count = await serverDb.syncProducts(body.products);
    res.json({ count });
  })
);
adminRouter.put(
  "/categories/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const body = req.body ?? {};
    const saved = await serverDb.saveCategory({
      ...body,
      id,
      image: sanitizeSafeUrl(body.image, 500)
    });
    res.json({ category: saved });
  })
);
adminRouter.delete(
  "/categories/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteCategory(id);
    if (!deleted) {
      res.status(404).json({ error: "Category not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.post(
  "/categories/sync",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    if (!Array.isArray(body.categories) || body.categories.length === 0) {
      res.status(400).json({ error: "Categories array is required." });
      return;
    }
    const saved = await serverDb.replaceCategories(body.categories);
    res.json({ categories: saved });
  })
);
adminRouter.put(
  "/brands/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const body = req.body ?? {};
    const saved = await serverDb.saveBrand({
      ...body,
      id,
      logoUrl: body.logoUrl ? sanitizeSafeUrl(body.logoUrl, 500) : ""
    });
    res.json({ brand: saved });
  })
);
adminRouter.delete(
  "/brands/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteBrand(id);
    if (!deleted) {
      res.status(404).json({ error: "Brand not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.post(
  "/brands/sync",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    if (!Array.isArray(body.brands) || body.brands.length === 0) {
      res.status(400).json({ error: "Brands array is required." });
      return;
    }
    const saved = await serverDb.replaceBrands(body.brands);
    res.json({ brands: saved });
  })
);
adminRouter.patch(
  "/quotes/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const body = req.body ?? {};
    const status = body.status ? sanitizeString(body.status, 24) : void 0;
    if (status && !["new", "pending", "contacted", "completed", "cancelled"].includes(status)) {
      res.status(400).json({ error: "Invalid quote status." });
      return;
    }
    const adminNotes = typeof body.adminNotes === "string" ? sanitizeString(body.adminNotes, 1500) : void 0;
    const updated = await serverDb.updateQuote(ticketId, { status, adminNotes });
    if (!updated) {
      res.status(404).json({ error: "Quote not found." });
      return;
    }
    res.json({ quote: updated });
  })
);
adminRouter.delete(
  "/quotes/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const deleted = await serverDb.deleteQuote(ticketId);
    if (!deleted) {
      res.status(404).json({ error: "Quote not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.patch(
  "/inquiries/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const body = req.body ?? {};
    const status = sanitizeString(body.status, 24);
    if (!["new", "in_progress", "resolved"].includes(status)) {
      res.status(400).json({ error: "Invalid inquiry status." });
      return;
    }
    const updated = await serverDb.updateInquiryStatus(ticketId, status);
    if (!updated) {
      res.status(404).json({ error: "Inquiry not found." });
      return;
    }
    res.json({ inquiry: updated });
  })
);
adminRouter.delete(
  "/inquiries/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const deleted = await serverDb.deleteInquiry(ticketId);
    if (!deleted) {
      res.status(404).json({ error: "Inquiry not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.put(
  "/homepage-sections/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 64);
    const body = req.body ?? {};
    const saved = await serverDb.saveHomepageSection({ ...body, id });
    res.json({ section: saved });
  })
);
adminRouter.put(
  "/website-content/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 64);
    const body = req.body ?? {};
    const saved = await serverDb.saveWebsiteContent({ ...body, id });
    res.json({ content: saved });
  })
);
adminRouter.put(
  "/company-settings",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const saved = await serverDb.saveCompanySettings({
      ...body,
      logoUrl: sanitizeSafeUrl(body.logoUrl, 500) || "/assets/ste-sam-rise-logo.jpg",
      googleMapsUrl: sanitizeSafeUrl(body.googleMapsUrl, 500),
      facebookUrl: sanitizeSafeUrl(body.facebookUrl, 300),
      instagramUrl: sanitizeSafeUrl(body.instagramUrl, 300),
      linkedinUrl: sanitizeSafeUrl(body.linkedinUrl, 300)
    });
    res.json({ settings: saved });
  })
);
adminRouter.put(
  "/seo-settings/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 64);
    const body = req.body ?? {};
    const saved = await serverDb.saveSeoSettings({ ...body, id });
    res.json({ seo: saved });
  })
);
adminRouter.post(
  "/media-library",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const saved = await serverDb.registerMediaAsset(body);
    res.status(201).json({ asset: saved });
  })
);
adminRouter.delete(
  "/media-library/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteMediaLibraryRecord(id);
    if (!deleted) {
      res.status(404).json({ error: "Media asset not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.post(
  "/invites",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const email = sanitizeString(body.email, 160).toLowerCase();
    const fullName = sanitizeString(body.fullName, 120);
    const role = sanitizeString(body.role, 32);
    const invitedBy = sanitizeString(body.invitedBy, 160) || "admin";
    if (!email || !fullName || !["super_admin", "admin", "editor"].includes(role)) {
      res.status(400).json({ error: "Valid email, fullName, and role are required." });
      return;
    }
    const saved = await serverDb.saveAdminInvite({
      id: email,
      email,
      fullName,
      role,
      active: true,
      invitedBy
    });
    res.status(201).json({ invite: saved });
  })
);
adminRouter.delete(
  "/invites/:email",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const email = sanitizeString(req.params.email, 160).toLowerCase();
    await serverDb.deleteAdminInvite(email);
    res.json({ ok: true });
  })
);
adminRouter.patch(
  "/profiles/:uid",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const uid = sanitizeString(req.params.uid, 128);
    const body = req.body ?? {};
    const role = sanitizeString(body.role, 32);
    const active = Boolean(body.active);
    const ok = await serverDb.updateAdminProfileRole(uid, role, active);
    if (!ok) {
      res.status(404).json({ error: "Profile not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.get(
  "/social/status",
  requireAdminAuth,
  asyncHandler(async (_req, res) => {
    const cfg = await serverDb.getSocialConfig();
    if (!cfg) {
      res.json({
        connected: false,
        facebookPageId: "",
        facebookPageName: "",
        instagramAccountId: "",
        instagramUsername: ""
      });
      return;
    }
    res.json({
      connected: true,
      facebookPageId: cfg.facebookPageId,
      facebookPageName: cfg.facebookPageName,
      instagramAccountId: cfg.instagramAccountId,
      instagramUsername: cfg.instagramUsername,
      connectedAt: cfg.connectedAt
    });
  })
);
adminRouter.post(
  "/social/connect",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const pageAccessToken = typeof body.pageAccessToken === "string" ? body.pageAccessToken.trim() : "";
    let facebookPageId = sanitizeString(body.facebookPageId, 80);
    let instagramAccountId = sanitizeString(body.instagramAccountId, 80);
    if (pageAccessToken.length < 20) {
      res.status(400).json({ error: "Token Meta (Page Access Token) invalide." });
      return;
    }
    let facebookPageName = facebookPageId ? `Page ${facebookPageId}` : "";
    let instagramUsername = "";
    try {
      const targetNode = facebookPageId || "me";
      const meUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(
        targetNode
      )}?fields=id,name,instagram_business_account{id,username}&access_token=${encodeURIComponent(
        pageAccessToken
      )}`;
      const metaRes = await fetch(meUrl);
      const metaData = await metaRes.json();
      if (!metaRes.ok || metaData.error) {
        res.status(400).json({
          error: metaData.error?.message || "Impossible de v\xE9rifier le token aupr\xE8s de Meta Graph API."
        });
        return;
      }
      if (metaData.id) facebookPageId = metaData.id;
      if (metaData.name) facebookPageName = metaData.name;
      if (!instagramAccountId && metaData.instagram_business_account?.id) {
        instagramAccountId = metaData.instagram_business_account.id;
      }
      if (metaData.instagram_business_account?.username) {
        instagramUsername = metaData.instagram_business_account.username;
      }
    } catch {
      res.status(502).json({ error: "Erreur r\xE9seau lors de la connexion \xE0 Meta Graph API." });
      return;
    }
    if (!facebookPageId && !instagramAccountId) {
      res.status(400).json({
        error: "Aucune Page Facebook ou compte Instagram Business d\xE9tect\xE9 avec ce token."
      });
      return;
    }
    const config = {
      facebookPageId,
      facebookPageName,
      instagramAccountId,
      instagramUsername,
      pageAccessToken,
      connectedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await serverDb.saveSocialConfig(config);
    res.json({
      connected: true,
      facebookPageId,
      facebookPageName,
      instagramAccountId,
      instagramUsername,
      connectedAt: config.connectedAt
    });
  })
);
adminRouter.post(
  "/social/disconnect",
  requireAdminAuth,
  asyncHandler(async (_req, res) => {
    await serverDb.clearSocialConfig();
    res.json({ connected: false });
  })
);
adminRouter.post(
  "/social/publish",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const cfg = await serverDb.getSocialConfig();
    if (!cfg) {
      res.status(400).json({
        error: "Aucun compte Facebook / Instagram connect\xE9. Connectez votre compte d\u2019abord."
      });
      return;
    }
    const body = req.body ?? {};
    const productId = sanitizeString(body.productId, 128);
    const caption = sanitizeString(body.caption, 2200);
    const rawSiteOrigin = sanitizeString(body.siteOrigin, 200);
    const siteOrigin = /^https?:\/\/[^/]+$/i.test(rawSiteOrigin) ? rawSiteOrigin : "";
    const targets = Array.isArray(body.targets) ? body.targets.filter((t) => t === "facebook" || t === "instagram") : [];
    if (!productId || targets.length === 0) {
      res.status(400).json({ error: "Produit et plateforme cible requis." });
      return;
    }
    const product = await serverDb.getProductById(productId);
    if (!product) {
      res.status(404).json({ error: "Produit introuvable." });
      return;
    }
    let imageUrl = product.image || "";
    if (imageUrl.startsWith("/") && siteOrigin) {
      imageUrl = `${siteOrigin}${imageUrl}`;
    }
    const isPublicHttpImage = /^https?:\/\//i.test(imageUrl);
    const productUrl = siteOrigin ? `${siteOrigin}/products/${product.slug}` : "";
    const fullCaption = caption || `${product.name.fr}
R\xE9f: ${product.reference} \u2014 ${product.priceMad} MAD
${product.shortDescription.fr}${productUrl ? `

\u{1F449} ${productUrl}` : ""}`;
    const results = {};
    if (targets.includes("facebook")) {
      if (!cfg.facebookPageId) {
        results.facebook = { ok: false, error: "Page Facebook non configur\xE9e." };
      } else {
        try {
          const endpoint = isPublicHttpImage ? `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.facebookPageId)}/photos` : `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.facebookPageId)}/feed`;
          const params = new URLSearchParams({
            access_token: cfg.pageAccessToken,
            ...isPublicHttpImage ? { url: imageUrl, caption: fullCaption } : { message: fullCaption, ...productUrl ? { link: productUrl } : {} }
          });
          const fbRes = await fetch(endpoint, { method: "POST", body: params });
          const fbData = await fbRes.json();
          if (!fbRes.ok || fbData.error) {
            results.facebook = {
              ok: false,
              error: fbData.error?.message || "\xC9chec publication Facebook."
            };
          } else {
            results.facebook = { ok: true, postId: fbData.post_id || fbData.id };
          }
        } catch (err) {
          results.facebook = { ok: false, error: err.message };
        }
      }
    }
    if (targets.includes("instagram")) {
      if (!cfg.instagramAccountId) {
        results.instagram = { ok: false, error: "Compte Instagram Business non li\xE9 \xE0 la Page." };
      } else if (!isPublicHttpImage) {
        results.instagram = {
          ok: false,
          error: "Instagram n\xE9cessite une image publique HTTPS (ex: site d\xE9ploy\xE9 sur Vercel)."
        };
      } else {
        try {
          const createParams = new URLSearchParams({
            image_url: imageUrl,
            caption: fullCaption,
            access_token: cfg.pageAccessToken
          });
          const createRes = await fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.instagramAccountId)}/media`,
            { method: "POST", body: createParams }
          );
          const createData = await createRes.json();
          if (!createRes.ok || !createData.id || createData.error) {
            results.instagram = {
              ok: false,
              error: createData.error?.message || "\xC9chec cr\xE9ation m\xE9dia Instagram."
            };
          } else {
            const publishParams = new URLSearchParams({
              creation_id: createData.id,
              access_token: cfg.pageAccessToken
            });
            const pubRes = await fetch(
              `https://graph.facebook.com/v21.0/${encodeURIComponent(
                cfg.instagramAccountId
              )}/media_publish`,
              { method: "POST", body: publishParams }
            );
            const pubData = await pubRes.json();
            if (!pubRes.ok || pubData.error) {
              results.instagram = {
                ok: false,
                error: pubData.error?.message || "\xC9chec publication Instagram."
              };
            } else {
              results.instagram = { ok: true, postId: pubData.id };
            }
          }
        } catch (err) {
          results.instagram = { ok: false, error: err.message };
        }
      }
    }
    res.json({ results });
  })
);

// src/server/routes/mediaRoutes.ts
import crypto3 from "crypto";
import express, { Router as Router2 } from "express";
import fs2 from "fs";
import path2 from "path";
var mediaRouter = Router2();
var UPLOAD_DIR = path2.resolve(process.cwd(), "public", "uploads");
var MAX_FILE_BYTES = 5 * 1024 * 1024;
var MIME_TO_EXT = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg"
};
function ensureUploadDir() {
  if (!fs2.existsSync(UPLOAD_DIR)) {
    fs2.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}
function hasValidMagicBytes(buf, mimeType) {
  if (mimeType === "image/jpeg") {
    return buf.length >= 3 && buf[0] === 255 && buf[1] === 216 && buf[2] === 255;
  }
  if (mimeType === "image/png") {
    return buf.length >= 8 && buf[0] === 137 && buf[1] === 80 && buf[2] === 78 && buf[3] === 71;
  }
  if (mimeType === "image/webp") {
    return buf.length >= 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP";
  }
  if (mimeType === "image/svg+xml") {
    const text = buf.toString("utf8").toLowerCase();
    return text.includes("<svg") && !/<script|<foreignobject|<iframe|<object|<embed|<animate|<set|javascript:|on[a-z]+\s*=/i.test(text);
  }
  return false;
}
mediaRouter.use(express.json({ limit: "8mb" }));
mediaRouter.get(
  "/file/:fileName",
  asyncHandler(async (req, res) => {
    const rawName = sanitizeString(req.params.fileName, 140);
    if (!/^[a-z0-9\-]+\.(jpg|png|webp|svg)$/i.test(rawName)) {
      res.status(400).json({ error: "Invalid media filename." });
      return;
    }
    const asset = await serverDb.getMediaAsset(rawName);
    if (asset) {
      const buf = Buffer.from(asset.dataBase64, "base64");
      res.setHeader("Content-Type", asset.mimeType);
      res.setHeader("X-Content-Type-Options", "nosniff");
      if (asset.mimeType === "image/svg+xml") {
        res.setHeader("Content-Security-Policy", "sandbox");
      }
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      res.send(buf);
      return;
    }
    const localPath = path2.resolve(UPLOAD_DIR, rawName);
    if (localPath.startsWith(UPLOAD_DIR + path2.sep) && fs2.existsSync(localPath)) {
      res.setHeader("X-Content-Type-Options", "nosniff");
      if (rawName.toLowerCase().endsWith(".svg")) {
        res.setHeader("Content-Security-Policy", "sandbox");
      }
      res.sendFile(localPath);
      return;
    }
    res.status(404).json({ error: "Media file not found." });
  })
);
mediaRouter.post(
  "/upload",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const mimeType = sanitizeString(body.mimeType, 80).toLowerCase();
    const folderRaw = sanitizeString(body.folder, 40).toLowerCase();
    const dataBase64 = typeof body.dataBase64 === "string" ? body.dataBase64.trim() : "";
    const ext = MIME_TO_EXT[mimeType];
    if (!ext) {
      res.status(400).json({ error: "Unsupported image format. Allowed: JPG, PNG, WEBP, SVG." });
      return;
    }
    if (!dataBase64 || dataBase64.length > 75e5) {
      res.status(400).json({ error: "Image payload missing or exceeds 5 MB limit." });
      return;
    }
    const buffer = Buffer.from(dataBase64, "base64");
    if (buffer.length === 0 || buffer.length > MAX_FILE_BYTES) {
      res.status(400).json({ error: "Decoded image exceeds 5 MB maximum size." });
      return;
    }
    if (!hasValidMagicBytes(buffer, mimeType)) {
      res.status(400).json({ error: "Image file content does not match declared MIME type." });
      return;
    }
    const safeFolder = ["products", "categories", "brands", "homepage", "general"].includes(folderRaw) ? folderRaw : "general";
    const safeFileName = `${safeFolder}-${crypto3.randomUUID()}.${ext}`;
    if (process.env.DATABASE_URL?.trim()) {
      await serverDb.saveMediaAsset({
        storagePath: safeFileName,
        mimeType,
        dataBase64
      });
      res.status(201).json({
        url: `/api/media/file/${safeFileName}`,
        storagePath: safeFileName,
        sizeBytes: buffer.length,
        mimeType
      });
      return;
    }
    try {
      ensureUploadDir();
      const resolvedDest = path2.resolve(UPLOAD_DIR, safeFileName);
      if (!resolvedDest.startsWith(UPLOAD_DIR + path2.sep)) {
        res.status(400).json({ error: "Invalid file destination." });
        return;
      }
      fs2.writeFileSync(resolvedDest, buffer);
      res.status(201).json({
        url: `/uploads/${safeFileName}`,
        storagePath: safeFileName,
        sizeBytes: buffer.length,
        mimeType
      });
    } catch {
      res.status(503).json({
        error: "Stockage serveur indisponible : veuillez configurer DATABASE_URL (Neon) dans Vercel."
      });
    }
  })
);
mediaRouter.delete(
  "/:fileName",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const rawName = sanitizeString(req.params.fileName, 140);
    if (!/^[a-z0-9\-]+\.(jpg|png|webp|svg)$/i.test(rawName)) {
      res.status(400).json({ error: "Invalid media filename." });
      return;
    }
    if (process.env.DATABASE_URL?.trim()) {
      await serverDb.deleteMediaAsset(rawName);
      res.json({ ok: true });
      return;
    }
    ensureUploadDir();
    const targetPath = path2.resolve(UPLOAD_DIR, rawName);
    if (!targetPath.startsWith(UPLOAD_DIR + path2.sep)) {
      res.status(400).json({ error: "Invalid path." });
      return;
    }
    if (fs2.existsSync(targetPath)) {
      fs2.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  })
);

// src/server/routes/publicRoutes.ts
import { Router as Router3 } from "express";

// src/lib/priceDisplay.ts
function resolveProductPriceDisplay(product) {
  const base = Number.isFinite(product.priceMad) ? product.priceMad : 0;
  const secondary = typeof product.discountPriceMad === "number" && Number.isFinite(product.discountPriceMad) && product.discountPriceMad > 0 ? product.discountPriceMad : null;
  if (secondary !== null && secondary > base) {
    return { activePrice: base, crossedPrice: secondary };
  }
  if (secondary !== null && secondary < base) {
    return { activePrice: secondary, crossedPrice: base };
  }
  return { activePrice: base, crossedPrice: null };
}

// src/server/routes/publicRoutes.ts
var publicRouter = Router3();
publicRouter.get(
  "/health",
  asyncHandler(async (_req, res) => {
    res.json({
      ok: true,
      service: "STE SAM RISE API",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  })
);
publicRouter.get(
  "/site-bundle",
  asyncHandler(async (_req, res) => {
    const [
      allCategories,
      allBrands,
      allProducts,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings
    ] = await Promise.all([
      serverDb.listCategories(),
      serverDb.listBrands(),
      serverDb.listProducts({ publishedOnly: true }),
      serverDb.listHomepageSections(),
      serverDb.listWebsiteContent(),
      serverDb.getCompanySettings(),
      serverDb.listSeoSettings()
    ]);
    res.json({
      categories: allCategories.filter((c) => c.published),
      brands: allBrands.filter((b) => b.published),
      products: allProducts,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings
    });
  })
);
publicRouter.get(
  "/categories",
  asyncHandler(async (_req, res) => {
    const cats = await serverDb.listCategories();
    res.json({ categories: cats.filter((c) => c.published) });
  })
);
publicRouter.get(
  "/brands",
  asyncHandler(async (_req, res) => {
    const brands = await serverDb.listBrands();
    res.json({ brands: brands.filter((b) => b.published) });
  })
);
publicRouter.get(
  "/products",
  asyncHandler(async (req, res) => {
    const category = sanitizeString(req.query.category, 64);
    const query = sanitizeString(req.query.q, 120);
    const application = sanitizeString(req.query.application, 32);
    const featured = req.query.featured === "true";
    const products = await serverDb.listProducts({
      category: category || void 0,
      query: query || void 0,
      application: application || void 0,
      featured,
      publishedOnly: true
    });
    res.json({ products, total: products.length });
  })
);
publicRouter.get(
  "/products/:slug",
  asyncHandler(async (req, res) => {
    const slug = sanitizeString(req.params.slug, 100);
    if (!slug) {
      res.status(400).json({ error: "Invalid product identifier." });
      return;
    }
    const product = await serverDb.getProductBySlug(slug);
    if (!product || !product.published) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ product });
  })
);
publicRouter.post(
  "/inquiries",
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const fullName = sanitizeString(body.fullName, 120);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const subject = sanitizeString(body.subject, 160);
    const message = sanitizeString(body.message, 2e3);
    const language = isValidLanguage(body.language) ? body.language : "fr";
    if (fullName.length < 2) {
      res.status(400).json({ error: "Full name is required." });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: "Valid email address is required." });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: "Valid phone number is required." });
      return;
    }
    if (subject.length < 2 || message.length < 10) {
      res.status(400).json({ error: "Subject and message (min 10 chars) are required." });
      return;
    }
    const payload = { fullName, email, phone, subject, message, language };
    const saved = await serverDb.saveInquiry(payload);
    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt
    });
  })
);
publicRouter.post(
  "/whatsapp-orders",
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const productId = sanitizeString(body.productId, 64);
    const reference = sanitizeString(body.reference, 64);
    const variant = sanitizeString(body.variant, 100);
    const quantity = Number(body.quantity);
    const language = isValidLanguage(body.language) ? body.language : "fr";
    if (!productId || !reference || !variant || !Number.isInteger(quantity) || quantity < 1 || quantity > 1e4) {
      res.status(400).json({ error: "A valid product, variant, and quantity are required." });
      return;
    }
    const products = await serverDb.listProducts({ publishedOnly: true });
    const product = products.find((candidate) => candidate.id === productId && candidate.reference === reference);
    if (!product || product.availabilityStatus === "out_of_stock") {
      res.status(400).json({ error: "This product cannot be ordered at the moment." });
      return;
    }
    const saved = await serverDb.saveQuote({
      fullName: "Commande WhatsApp",
      email: "",
      phone: "",
      language,
      notes: "Commande directe via WhatsApp; aucune coordonn\xE9e client fournie.",
      items: [
        {
          productId: product.id,
          reference: product.reference,
          productNameFr: product.name.fr,
          productNameAr: product.name.ar,
          variant,
          quantity,
          unitPriceMad: resolveProductPriceDisplay(product).activePrice
        }
      ]
    });
    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt,
      estimatedTotalMad: saved.estimatedTotalMad
    });
  })
);
publicRouter.post(
  "/quotes",
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const fullName = sanitizeString(body.fullName, 120);
    const company = sanitizeString(body.company, 140);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const city = sanitizeString(body.city, 80);
    const notes = sanitizeString(body.notes, 1500);
    const language = isValidLanguage(body.language) ? body.language : "fr";
    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (fullName.length < 2) {
      res.status(400).json({ error: "Valid full name is required." });
      return;
    }
    if (email && !isValidEmail(email)) {
      res.status(400).json({ error: "Valid email address is required." });
      return;
    }
    if (phone && !isValidPhone(phone)) {
      res.status(400).json({ error: "Valid phone number is required." });
      return;
    }
    if (!email && !phone && !city) {
      res.status(400).json({ error: "City, phone, or email is required." });
      return;
    }
    if (rawItems.length === 0 || rawItems.length > 50) {
      res.status(400).json({ error: "Quote request must contain between 1 and 50 items." });
      return;
    }
    const items = rawItems.map((item) => {
      const record = item ?? {};
      const productId = sanitizeString(record.productId, 64);
      const reference = sanitizeString(record.reference, 64);
      const variant = sanitizeString(record.variant, 100);
      const quantity = Math.min(Math.max(Math.round(Number(record.quantity) || 1), 1), 1e5);
      return { productId, reference, variant, quantity };
    }).filter((item) => item.productId && item.reference);
    if (items.length === 0) {
      res.status(400).json({ error: "No valid catalog items provided." });
      return;
    }
    const payload = {
      fullName,
      company: company || void 0,
      email,
      phone,
      city: city || void 0,
      notes: notes || void 0,
      language,
      items
    };
    const saved = await serverDb.saveQuote(payload);
    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt,
      estimatedTotalMad: saved.estimatedTotalMad
    });
  })
);
function escapeCsvCell(value) {
  const clean = value.replace(/[\r\n]+/g, " ").trim();
  const safe = /^[=+\-@]/.test(clean) ? `'${clean}` : clean;
  return `"${safe.replace(/"/g, '""')}"`;
}
publicRouter.get(
  "/catalog-feed.csv",
  asyncHandler(async (req, res) => {
    const [products, brands, settings] = await Promise.all([
      serverDb.listProducts({ publishedOnly: true }),
      serverDb.listBrands(),
      serverDb.getCompanySettings()
    ]);
    const host = req.get("x-forwarded-host") || req.get("host") || "www.stesamrise.com";
    const proto = req.get("x-forwarded-proto") || req.protocol || "https";
    const envOrigin = process.env.APP_URL?.trim();
    const origin = envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
    const currency = settings.currency || "MAD";
    const brandMap = new Map(brands.map((b) => [b.id, b.name.fr]));
    const header = [
      "id",
      "title",
      "description",
      "availability",
      "condition",
      "price",
      "sale_price",
      "link",
      "image_link",
      "brand",
      "product_type"
    ].join(",");
    const lines = products.map((p) => {
      const { activePrice, crossedPrice } = resolveProductPriceDisplay(p);
      const regularPrice = crossedPrice ?? activePrice;
      const salePrice = crossedPrice !== null ? activePrice : null;
      const availability = p.availabilityStatus === "out_of_stock" ? "out of stock" : p.availabilityStatus === "on_order" ? "available for order" : "in stock";
      const rawImg = p.image && !p.image.startsWith("data:") ? p.image : "/assets/ste-sam-rise-logo.jpg";
      const imageLink = rawImg.startsWith("/") ? `${origin}${rawImg}` : rawImg;
      const productLink = `${origin}/products/${p.slug}`;
      const brandName = p.brandId && brandMap.get(p.brandId) || "STE SAM RISE";
      return [
        escapeCsvCell(p.reference || p.id),
        escapeCsvCell(p.name.fr.slice(0, 200)),
        escapeCsvCell((p.shortDescription.fr || p.name.fr).slice(0, 9999)),
        escapeCsvCell(availability),
        escapeCsvCell("new"),
        escapeCsvCell(`${regularPrice.toFixed(2)} ${currency}`),
        escapeCsvCell(salePrice !== null ? `${salePrice.toFixed(2)} ${currency}` : ""),
        escapeCsvCell(productLink),
        escapeCsvCell(imageLink),
        escapeCsvCell(brandName),
        escapeCsvCell(p.categoryId)
      ].join(",");
    });
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=900");
    res.send(`\uFEFF${header}
${lines.join("\n")}`);
  })
);
function escapeHtmlAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
async function renderProductShareHtml(req, res, rawSlug) {
  const slug = sanitizeString(rawSlug, 140);
  const product = slug ? await serverDb.getProductBySlug(slug) : void 0;
  const settings = await serverDb.getCompanySettings();
  const host = req.get("x-forwarded-host") || req.get("host") || "www.stesamrise.com";
  const proto = req.get("x-forwarded-proto") || req.protocol || "https";
  const envOrigin = process.env.APP_URL?.trim();
  const origin = envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
  const currency = settings.currency || "MAD";
  if (!product || !product.published) {
    res.redirect(302, `${origin}/products`);
    return;
  }
  const title = `${product.name.fr} (${product.reference}) \u2014 ${product.priceMad} ${currency} | STE SAM RISE`;
  const description = product.shortDescription.fr || `${product.name.fr} \u2014 ${product.priceMad} ${currency} sur STE SAM RISE`;
  const rawImg = product.image || "/assets/ste-sam-rise-logo.jpg";
  const imageUrl = rawImg.startsWith("/") ? `${origin}${rawImg}` : rawImg;
  const productUrl = `${origin}/products/${product.slug}`;
  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtmlAttr(title)}</title>
  <meta name="description" content="${escapeHtmlAttr(description)}" />
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="STE SAM RISE" />
  <meta property="og:title" content="${escapeHtmlAttr(title)}" />
  <meta property="og:description" content="${escapeHtmlAttr(description)}" />
  <meta property="og:url" content="${escapeHtmlAttr(productUrl)}" />
  <meta property="og:image" content="${escapeHtmlAttr(imageUrl)}" />
  <meta property="og:image:alt" content="${escapeHtmlAttr(product.name.fr)}" />
  <meta property="product:price:amount" content="${product.priceMad.toFixed(2)}" />
  <meta property="product:price:currency" content="${escapeHtmlAttr(currency)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtmlAttr(title)}" />
  <meta name="twitter:description" content="${escapeHtmlAttr(description)}" />
  <meta name="twitter:image" content="${escapeHtmlAttr(imageUrl)}" />
  <meta http-equiv="refresh" content="0;url=${escapeHtmlAttr(productUrl)}" />
</head>
<body>
  <p>Redirection vers <a href="${escapeHtmlAttr(productUrl)}">${escapeHtmlAttr(product.name.fr)}</a>...</p>
</body>
</html>`;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300");
  res.send(html);
}
publicRouter.get(
  "/index",
  asyncHandler(async (req, res) => {
    if (typeof req.query.shareSlug === "string" && req.query.shareSlug) {
      await renderProductShareHtml(req, res, req.query.shareSlug);
      return;
    }
    res.status(404).json({ error: "API endpoint not found." });
  })
);
publicRouter.get(
  "/share/:slug",
  asyncHandler(async (req, res) => {
    await renderProductShareHtml(req, res, req.params.slug);
  })
);
function getPublicOrigin(req) {
  const host = req.get("x-forwarded-host") || req.get("host") || "www.stesamrise.com";
  const proto = req.get("x-forwarded-proto") || req.protocol || "https";
  const envOrigin = process.env.APP_URL?.trim();
  return envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
}
async function renderSitemapXml(req, res) {
  const origin = getPublicOrigin(req);
  const products = await serverDb.listProducts({ publishedOnly: true });
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const staticPaths = [
    { path: "/", priority: "1.0", changefreq: "daily" },
    { path: "/products", priority: "0.9", changefreq: "daily" },
    { path: "/categories", priority: "0.8", changefreq: "weekly" },
    { path: "/brands", priority: "0.7", changefreq: "weekly" },
    { path: "/about", priority: "0.7", changefreq: "monthly" },
    { path: "/contact", priority: "0.8", changefreq: "monthly" }
  ];
  const urls = staticPaths.map(
    (entry) => `  <url>
    <loc>${escapeHtmlAttr(`${origin}${entry.path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  );
  for (const p of products) {
    const lastmod = (p.updatedAt || p.createdAt || "").split("T")[0] || today;
    urls.push(
      `  <url>
    <loc>${escapeHtmlAttr(`${origin}/products/${p.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    );
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join(
    "\n"
  )}
</urlset>`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=1800");
  res.send(xml);
}
function renderRobotsTxt(req, res) {
  const origin = getPublicOrigin(req);
  const txt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin/login",
    "Disallow: /api/admin",
    "",
    `Sitemap: ${origin}/sitemap.xml`
  ].join("\n");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.send(txt);
}
publicRouter.get(
  "/sitemap.xml",
  asyncHandler(async (req, res) => {
    await renderSitemapXml(req, res);
  })
);
publicRouter.get("/robots.txt", (req, res) => {
  renderRobotsTxt(req, res);
});

// src/server/app.ts
function createRateLimiter(windowMs, maxRequests) {
  const hits = /* @__PURE__ */ new Map();
  return (req, res, next) => {
    const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.ip || "unknown";
    const now = Date.now();
    const record = hits.get(ip);
    if (!record || record.resetAt <= now) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      if (hits.size > 5e3) {
        for (const [k, v] of hits) {
          if (v.resetAt <= now) hits.delete(k);
        }
      }
      next();
      return;
    }
    if (record.count >= maxRequests) {
      res.status(429).json({ error: "Too many requests. Please try again later." });
      return;
    }
    record.count += 1;
    next();
  };
}
function createApp() {
  const app2 = express2();
  app2.disable("x-powered-by");
  app2.set("trust proxy", 1);
  app2.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    next();
  });
  app2.use("/api/media", mediaRouter);
  app2.use(express2.json({ limit: "512kb" }));
  app2.use((req, res, next) => {
    if (req.query.seoFile === "sitemap" || req.path === "/sitemap.xml") {
      void renderSitemapXml(req, res).catch(next);
      return;
    }
    if (req.query.seoFile === "robots" || req.path === "/robots.txt") {
      renderRobotsTxt(req, res);
      return;
    }
    if (typeof req.query.shareSlug === "string" && req.query.shareSlug.trim()) {
      void renderProductShareHtml(req, res, req.query.shareSlug).catch(next);
      return;
    }
    next();
  });
  const uploadsDir = path3.resolve(process.cwd(), "public", "uploads");
  if (fs3.existsSync(uploadsDir)) {
    app2.use(
      "/uploads",
      express2.static(uploadsDir, {
        setHeaders: (res, filePath) => {
          res.setHeader("X-Content-Type-Options", "nosniff");
          if (filePath.toLowerCase().endsWith(".svg")) {
            res.setHeader("Content-Security-Policy", "sandbox");
          }
        }
      })
    );
  }
  const authLimiter = createRateLimiter(15 * 60 * 1e3, 20);
  const submitLimiter = createRateLimiter(15 * 60 * 1e3, 30);
  app2.use("/api/admin/login", authLimiter);
  app2.use("/api/admin/bootstrap", authLimiter);
  app2.use("/api/inquiries", submitLimiter);
  app2.use("/api/quotes", submitLimiter);
  app2.use("/api/whatsapp-orders", submitLimiter);
  app2.use("/api", publicRouter);
  app2.use("/api/admin", adminRouter);
  app2.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });
  app2.use((err, _req, res, _next) => {
    console.error("Server error:", err.message);
    res.status(500).json({ error: "Internal server error." });
  });
  return app2;
}

// src/server/apiEntry.ts
var app = createApp();
var apiEntry_default = app;
export {
  apiEntry_default as default
};
