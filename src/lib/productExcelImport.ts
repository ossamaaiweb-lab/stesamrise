import * as XLSX from 'xlsx';
import { slugifyText } from './firestoreService';
import {
  AvailabilityStatus,
  Category,
  PartnerBrand,
  Product,
  ProductSpec,
  SchematicType,
} from '../shared/catalogTypes';

export type ProductDraft = Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string };

export interface ParsedExcelProductRow {
  rowNumber: number;
  draft: ProductDraft;
  errors: string[];
}

const VALID_SCHEMATICS: SchematicType[] = [
  'pendant',
  'wallLamp',
  'deskLamp',
  'bolt',
  'screw',
  'nut',
  'washer',
  'anchor',
  'bracket',
  'enclosure',
  'cable',
  'switch',
  'socket',
  'breaker',
  'led',
];

function normalizeHeader(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function getCellValue(row: Record<string, unknown>, aliases: string[]): string {
  const normalizedMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(row)) {
    normalizedMap.set(normalizeHeader(k), v);
  }
  for (const alias of aliases) {
    const key = normalizeHeader(alias);
    if (normalizedMap.has(key)) {
      const val = normalizedMap.get(key);
      if (val !== undefined && val !== null) {
        return String(val).trim();
      }
    }
  }
  return '';
}

function parseNumber(val: string, fallback = 0): number {
  if (!val) return fallback;
  const cleaned = val.replace(/\s+/g, '').replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : fallback;
}

function parseBoolean(val: string, fallback: boolean): boolean {
  if (!val) return fallback;
  const v = val.toLowerCase();
  if (['true', '1', 'oui', 'yes', 'vrai', 'نعم'].includes(v)) return true;
  if (['false', '0', 'non', 'no', 'faux', 'لا'].includes(v)) return false;
  return fallback;
}

function resolveCategoryId(raw: string, categories: Category[]): string {
  const fallback = categories[0]?.id || 'suspensions-modernes';
  if (!raw) return fallback;
  const q = raw.toLowerCase();
  const match = categories.find(
    (c) =>
      c.id.toLowerCase() === q ||
      c.slug.toLowerCase() === q ||
      c.name.fr.toLowerCase() === q ||
      c.name.ar.toLowerCase() === q
  );
  return match ? match.id : fallback;
}

function resolveBrandId(raw: string, brands: PartnerBrand[]): string {
  if (!raw) return '';
  const q = raw.toLowerCase();
  const match = brands.find(
    (b) =>
      b.id.toLowerCase() === q ||
      b.code.toLowerCase() === q ||
      b.name.fr.toLowerCase() === q ||
      b.name.ar.toLowerCase() === q
  );
  return match ? match.id : '';
}

function resolveAvailabilityStatus(raw: string, stockQuantity: number): AvailabilityStatus {
  const v = raw.toLowerCase();
  if (v.includes('rupture') || v.includes('out') || v.includes('نفد')) return 'out_of_stock';
  if (v.includes('faible') || v.includes('low') || v.includes('منخفض')) return 'low_stock';
  if (v.includes('commande') || v.includes('order') || v.includes('طلب')) return 'on_order';
  if (v.includes('stock') || v.includes('متوفر')) return 'in_stock';
  if (stockQuantity <= 0) return 'out_of_stock';
  if (stockQuantity <= 5) return 'low_stock';
  return 'in_stock';
}

