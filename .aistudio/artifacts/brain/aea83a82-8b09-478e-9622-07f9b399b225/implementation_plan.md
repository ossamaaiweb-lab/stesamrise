# AtlasFix & Énergie — Bilingual Industrial & Electrical Supplies Platform

A modern, bilingual (French LTR / Arabic RTL) corporate website and technical product catalog for a Moroccan distributor of industrial fasteners, hardware, electrical equipment, cables, protection gear, and LED lighting. It pairs an international industrial aesthetic inspired by Fabory and Würth with an Express API backend structured for future database and admin expansion.

## User Review & Critical Decisions

> [!IMPORTANT]
> The architecture and design incorporate your confirmed Phase 1 preferences and apply our recommended quote workflow for the skipped question. Review these choices before clicking Proceed.

- **Confirmed Brand Identity**: Bespoke editable brand **AtlasFix & Énergie** (**أطلس فيكس وإنيرجي** in Arabic), centralized in a single brand configuration module so you can swap the company name, logo, WhatsApp number, email, and Casablanca/Morocco contact details at any time without touching page layouts.
- **Confirmed Backend Architecture**: Express API server integrated with Vite (`server.ts`), exposing typed endpoints for catalog browsing, search filtering, contact inquiries, and multi-item quote requests through an abstract repository layer ready for a future database or admin dashboard.
- **Recommended Quote Flow (Applied)**: A **Multi-Item Quote List ("Liste de devis" / "قائمة عرض السعر")** slide-over drawer combined with a single-product quote modal and direct prefilled WhatsApp inquiries—giving B2B buyers and residential clients a frictionless quoting workflow without displaying fabricated prices.
- **Demonstration Data Transparency**: Sample products, partner brand slots, and contact coordinates are explicitly labeled as demonstration/editable placeholders until your real catalog and partnerships are supplied.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers a complete multi-view corporate web platform featuring a conversion-focused Home Page, About Us presentation, searchable & filterable Products Catalog, rich Product Detail pages with technical tables and variants, dedicated Categories overview, Partner Brands showcase, validated Contact & Map page, a persistent Quote List drawer, and a global floating WhatsApp button.
- **Target Audience & Context**:
  - *B2B Procurement & Industrial Contractors*: Engineers, construction firms, maintenance teams, and electricians in Morocco sourcing certified-grade bolts, anchors, cables, and circuit breakers in bulk.
  - *Residential & Retail Customers*: Homeowners and tradespeople looking for reliable switches, sockets, domestic electrical equipment, and LED lighting.
- **Key Value**: Bridges industrial catalog rigor (clear SKU references, DIN/ISO-style sample dimension variants, clean technical tables) with seamless bilingual FR/AR switching and instant quote/WhatsApp conversion.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **First-Visit Discovery & Language Switching**:
   - Arrives in French (LTR) by default with `Plus Jakarta Sans` headings/body.
   - Clicking `FR | AR` in the sticky header immediately switches all routes, navigation, catalog items, forms, SEO metadata, and WhatsApp prefill copy to Modern Standard Arabic (`IBM Plex Sans Arabic`), flips `dir="rtl"`, mirrors directional arrows/chevrons/drawers, and persists the choice across reloads.
2. **Catalog Search, Filtering & Product Inspection**:
   - Visitors can enter via the Hero CTA, one of the 8 Category Cards, or the Products nav link.
   - On the Products view, live keyword search (matching French & Arabic titles, descriptions, and references) and category/application filters refine the grid with smooth transitions and tabular SKU references.
   - Clicking any item opens its Product Detail view showing a large gallery frame, SKU reference, size/material variants, technical specifications table, related items, a WhatsApp product inquiry button, and an "Add to Quote List" action.
3. **Multi-Item Quote & Contact Submission**:
   - Adding items increments the Quote List drawer counter; opening the drawer lets buyers adjust quantities, remove items, and submit their project quote request to the Express backend (`POST /api/quotes`) or send the formatted item list directly via WhatsApp.
   - On the Contact page, clients submit validated inquiries (`POST /api/inquiries`) with instant field-level validation, loading states, and confirmation feedback.

### Visual Identity & Theme

