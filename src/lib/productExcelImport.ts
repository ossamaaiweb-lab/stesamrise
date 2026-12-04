import * as XLSX from 'xlsx';
import { slugifyText } from './firestoreService';
import { Category, PartnerBrand, Product } from '../shared/catalogTypes';

export type ProductDraft = Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string };

export interface ParsedExcelProductRow {
  rowNumber: number;
  draft: ProductDraft;
  errors: string[];
}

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
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  return rows
    .filter((row) => Object.values(row).some((v) => String(v ?? '').trim() !== ''))
    .map((row, idx) => {
      const rowNumber = idx + 2; // 1-indexed + header row
      const reference = getCellValue(row, ['reference', 'ref', 'sku', 'code', 'المرجع']).toUpperCase();
      const nameFr = getCellValue(row, ['nameFr', 'name_fr', 'nomFr', 'nom', 'name', 'produit', 'title']);
      const nameAr = getCellValue(row, ['nameAr', 'name_ar', 'nomAr', 'الاسم']) || nameFr;
      const categoryRaw = getCellValue(row, ['categoryId', 'category', 'categorie', 'cat', 'الفئة']);
      const brandRaw = getCellValue(row, ['brandId', 'brand', 'marque', 'العلامة']);
      const priceMad = parseNumber(getCellValue(row, ['priceMad', 'price_mad', 'prix', 'price', 'السعر']), 0);
      const discountRaw = getCellValue(row, ['discountPriceMad', 'discount_price_mad', 'promo', 'prixPromo']);
      const discountPrice = discountRaw ? parseNumber(discountRaw, 0) : null;
      const priceUnitFr = getCellValue(row, ['priceUnitFr', 'unitFr', 'unite', 'unit']) || 'pièce';
      const priceUnitAr = getCellValue(row, ['priceUnitAr', 'unitAr', 'الوحدة']) || 'قطعة';
      const stockQuantity = Math.max(
        0,
        Math.round(parseNumber(getCellValue(row, ['stockQuantity', 'stock', 'quantite', 'qty', 'المخزون']), 25))
      );
      const appRaw = getCellValue(row, ['application', 'usage', 'secteur']).toLowerCase();
      const application: Product['application'] =
        appRaw === 'industrial' || appRaw === 'industriel'
          ? 'industrial'
          : appRaw === 'residential' || appRaw === 'residentiel'
          ? 'residential'
          : 'both';
      const shortDescFr =
        getCellValue(row, ['shortDescriptionFr', 'shortDescFr', 'descriptionFr', 'description', 'desc']) ||
        nameFr;
      const shortDescAr =
        getCellValue(row, ['shortDescriptionAr', 'shortDescAr', 'descriptionAr', 'الوصف']) ||
        nameAr ||
        shortDescFr;
      const detailedDescFr =
        getCellValue(row, ['detailedDescriptionFr', 'detailFr']) || shortDescFr;
      const detailedDescAr =
        getCellValue(row, ['detailedDescriptionAr', 'detailAr']) || shortDescAr;
      const variantsRaw = getCellValue(row, ['variants', 'variant', 'tailles', 'options']);
      const variants = variantsRaw
        ? variantsRaw
            .split(/[,;|]/)
            .map((v) => v.trim())
            .filter(Boolean)
        : ['Standard'];
      const image = getCellValue(row, ['image', 'imageUrl', 'photo', 'url']);
      const featured = parseBoolean(getCellValue(row, ['featured', 'vedette', 'enAvant']), false);
      const published = parseBoolean(getCellValue(row, ['published', 'publie', 'active', 'visible']), true);

      const categoryId = resolveCategoryId(categoryRaw, categories);
      const brandId = resolveBrandId(brandRaw, brands);
      const availabilityStatus: Product['availabilityStatus'] =
        stockQuantity <= 0 ? 'out_of_stock' : stockQuantity <= 5 ? 'low_stock' : 'in_stock';

      const errors: string[] = [];
      if (!reference) errors.push('Reference / SKU manquante');
      if (!nameFr) errors.push('Nom FR manquant');
      if (!Number.isFinite(priceMad) || priceMad <= 0) errors.push('Prix MAD invalide (> 0)');

      const draft: ProductDraft = {
        slug: slugifyText(`${nameFr || 'produit'}-${reference || rowNumber}`),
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
        image,
        galleryImages: image ? [image] : [],
        imageFocus: 'object-center',
        schematic: 'led',
        priceMad: Number(priceMad.toFixed(2)),
        discountPriceMad: discountPrice && discountPrice > 0 ? Number(discountPrice.toFixed(2)) : null,
        priceUnit: { fr: priceUnitFr, ar: priceUnitAr },
        stockQuantity,
        availabilityStatus,
        variants: variants.length > 0 ? variants : ['Standard'],
        specs: [
          {
            label: { fr: 'Référence', ar: 'المرجع' },
            value: { fr: reference || 'N/A', ar: reference || 'N/A' },
          },
        ],
        relatedIds: [],
        seoTitle: { fr: '', ar: '' },
        seoDescription: { fr: '', ar: '' },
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