function parseSpecsPair(specsFrRaw: string, specsArRaw: string, fallbackRef: string): ProductSpec[] {
  const frParts = specsFrRaw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
  const arParts = specsArRaw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  if (frParts.length === 0 && arParts.length === 0) {
    return [
      {
        label: { fr: 'Référence', ar: 'المرجع' },
        value: { fr: fallbackRef || 'N/A', ar: fallbackRef || 'N/A' },
      },
    ];
  }

  const count = Math.max(frParts.length, arParts.length);
  const result: ProductSpec[] = [];
  for (let i = 0; i < count; i++) {
    const frLine = frParts[i] || arParts[i] || '';
    const arLine = arParts[i] || frParts[i] || '';
    const [frLabel, ...frRest] = frLine.split(':');
    const [arLabel, ...arRest] = arLine.split(':');
    const frVal = frRest.join(':').trim();
    const arVal = arRest.join(':').trim();
    result.push({
      label: {
        fr: (frLabel || 'Info').trim().slice(0, 80),
        ar: (arLabel || frLabel || 'معلومة').trim().slice(0, 80),
      },
      value: {
        fr: (frVal || frLine).trim().slice(0, 160),
        ar: (arVal || arLine || frVal).trim().slice(0, 160),
      },
    });
  }
  return result;
}

function extractRowsFromSheet(sheet: XLSX.WorkSheet): Record<string, unknown>[] {
  const initialRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });
  if (initialRows.length === 0) return [];

  // Handle Excel files where CSV lines were pasted into a single column (Column A)
  const firstKeys = Object.keys(initialRows[0]);
  if (firstKeys.length === 1 && (firstKeys[0].match(/,/g) || []).length >= 4) {
    const lines = [firstKeys[0]];
    for (const row of initialRows) {
      const cell = String(row[firstKeys[0]] ?? '').trim();
      if (cell) lines.push(cell);
    }
    const csvWb = XLSX.read(lines.join('\n'), { type: 'string' });
    const csvSheet = csvWb.Sheets[csvWb.SheetNames[0]];
    return XLSX.utils.sheet_to_json<Record<string, unknown>>(csvSheet, { defval: '' });
  }

  return initialRows;
}

