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
  }
];

// src/shared/catalogData.ts
var CATEGORIES = SEED_CATEGORIES;
var PRODUCTS = SEED_PRODUCTS;
var PARTNER_BRANDS = SEED_BRANDS;

// src/server/database.ts
var DATA_DIR = path.resolve(process.cwd(), "data");
var DB_FILE = path.join(DATA_DIR, "samgold-db.json");
function cloneSeed() {
  return {
    version: 1,
    adminCredentialHash: null,
    categories: JSON.parse(JSON.stringify(CATEGORIES)),
    brands: JSON.parse(JSON.stringify(PARTNER_BRANDS)),
    products: JSON.parse(JSON.stringify(PRODUCTS)),
    inquiries: [],
    quotes: []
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
    const existingCats = await sql`SELECT COUNT(*)::int AS count FROM categories`;
    if ((existingCats[0]?.count ?? 0) === 0) {
      for (let i = 0; i < CATEGORIES.length; i++) {
        const cat = CATEGORIES[i];
        await sql`
          INSERT INTO categories (id, sort_order, data)
          VALUES (${cat.id}, ${i}, ${JSON.stringify(cat)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
    const existingBrands = await sql`SELECT COUNT(*)::int AS count FROM brands`;
    if ((existingBrands[0]?.count ?? 0) === 0) {
      for (let i = 0; i < PARTNER_BRANDS.length; i++) {
        const brand = PARTNER_BRANDS[i];
        await sql`
          INSERT INTO brands (id, sort_order, data)
          VALUES (${brand.id}, ${i}, ${JSON.stringify(brand)}::jsonb)
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
    const existingProducts = await sql`SELECT COUNT(*)::int AS count FROM products`;
    if ((existingProducts[0]?.count ?? 0) === 0) {
      for (let i = 0; i < PRODUCTS.length; i++) {
        const product = PRODUCTS[i];
        await sql`
          INSERT INTO products (id, slug, sort_order, data)
          VALUES (${product.id}, ${product.slug}, ${i}, ${JSON.stringify(product)}::jsonb)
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
          this.localState = {
            version: parsed.version ?? 1,
            adminCredentialHash: typeof parsed.adminCredentialHash === "string" ? parsed.adminCredentialHash : null,
            categories: parsed.categories,
            brands: parsed.brands,
            products: parsed.products,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : []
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
  async listCategories() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM categories ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().categories;
  }
  async listBrands() {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM brands ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data);
    }
    return this.getLocalState().brands;
  }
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
    const created = {
      ...input,
      id,
      relatedIds: sameCategory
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
  async updateProduct(id, patch) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const current2 = await this.getProductById(id);
      if (!current2) return null;
      const updated2 = {
        ...current2,
        ...patch,
        name: patch.name ? { ...current2.name, ...patch.name } : current2.name,
        shortDescription: patch.shortDescription ? { ...current2.shortDescription, ...patch.shortDescription } : current2.shortDescription,
        priceUnit: patch.priceUnit ? { ...current2.priceUnit, ...patch.priceUnit } : current2.priceUnit
      };
      await this.sql`
        UPDATE products SET data = ${JSON.stringify(updated2)}::jsonb WHERE id = ${id}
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
      name: patch.name ? { ...current.name, ...patch.name } : current.name,
      shortDescription: patch.shortDescription ? { ...current.shortDescription, ...patch.shortDescription } : current.shortDescription,
      priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit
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
  async saveInquiry(payload) {
    const record = {
      ...payload,
      ticketId: `INQ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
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
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data;
      if (!current) return null;
      const updated = { ...current, status };
      await this.sql`
        UPDATE inquiries SET data = ${JSON.stringify(updated)}::jsonb WHERE ticket_id = ${ticketId}
      `;
      return updated;
    }
    const state = this.getLocalState();
    const target = state.inquiries.find((i) => i.ticketId === ticketId);
    if (!target) return null;
    target.status = status;
    this.persistLocal(state);
    return target;
  }
  async saveQuote(payload) {
    const products = await this.listProducts();
    const estimatedTotalMad = payload.items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId) || products.find((p) => p.reference === item.reference);
      const hasDiscount = product && typeof product.discountPriceMad === "number" && product.discountPriceMad > 0 && product.discountPriceMad < product.priceMad;
      const unitPrice = product ? hasDiscount ? product.discountPriceMad : product.priceMad : 0;
      return sum + Math.round(unitPrice * item.quantity * 100) / 100;
    }, 0);
    const record = {
      ...payload,
      ticketId: `DEV-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      type: "quote",
      status: "pending",
      estimatedTotalMad: Number(estimatedTotalMad.toFixed(2)),
      itemsCount: payload.items.length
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
  async updateQuoteStatus(ticketId, status) {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data;
      if (!current) return null;
      const updated = { ...current, status };
      await this.sql`
        UPDATE quotes SET data = ${JSON.stringify(updated)}::jsonb WHERE ticket_id = ${ticketId}
      `;
      return updated;
    }
    const state = this.getLocalState();
    const target = state.quotes.find((q) => q.ticketId === ticketId);
    if (!target) return null;
    target.status = status;
    this.persistLocal(state);
    return target;
  }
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
        pendingQuotesCount: quotes.filter((q) => q.status === "pending").length,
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
      pendingQuotesCount: state.quotes.filter((q) => q.status === "pending").length,
      newInquiriesCount: state.inquiries.filter((i) => i.status === "new").length,
      storageMode: "local-json"
    };
  }
};
var serverDb = new ServerDatabase();

// src/server/auth.ts
var SESSION_SECRET = process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16 ? process.env.ADMIN_SESSION_SECRET : crypto2.randomBytes(32).toString("hex");
var TOKEN_TTL_MS = 1e3 * 60 * 60 * 8;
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
  return Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
}
async function isAdminInitialized() {
  return hasEnvPasscode() || Boolean(await serverDb.getAdminHash());
}
async function verifyAdminPasscode(candidate) {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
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
function issueAdminToken() {
  const payload = Buffer.from(
    JSON.stringify({
      role: "admin",
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto2.randomBytes(8).toString("hex")
    })
  ).toString("base64url");
  const sig = crypto2.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function verifyAdminToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto2.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto2.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return decoded.role === "admin" && typeof decoded.exp === "number" && decoded.exp > Date.now();
  } catch {
    return false;
  }
}
function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  const token = authHeader.slice(7).trim();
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
var ALLOWED_SCHEMATICS = [
  "bolt",
  "screw",
  "nut",
  "washer",
  "anchor",
  "bracket",
  "enclosure",
  "cable",
  "switch",
  "socket",
  "breaker",
  "led",
  "pendant",
  "wallLamp",
  "deskLamp"
];
var DEFAULT_CATEGORY_IMAGES = {
  "suspensions-modernes": "/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg",
  "appliques-murales": "/src/assets/images/product_modern_wall_lamp_1796317949237.jpg",
  "lampes-bureau-table": "/src/assets/images/product_modern_table_lamp_1796317949932.jpg",
  "materiel-electrique": "/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg",
  "cables-fils": "/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg",
  "interrupteurs-prises": "/src/assets/images/cat_switches_led_lighting_1796311422917.jpg",
  "disjoncteurs-protection": "/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg",
  "eclairage-led": "/src/assets/images/cat_switches_led_lighting_1796311422917.jpg"
};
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
      res.status(403).json({ error: "Admin bootstrap is disabled in production. Configure ADMIN_PASSCODE in environment variables." });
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
    res.status(201).json({ token });
  })
);
adminRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    if (!await isAdminInitialized()) {
      res.status(400).json({ error: "Admin passcode is not configured yet." });
      return;
    }
    const body = req.body ?? {};
    const passcode = sanitizeString(body.passcode, 128);
    if (!passcode || !await verifyAdminPasscode(passcode)) {
      res.status(401).json({ error: "Invalid admin passcode." });
      return;
    }
    const token = issueAdminToken();
    res.json({ token });
  })
);
adminRouter.get(
  "/overview",
  requireAdminAuth,
  asyncHandler(async (_req, res) => {
    const [stats, categories, products, quotes, inquiries] = await Promise.all([
      serverDb.getStats(),
      serverDb.listCategories(),
      serverDb.listProducts(),
      serverDb.listQuotes(),
      serverDb.listInquiries()
    ]);
    res.json({
      stats,
      categories,
      products,
      quotes,
      inquiries
    });
  })
);
adminRouter.post(
  "/products",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const body = req.body ?? {};
    const reference = sanitizeString(body.reference, 40).toUpperCase();
    const categoryId = sanitizeString(body.categoryId, 64);
    const nameFr = sanitizeString(body.nameFr, 140);
    const nameAr = sanitizeString(body.nameAr, 140) || nameFr;
    const shortDescFr = sanitizeString(body.shortDescriptionFr, 320);
    const shortDescAr = sanitizeString(body.shortDescriptionAr, 320) || shortDescFr;
    const priceMad = Number(body.priceMad);
    const unitFr = sanitizeString(body.priceUnitFr, 40) || "pi\xE8ce";
    const unitAr = sanitizeString(body.priceUnitAr, 40) || "\u0642\u0637\u0639\u0629";
    const featured = Boolean(body.featured);
    const application = body.application === "industrial" || body.application === "residential" ? body.application : "both";
    const schematicRaw = sanitizeString(body.schematic, 24);
    const schematic = ALLOWED_SCHEMATICS.includes(schematicRaw) ? schematicRaw : "led";
    if (reference.length < 3 || nameFr.length < 3 || !Number.isFinite(priceMad) || priceMad <= 0) {
      res.status(400).json({
        error: "Valid reference, French name, and positive MAD price are required."
      });
      return;
    }
    const categories = await serverDb.listCategories();
    const categoryExists = categories.some((c) => c.id === categoryId);
    if (!categoryExists) {
      res.status(400).json({ error: "Invalid categoryId." });
      return;
    }
    const baseSlug = slugify(`${nameFr}-${reference}`) || `item-${Date.now()}`;
    const existingBySlug = await serverDb.getProductBySlug(baseSlug);
    const slug = existingBySlug ? `${baseSlug}-${Date.now()}` : baseSlug;
    const image = DEFAULT_CATEGORY_IMAGES[categoryId] || "/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg";
    const created = await serverDb.createProduct({
      slug,
      reference,
      categoryId,
      featured,
      published: true,
      stockQuantity: 25,
      availabilityStatus: "in_stock",
      isDemo: false,
      application,
      name: { fr: nameFr, ar: nameAr },
      shortDescription: {
        fr: shortDescFr || nameFr,
        ar: shortDescAr || nameAr
      },
      detailedDescription: {
        fr: shortDescFr || nameFr,
        ar: shortDescAr || nameAr
      },
      image,
      imageFocus: "object-center",
      schematic,
      priceMad: Number(priceMad.toFixed(2)),
      priceUnit: { fr: unitFr, ar: unitAr },
      variants: ["Standard"],
      specs: [
        {
          label: { fr: "R\xE9f\xE9rence", ar: "\u0627\u0644\u0645\u0631\u062C\u0639" },
          value: { fr: reference, ar: reference }
        }
      ]
    });
    res.status(201).json({ product: created });
  })
);
adminRouter.patch(
  "/products/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 64);
    const body = req.body ?? {};
    const patch = {};
    if (body.priceMad !== void 0) {
      const num = Number(body.priceMad);
      if (!Number.isFinite(num) || num <= 0 || num > 1e6) {
        res.status(400).json({ error: "Price in MAD must be a positive number." });
        return;
      }
      patch.priceMad = Number(num.toFixed(2));
    }
    if (typeof body.featured === "boolean") {
      patch.featured = body.featured;
    }
    if (typeof body.nameFr === "string" && typeof body.nameAr === "string") {
      const fr = sanitizeString(body.nameFr, 140);
      const ar = sanitizeString(body.nameAr, 140);
      if (fr.length >= 2 && ar.length >= 2) {
        patch.name = { fr, ar };
      }
    }
    const updated = await serverDb.updateProduct(id, patch);
    if (!updated) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ product: updated });
  })
);
adminRouter.delete(
  "/products/:id",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const id = sanitizeString(req.params.id, 64);
    const deleted = await serverDb.deleteProduct(id);
    if (!deleted) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ ok: true });
  })
);
adminRouter.patch(
  "/quotes/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 40);
    const body = req.body ?? {};
    const status = sanitizeString(body.status, 24);
    if (!["pending", "reviewed", "sent", "closed"].includes(status)) {
      res.status(400).json({ error: "Invalid quote status." });
      return;
    }
    const updated = await serverDb.updateQuoteStatus(ticketId, status);
    if (!updated) {
      res.status(404).json({ error: "Quote not found." });
      return;
    }
    res.json({ quote: updated });
  })
);
adminRouter.patch(
  "/inquiries/:ticketId",
  requireAdminAuth,
  asyncHandler(async (req, res) => {
    const ticketId = sanitizeString(req.params.ticketId, 40);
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

// src/server/routes/mediaRoutes.ts
import crypto4 from "crypto";
import express, { Router as Router2 } from "express";
import fs2 from "fs";
import path2 from "path";

// src/server/firebaseTokenVerify.ts
import crypto3 from "crypto";
var firebaseConfig = {
  projectId: process.env.FIREBASE_PROJECT_ID || "gen-lang-client-0198873667",
  firestoreDatabaseId: process.env.FIREBASE_DATABASE_ID || "ai-studio-atlasfixnergie-e5d8551c-3ac5-4cd9-9b3f-75240e52a0db"
};
var CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
var BOOTSTRAPPED_ADMIN_EMAILS = /* @__PURE__ */ new Set([
  "ossamaaiweb@gmail.com",
  "badreddineelmassoudi@gmail.com"
]);
var certCache = null;
async function fetchGooglePublicCerts() {
  if (certCache && certCache.expiresAt > Date.now()) {
    return certCache.certs;
  }
  const res = await fetch(CERTS_URL);
  if (!res.ok) {
    throw new Error("Unable to load Google public certificates.");
  }
  const cacheControl = res.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1e3 : 3600 * 1e3;
  const certs = await res.json();
  certCache = {
    certs,
    expiresAt: Date.now() + Math.max(ttlMs, 6e4)
  };
  return certs;
}
async function verifyFirebaseIdToken(idToken) {
  const parts = idToken.split(".");
  if (parts.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = parts;
  let header;
  let payload;
  try {
    header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8"));
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (header.alg !== "RS256" || !header.kid) return null;
  const nowSec = Math.floor(Date.now() / 1e3);
  const expectedIssuer = `https://securetoken.google.com/${firebaseConfig.projectId}`;
  if (payload.aud !== firebaseConfig.projectId || payload.iss !== expectedIssuer || !payload.sub || typeof payload.exp !== "number" || payload.exp <= nowSec || typeof payload.iat !== "number" || payload.iat > nowSec + 300) {
    return null;
  }
  const certs = await fetchGooglePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) return null;
  const verifier = crypto3.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = Buffer.from(sigB64, "base64url");
  if (!verifier.verify(certPem, signature)) {
    return null;
  }
  const email = (payload.email || "").toLowerCase();
  if (!email || payload.email_verified !== true) {
    return null;
  }
  return {
    uid: payload.sub,
    email,
    emailVerified: true
  };
}
async function checkAdminViaFirestoreRest(idToken, uid, email) {
  if (BOOTSTRAPPED_ADMIN_EMAILS.has(email)) return true;
  const base = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
  try {
    const profileRes = await fetch(`${base}/profiles/${encodeURIComponent(uid)}`, {
      headers: { Authorization: `Bearer ${idToken}` }
    });
    if (profileRes.ok) {
      const doc = await profileRes.json();
      const active = doc.fields?.active?.booleanValue === true;
      const role = doc.fields?.role?.stringValue || "";
      if (active && ["super_admin", "admin", "editor"].includes(role)) {
        return true;
      }
    }
    const inviteRes = await fetch(`${base}/admin_invites/${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${idToken}` }
    });
    if (inviteRes.ok) {
      const inviteDoc = await inviteRes.json();
      if (inviteDoc.fields?.active?.booleanValue === true) {
        return true;
      }
    }
  } catch {
    return false;
  }
  return false;
}
async function requireFirebaseAdmin(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  const token = authHeader.slice(7).trim();
  try {
    const verified = await verifyFirebaseIdToken(token);
    if (!verified) {
      res.status(401).json({ error: "Invalid or expired Firebase ID token." });
      return;
    }
    const authorized = await checkAdminViaFirestoreRest(token, verified.uid, verified.email);
    if (!authorized) {
      res.status(403).json({ error: "Administrator privileges required." });
      return;
    }
    req.firebaseUser = verified;
    next();
  } catch (err) {
    console.error("Firebase token check failed:", err);
    res.status(401).json({ error: "Unable to verify authentication token." });
  }
}

// src/server/routes/mediaRoutes.ts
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
    return text.includes("<svg") && !/<script|<foreignobject|<iframe|<object|<embed|javascript:|on[a-z]+\s*=/i.test(text);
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
      res.sendFile(localPath);
      return;
    }
    res.status(404).json({ error: "Media file not found." });
  })
);
mediaRouter.post(
  "/upload",
  requireFirebaseAdmin,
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
    const safeFileName = `${safeFolder}-${crypto4.randomUUID()}.${ext}`;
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
        error: "Stockage serveur indisponible : veuillez configurer DATABASE_URL (Neon) dans Vercel ou activer Firebase Storage."
      });
    }
  })
);
mediaRouter.delete(
  "/:fileName",
  requireFirebaseAdmin,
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
var publicRouter = Router3();
publicRouter.get(
  "/health",
  asyncHandler(async (_req, res) => {
    res.json({
      ok: true,
      service: "STE SAM RISE API",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      stats: await serverDb.getStats()
    });
  })
);
publicRouter.get(
  "/categories",
  asyncHandler(async (_req, res) => {
    res.json({ categories: await serverDb.listCategories() });
  })
);
publicRouter.get(
  "/brands",
  asyncHandler(async (_req, res) => {
    res.json({ brands: await serverDb.listBrands() });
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
      featured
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
    if (!product) {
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
    if (fullName.length < 2 || !isValidEmail(email) || !isValidPhone(phone)) {
      res.status(400).json({ error: "Valid contact details (name, email, phone) are required." });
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
    next();
  });
  app2.use("/api/media", mediaRouter);
  app2.use(express2.json({ limit: "150kb" }));
  const uploadsDir = path3.resolve(process.cwd(), "public", "uploads");
  if (fs3.existsSync(uploadsDir)) {
    app2.use("/uploads", express2.static(uploadsDir));
  }
  const authLimiter = createRateLimiter(15 * 60 * 1e3, 20);
  const submitLimiter = createRateLimiter(15 * 60 * 1e3, 30);
  app2.use("/api/admin/login", authLimiter);
  app2.use("/api/admin/bootstrap", authLimiter);
  app2.use("/api/inquiries", submitLimiter);
  app2.use("/api/quotes", submitLimiter);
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