- **Aesthetic Direction**: Architectural Industrial Precision (Fabory / Würth clarity). Crisp geometric surfaces, hairline dividers, high-contrast studio hardware photography, and zero decorative clutter or fake telemetry.
- **Color Palette (60-30-10 Discipline)**:
  - *60% Neutral Canvas*: Crisp White (`#FFFFFF`) and Cool Industrial Gray (`#F4F6F8`) for catalog cards and alternating rest sections.
  - *30% Structural Navy & Borders*: Deep Corporate Navy (`#10243A`) for authority sections, dark hero scrims, and footer; cool slate hairline borders (`#E2E8F0`) for single-elevation cards.
  - *10% Focused Accents*: Industrial Blue (`#1769AA`) for interactive links, active category filters, and secondary actions; Safety Orange (`#F28C28`) reserved strictly for primary high-intent CTAs ("Demander un devis", active Quote badge, primary conversion buttons).
- **Typography & Hierarchy**:
  - *French / Latin*: `Plus Jakarta Sans` (Weights 400, 600, 700) with `text-wrap: balance` on display headlines (`clamp(2.25rem, 4vw, 3.75rem)`).
  - *Arabic*: `IBM Plex Sans Arabic` (Weights 400, 600, 700) tuned for optical balance at equivalent line-heights (`1.6` body, `1.25` headings).
  - *Technical References & Spec Tables*: `JetBrains Mono` with `font-variant-numeric: tabular-nums` for SKUs, thread diameters, and amp ratings.
- **Top Bar & Layout Rhythm**:
  - Clean single-row sticky header respecting the 3-zone structure: single-line geometric brand emblem + wordmark (`AtlasFix & Énergie`), concise single-line text navigation (`Accueil`, `À propos`, `Produits`, `Catégories`, `Marques`, `Contact`), and the compact `FR | AR` toggle + Quote/WhatsApp primary control (`whitespace-nowrap shrink-0`), collapsing into an accessible slide-out drawer on mobile.
  - Zero pill badges on card metadata (unboxed text with `·` separators), no thick left accent borders, and subtle compositor-only (`transform`, `opacity`) hover/entrance transitions respecting `prefers-reduced-motion`.

---

## 3. Key Product Decisions & Trade-Offs

- **Client-Side SPA Routing with History Sync vs. Multi-Page Reloads**:
  - *Chosen Approach*: Smooth client-side view routing synced with URL paths and query parameters (`/`, `/about`, `/products`, `/products/:slug`, `/categories`, `/brands`, `/contact`) plus Express fallback serving `index.html`.
  - *Why*: Instantaneous FR/AR language switches and persistent Quote List state without full page reloads, while preserving shareable URLs and per-page SEO title/meta/JSON-LD updates.
  - *Alternatives Considered*: Server-rendered templates, which add round-trip latency during bilingual toggling.
- **Repository-Pattern Express Backend vs. Direct Static Imports**:
  - *Chosen Approach*: `server.ts` serves bilingual catalog data and handles `/api/inquiries` and `/api/quotes` via clean repository modules, backed by structured in-memory/JSON seed data.
  - *Why*: Meets your requirement for an Express backend ready for database (PostgreSQL/Firestore) and admin dashboard growth, with real server-side validation and error handling today.
  - *Alternatives Considered*: Static frontend JSON only, which could not persist or validate submitted quotes/inquiries on a server.
- **Curated Studio Photography + Precision Technical SVGs**:
  - *Chosen Approach*: Generate 6 cohesive, high-resolution industrial studio images (hero workbench, fasteners/nuts, anchors/hardware, cables/breakers, switches/LED, warehouse) and pair them with crisp custom SVG technical schematics and styled fallback containers.
  - *Why*: Stays strictly within platform image-generation limits while guaranteeing zero broken images and uniform studio lighting across all 8+ categories.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌───────────────────────────────────────────────────────────────────────────┐