export async function parseProductsExcelFile(
  file: File,
  categories: Category[],
  brands: PartnerBrand[]
): Promise<ParsedExcelProductRow[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    return [];
  }

  const sheet = workbook.Sheets[firstSheetName];
  const rows = extractRowsFromSheet(sheet);

  return rows
    .filter((row) => Object.values(row).some((v) => String(v ?? '').trim() !== ''))
    .map((row, idx) => {
      const rowNumber = idx + 2; // 1-indexed + header row
      const reference = getCellValue(row, [
        'reference',
        'Référence / SKU',
        'referenceSku',
        'ref',
        'sku',
        'code',
        'المرجع',
      ])
        .toUpperCase()
        .slice(0, 64);

      const nameFr = getCellValue(row, [
        'nameFr',
        'Nom du produit (FR)',
        'nomDuProduitFr',
        'name_fr',
        'nomFr',
        'nom',
        'name',
        'produit',
        'title',
      ]).slice(0, 180);

      const nameAr = (
        getCellValue(row, [
          'nameAr',
          'Nom du produit (AR)',
          'nomDuProduitAr',
          'name_ar',
          'nomAr',
          'الاسم',
        ]) || nameFr
      ).slice(0, 180);

      const customSlug = getCellValue(row, ['slug', 'Slug URL', 'slugUrl']);
      const categoryRaw = getCellValue(row, ['categoryId', 'Catégorie', 'category', 'categorie', 'cat', 'الفئة']);
      const brandRaw = getCellValue(row, ['brandId', 'Marque', 'brand', 'marque', 'العلامة']);
      const priceMad = parseNumber(
        getCellValue(row, ['priceMad', 'Prix (MAD)', 'prixMad', 'price_mad', 'prix', 'price', 'السعر']),
        0
      );
      const discountRaw = getCellValue(row, [
        'discountPriceMad',
        'Prix promo',
        'prixPromo',
        'discount_price_mad',
        'promo',
      ]);
      const discountPrice = discountRaw ? parseNumber(discountRaw, 0) : null;
      const priceUnitFr =
        getCellValue(row, ['priceUnitFr', 'Unité (FR)', 'uniteFr', 'unitFr', 'unite', 'unit']) || 'pièce';
      const priceUnitAr =
        getCellValue(row, ['priceUnitAr', 'Unité (AR)', 'uniteAr', 'unitAr', 'الوحدة']) || 'قطعة';
      const stockQuantity = Math.max(
        0,
        Math.round(
          parseNumber(
            getCellValue(row, ['stockQuantity', 'Quantité en stock', 'quantiteEnStock', 'stock', 'quantite', 'qty', 'المخزون']),
            25
          )
        )
      );
      const stockStatusRaw = getCellValue(row, ['availabilityStatus', 'Statut de stock', 'statutDeStock']);
      const appRaw = getCellValue(row, ['application', 'Usage / Application', 'usageApplication', 'usage', 'secteur']).toLowerCase();
      const application: Product['application'] =
        appRaw.includes('both') || (appRaw.includes('industriel') && appRaw.includes('domestique'))
          ? 'both'
          : appRaw.includes('industriel') || appRaw.includes('industrial')
          ? 'industrial'
          : appRaw.includes('domestique') || appRaw.includes('residential') || appRaw.includes('residentiel')
          ? 'residential'
          : 'both';

      const shortDescFr = (
        getCellValue(row, [
          'shortDescriptionFr',
          'Description courte (FR)',
          'descriptionCourteFr',
          'shortDescFr',
          'descriptionFr',
          'description',
          'desc',
        ]) || nameFr
      ).slice(0, 500);

      const shortDescAr = (
        getCellValue(row, [
          'shortDescriptionAr',
          'Description courte (AR)',
          'descriptionCourteAr',
          'shortDescAr',
          'descriptionAr',
          'الوصف',
        ]) ||
        nameAr ||
        shortDescFr
      ).slice(0, 500);

      const detailedDescFr = (
        getCellValue(row, [
          'detailedDescriptionFr',
          'Description détaillée (FR)',
          'descriptionDetailleeFr',
          'detailFr',
        ]) || shortDescFr
      ).slice(0, 2500);

      const detailedDescAr = (
        getCellValue(row, [
          'detailedDescriptionAr',
          'Description détaillée (AR)',
          'descriptionDetailleeAr',
          'detailAr',
        ]) || shortDescAr
      ).slice(0, 2500);

      const variantsRaw = getCellValue(row, [
        'variants',
        'Variantes / Dimensions',
        'variantesDimensions',
        'variant',
        'tailles',
        'options',
      ]);
      const variants = variantsRaw
        ? variantsRaw
            .split(/[,;|]/)
            .map((v) => v.trim())
            .filter(Boolean)
        : ['Standard'];

      const imagesRaw = getCellValue(row, ['Images', 'image', 'imageUrl', 'photo', 'url']);
      const imageList = imagesRaw
        ? imagesRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      const mainImage = imageList[0] || '';

      const schematicRaw = getCellValue(row, ['schematic', 'Icône technique', 'iconeTechnique']).toLowerCase();
      const schematic: SchematicType = VALID_SCHEMATICS.includes(schematicRaw as SchematicType)
        ? (schematicRaw as SchematicType)
        : 'led';

      const specsFrRaw = getCellValue(row, ['Spécifications techniques (FR)', 'specificationsTechniquesFr', 'specsFr']);
      const specsArRaw = getCellValue(row, ['Spécifications techniques (AR)', 'specificationsTechniquesAr', 'specsAr']);
      const specs = parseSpecsPair(specsFrRaw, specsArRaw, reference);

      const seoTitleFr = getCellValue(row, ['seoTitleFr', 'SEO Title (FR)']).slice(0, 160);
      const seoTitleAr = getCellValue(row, ['seoTitleAr', 'SEO Title (AR)']).slice(0, 160);
      const seoDescFr = getCellValue(row, ['seoDescriptionFr', 'SEO Description (FR)']).slice(0, 320);
      const seoDescAr = getCellValue(row, ['seoDescriptionAr', 'SEO Description (AR)']).slice(0, 320);

      const featured = parseBoolean(
        getCellValue(row, ['featured', 'Produit phare', 'produitPhare', 'vedette', 'enAvant']),
        false
      );
      const published = parseBoolean(
        getCellValue(row, ['published', 'Produit publié', 'produitPublie', 'publie', 'active', 'visible']),
        true
      );

      const categoryId = resolveCategoryId(categoryRaw, categories);
      const brandId = resolveBrandId(brandRaw, brands);
      const availabilityStatus = resolveAvailabilityStatus(stockStatusRaw, stockQuantity);

      const errors: string[] = [];
      if (!reference) errors.push('Reference / SKU manquante');
      if (!nameFr) errors.push('Nom FR manquant');
      if (!Number.isFinite(priceMad) || priceMad <= 0) errors.push('Prix MAD invalide (> 0)');

      const draft: ProductDraft = {
        slug: customSlug || slugifyText(`${nameFr || 'produit'}-${reference || rowNumber}`),
        reference,
        categoryId,
        brandId,
        featured,
        published,
        isDemo: false,
        application,
        name: { fr: nameFr, ar: nameAr },
        shortDescription: { fr: shortDescFr, ar: shortDescAr },
        detailedDescription: { fr: detailedDescFr, ar: detailedDescAr },
        image: mainImage,
        galleryImages: imageList,
        imageFocus: 'object-center',
        schematic,
        priceMad: Number(priceMad.toFixed(2)),
        discountPriceMad:
          discountPrice && discountPrice > 0 && discountPrice < priceMad
            ? Number(discountPrice.toFixed(2))
            : null,
        priceUnit: { fr: priceUnitFr, ar: priceUnitAr },
        stockQuantity,
        availabilityStatus,
        variants: variants.length > 0 ? variants : ['Standard'],
        specs,
        relatedIds: [],
        seoTitle: { fr: seoTitleFr, ar: seoTitleAr },
        seoDescription: { fr: seoDescFr, ar: seoDescAr },
      };

      return { rowNumber, draft, errors };
    });
}

export function downloadProductExcelTemplate(
  categories: Category[],
  brands: PartnerBrand[]
): void {
  const sampleCat = categories[0]?.id || 'suspensions-modernes';
  const sampleBrand = brands[0]?.id || '';

  const sampleRows = [
    {
      reference: 'SR-LED-001',
      nameFr: 'Projecteur LED Industriel 100W',
      nameAr: 'كشاف LED صناعي 100 واط',
      categoryId: sampleCat,
      brandId: sampleBrand,
      priceMad: 290,
      discountPriceMad: '',
      priceUnitFr: 'pièce',
      priceUnitAr: 'قطعة',
      stockQuantity: 40,
      application: 'both',
      shortDescriptionFr: 'Projecteur LED haute luminosité IP65 pour chantier et entrepôt.',
      shortDescriptionAr: 'كشاف LED عالي الإضاءة مقاوم للماء والغبار IP65.',
      variants: '100W 6500K, 100W 4000K',
      image: '',
      featured: 'false',
      published: 'true',
    },
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(sampleRows);
  XLSX.utils.book_append_sheet(wb, ws, 'Products');

  const refRows = [
    ...categories.map((c) => ({
      Type: 'Category',
      ID: c.id,
      Name_FR: c.name.fr,
      Name_AR: c.name.ar,
    })),
    ...brands.map((b) => ({
      Type: 'Brand',
      ID: b.id,
      Name_FR: b.name.fr,
      Name_AR: b.name.ar,
    })),
  ];
  const refWs = XLSX.utils.json_to_sheet(refRows);
  XLSX.utils.book_append_sheet(wb, refWs, 'Categories_And_Brands');

  XLSX.writeFile(wb, 'ste-sam-rise-products-template.xlsx');
}