│ Browser Client (React 19 + TypeScript + Tailwind CSS v4, LTR / RTL)       │
│                                                                           │
│  ┌─────────────────────────┐   ┌───────────────────────────────────────┐  │
│  │ Global Contexts         │   │ App Shell & Persistent Chrome         │  │
│  │ • Language (FR/AR+dir)  │   │ • Sticky 3-Zone Header + Mobile Menu  │  │
│  │ • Quote List Drawer     │   │ • Dynamic SEO Head + JSON-LD Injector │  │
│  │ • Brand Config (Editable)│  │ • Floating WhatsApp Button (FR/AR)    │  │
│  └────────────┬────────────┘   └───────────────────┬───────────────────┘  │
│               │                                    │                      │
│  ┌────────────▼────────────────────────────────────▼───────────────────┐  │
│  │ Page Views                                                          │  │
│  │ • Home (Hero, 8 Categories, Why Us, Featured Demo Grid, About, CTA) │  │
│  │ • Products Catalog (Search, Category/Attribute Filters, Demo Grid)  │  │
│  │ • Product Detail (Gallery, Variants, Spec Table, Quote/WhatsApp)    │  │
│  │ • Categories Hub  • About Us  • Partner Brands  • Contact & Map     │  │
│  └─────────────────────────────────┬───────────────────────────────────┘  │
└────────────────────────────────────┼──────────────────────────────────────┘
                                     │ JSON over HTTPS (/api/*)
┌────────────────────────────────────▼──────────────────────────────────────┐
│ Express Server (server.ts + Vite Dev Middleware / Static Production Dist) │
│                                                                           │
│  ┌─────────────────────────────┐   ┌───────────────────────────────────┐  │
│  │ API Routes & Validation     │   │ Repository Layer (DB-Ready)       │  │
│  │ • GET  /api/categories      │──▶│ • Bilingual Catalog Seed Store    │  │
│  │ • GET  /api/products        │   │ • Inquiry & Quote Submissions Log │  │
│  │ • GET  /api/products/:slug  │   │   (Prepared for SQL / Admin CRUD) │  │
│  │ • POST /api/inquiries       │   └───────────────────────────────────┘  │
│  │ • POST /api/quotes          │                                          │
│  └─────────────────────────────┘                                          │
└───────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Brand & Contact Configuration**: Centralized editable configuration containing company name (`AtlasFix & Énergie` / `أطلس فيكس وإنيرجي`), configurable WhatsApp phone placeholder, phone, email, address, opening hours, and social placeholders.
- **Category Entity**: `id`, `slug`, bilingual `name` & `description` (FR/AR), `image`, `itemCountLabel`, `subcategories` covering all 8 core families and 11 requested specialties (Boulonnerie, Visserie, Écrous, Rondelles, Fixations industrielles, Quincaillerie, Matériel électrique domestique, Câbles & fils, Interrupteurs & prises, Disjoncteurs & protection, Éclairage LED).
- **Product Entity (Demonstration Catalog)**: `id`, `slug`, `reference` (SKU), `categoryId`, `isDemo: true`, bilingual `name`, `shortDescription`, `detailedDescription`, `image`, `variants` (e.g., diameters/lengths/amperage marked as sample specs), `specs` (tabular key-value pairs in FR/AR), `relatedIds`. Zero prices or fabricated certifications.
- **Quote List & Inquiry State**: Client Quote List persisted in `localStorage` (items with product, chosen variant, quantity) + server-validated submission payloads returning confirmation reference numbers.

### Interactive Component & State Mapping

- **Header Language Switcher (`FR | AR`)**: Updates React context, persists to `localStorage`, updates `<html lang dir>`, switches active font stack, and re-runs SEO meta/JSON-LD injection.
- **Catalog Search & Filter Toolbar**: Syncs query string (`?category=...&q=...`) with client filtering and server-backed `/api/products` queries, displaying loading skeletons, empty-state reset controls, and count summaries.
- **Quote Drawer & Modal**: Clicking "Demander un devis" on any card or detail page either adds the chosen variant to the Quote List drawer or opens the quick-quote form, validates contact fields, submits to `POST /api/quotes`, and offers a one-click WhatsApp summary export.
- **Contact Form**: Validates full name, email format, Moroccan/international phone format, subject, and message length both client-side and server-side before displaying a confirmation receipt.

### Security & SEO Safeguards

- **Input Validation & Safe Rendering**: All `/api/inquiries` and `/api/quotes` payloads are strictly type-checked, length-bounded, and sanitized on the Express server; all React UI renders through safe JSX text bindings without raw HTML injection, and external WhatsApp URLs are constructed via `encodeURIComponent` with validated numeric phone strings.
- **Moroccan Bilingual SEO**: Per-route `document.title`, meta description, OpenGraph tags, and Schema.org `HardwareStore` / `Product` JSON-LD dynamically update in French and Arabic using the requested Moroccan search keywords (*Boulonnerie Maroc*, *Visserie Maroc*, *Fournisseur matériel électrique Maroc*, *بيع البراغي في المغرب*, *معدات كهربائية منزلية*, etc.).
