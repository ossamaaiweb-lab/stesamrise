import {
  AdminInviteRecord,
  AdminProfileRecord,
  AdminRole,
  Category,
  CompanySettingsRecord,
  HomepageSectionConfig,
  InquiryPayload,
  InquiryStatus,
  MediaAssetRecord,
  PartnerBrand,
  Product,
  ProductImageItem,
  QuotePayload,
  QuoteStatus,
  SeoSettingsRecord,
  StoredInquiry,
  StoredQuote,
  WebsiteContentRecord,
} from '../shared/catalogTypes';

export const ADMIN_TOKEN_STORAGE_KEY = 'samrise_admin_token';

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function getAuthHeaders(): Record<string, string> {
  return {};
}

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Erreur serveur (${res.status})`);
  }
  return data;
}

export async function ensureInitialFirestoreSeed(
  _adminEmail: string,
  _forceOverwrite = false
): Promise<void> {
  // Neon database auto-seeds on first server initialization; nothing needed client-side.
}

export async function fetchPublicSiteBundle(): Promise<{
  categories: Category[];
  brands: PartnerBrand[];
  products: Product[];
  homepageSections: HomepageSectionConfig[];
  websiteContent: WebsiteContentRecord[];
  companySettings: CompanySettingsRecord | null;
  seoSettings: SeoSettingsRecord[];
}> {
  return apiJson('/api/site-bundle');
}

export async function submitPublicQuoteRequest(
  payload: QuotePayload,
  _catalogProducts: Product[]
): Promise<{ ticketId: string; estimatedTotalMad: number }> {
  return apiJson('/api/quotes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitWhatsAppOrder(payload: {
  productId: string;
  reference: string;
  variant: string;
  quantity: number;
  language: 'fr' | 'ar';
}): Promise<{ ticketId: string; estimatedTotalMad: number }> {
  return apiJson('/api/whatsapp-orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitPublicInquiry(
  payload: InquiryPayload
): Promise<{ ticketId: string }> {
  return apiJson('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchAdminDashboardData(): Promise<{
  categories: Category[];
  brands: PartnerBrand[];
  products: Product[];
  productImages: ProductImageItem[];
  quotes: StoredQuote[];
  inquiries: StoredInquiry[];
  homepageSections: HomepageSectionConfig[];
  websiteContent: WebsiteContentRecord[];
  companySettings: CompanySettingsRecord;
  seoSettings: SeoSettingsRecord[];
  mediaAssets: MediaAssetRecord[];
  profiles: AdminProfileRecord[];
  adminInvites: AdminInviteRecord[];
}> {
  return apiJson('/api/admin/overview');
}

export async function saveProductRecord(
  input: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  galleryUrls: string[]
): Promise<string> {
  const cleanGallery = galleryUrls.filter(Boolean).slice(0, 12);
  const mainImage =
    input.image ||
    cleanGallery[0] ||
    '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';
  const normalizedGallery = cleanGallery.length > 0 ? cleanGallery : [mainImage];

  const payload: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string } = {
    ...input,
    slug: slugifyText(input.slug || `${input.name.fr}-${input.reference}`),
    reference: input.reference.trim().toUpperCase().slice(0, 60),
    image: mainImage,
    galleryImages: normalizedGallery,
  };

  if (input.id) {
    const res = await apiJson<{ product: Product }>(
      `/api/admin/products/${encodeURIComponent(input.id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    );
    return res.product.id;
  }

  const productId = `prod-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const res = await apiJson<{ product: Product }>('/api/admin/products', {
    method: 'POST',
    body: JSON.stringify({ ...payload, id: productId }),
  });
  return res.product.id;
}

export async function quickPatchProduct(
  productId: string,
  patch: Partial<{
    priceMad: number;
    discountPriceMad: number | null;
    featured: boolean;
    published: boolean;
    stockQuantity: number;
    availabilityStatus: Product['availabilityStatus'];
    displayOrder: number;
  }>
): Promise<void> {
  await apiJson(`/api/admin/products/${encodeURIComponent(productId)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function duplicateProductRecord(product: Product): Promise<string> {
  const res = await apiJson<{ product: Product }>(
    `/api/admin/products/${encodeURIComponent(product.id)}/duplicate`,
    { method: 'POST' }
  );
  return res.product.id;
}

export async function deleteProductRecord(productId: string): Promise<void> {
  await apiJson(`/api/admin/products/${encodeURIComponent(productId)}`, {
    method: 'DELETE',
  });
}

export async function saveCategoryRecord(
  input: Omit<Category, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const catId = input.id || slugifyText(input.slug || input.name.fr);
  const res = await apiJson<{ category: Category }>(
    `/api/admin/categories/${encodeURIComponent(catId)}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        ...input,
        id: catId,
        slug: slugifyText(input.slug || input.name.fr),
      }),
    }
  );
  return res.category.id;
}

export async function deleteCategoryRecord(categoryId: string): Promise<void> {
  await apiJson(`/api/admin/categories/${encodeURIComponent(categoryId)}`, {
    method: 'DELETE',
  });
}

export async function syncCategoriesFromFirestore(): Promise<number> {
  const cfg = (await import('../../firebase-applet-config.json')).default;
  const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${cfg.firestoreDatabaseId}/documents:runQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'categories' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'published' },
            op: 'EQUAL',
            value: { booleanValue: true },
          },
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error('Impossible de lire les catégories depuis Firestore.');
  }
  const rows = (await res.json()) as Array<{
    document?: {
      name: string;
      fields?: Record<string, {
        stringValue?: string;
        integerValue?: string;
        booleanValue?: boolean;
        arrayValue?: { values?: Array<{ mapValue?: { fields?: Record<string, { stringValue?: string }> } }> };
      }>;
    };
  }>;

  const categories: Category[] = [];
  for (const row of rows) {
    const doc = row.document;
    if (!doc?.fields) continue;
    const f = doc.fields;
    const id = doc.name.split('/').pop() || f.slug?.stringValue || '';
    if (!id) continue;
    const subs = (f.subcategories?.arrayValue?.values || []).map((v) => ({
      fr: v.mapValue?.fields?.fr?.stringValue || '',
      ar: v.mapValue?.fields?.ar?.stringValue || '',
    }));
    categories.push({
      id,
      slug: f.slug?.stringValue || id,
      name: {
        fr: f.nameFr?.stringValue || id,
        ar: f.nameAr?.stringValue || f.nameFr?.stringValue || id,
      },
      description: {
        fr: f.descriptionFr?.stringValue || '',
        ar: f.descriptionAr?.stringValue || '',
      },
      image: f.image?.stringValue || '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg',
      imageFocus: f.imageFocus?.stringValue || 'object-center',
      icon: f.icon?.stringValue || 'layers',
      schematic: (f.schematic?.stringValue || 'led') as Category['schematic'],
      displayOrder: Number(f.displayOrder?.integerValue ?? 0),
      published: f.published?.booleanValue !== false,
      subcategories: subs,
    });
  }

  if (categories.length === 0) {
    throw new Error('Aucune catégorie publiée trouvée dans Firestore.');
  }

  await apiJson('/api/admin/categories/sync', {
    method: 'POST',
    body: JSON.stringify({ categories }),
  });
  return categories.length;
}

export async function syncProductsFromFirestore(): Promise<number> {
  const cfg = (await import('../../firebase-applet-config.json')).default;
  const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${cfg.firestoreDatabaseId}/documents:runQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'products' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'published' },
            op: 'EQUAL',
            value: { booleanValue: true },
          },
        },
        limit: 500,
      },
    }),
  });
  if (!res.ok) {
    throw new Error('Impossible de lire les produits depuis Firestore.');
  }

  type FsVal = {
    stringValue?: string;
    integerValue?: string;
    doubleValue?: number;
    booleanValue?: boolean;
    arrayValue?: { values?: FsVal[] };
    mapValue?: { fields?: Record<string, FsVal> };
  };

  const rows = (await res.json()) as Array<{
    document?: { name: string; fields?: Record<string, FsVal> };
  }>;

  const num = (v?: FsVal, fallback = 0): number => {
    if (!v) return fallback;
    if (typeof v.doubleValue === 'number') return v.doubleValue;
    if (v.integerValue !== undefined) return Number(v.integerValue);
    return fallback;
  };

  const products: Product[] = [];
  for (const row of rows) {
    const doc = row.document;
    if (!doc?.fields) continue;
    const f = doc.fields;
    const id = doc.name.split('/').pop() || '';
    if (!id) continue;

    const gallery = (f.galleryImages?.arrayValue?.values || [])
      .map((v) => v.stringValue || '')
      .filter(Boolean);
    const mainImage =
      f.mainImage?.stringValue ||
      gallery[0] ||
      '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';
    const variants = (f.variants?.arrayValue?.values || [])
      .map((v) => v.stringValue || '')
      .filter(Boolean);
    const specs = (f.specs?.arrayValue?.values || []).map((v) => ({
      label: {
        fr: v.mapValue?.fields?.label?.mapValue?.fields?.fr?.stringValue || '',
        ar: v.mapValue?.fields?.label?.mapValue?.fields?.ar?.stringValue || '',
      },
      value: {
        fr: v.mapValue?.fields?.value?.mapValue?.fields?.fr?.stringValue || '',
        ar: v.mapValue?.fields?.value?.mapValue?.fields?.ar?.stringValue || '',
      },
    }));
    const relatedIds = (f.relatedIds?.arrayValue?.values || [])
      .map((v) => v.stringValue || '')
      .filter(Boolean);

    products.push({
      id,
      slug: f.slug?.stringValue || id,
      reference: f.reference?.stringValue || id.toUpperCase(),
      categoryId: f.categoryId?.stringValue || 'suspensions-modernes',
      brandId: f.brandId?.stringValue || '',
      featured: Boolean(f.featured?.booleanValue),
      published: f.published?.booleanValue !== false,
      isDemo: Boolean(f.isDemo?.booleanValue),
      application: (f.application?.stringValue || 'both') as Product['application'],
      name: {
        fr: f.nameFr?.stringValue || id,
        ar: f.nameAr?.stringValue || f.nameFr?.stringValue || id,
      },
      shortDescription: {
        fr: f.shortDescFr?.stringValue || '',
        ar: f.shortDescAr?.stringValue || '',
      },
      detailedDescription: {
        fr: f.detailedDescFr?.stringValue || f.shortDescFr?.stringValue || '',
        ar: f.detailedDescAr?.stringValue || f.shortDescAr?.stringValue || '',
      },
      image: mainImage,
      galleryImages: gallery.length > 0 ? gallery : [mainImage],
      imageFocus: f.imageFocus?.stringValue || 'object-center',
      schematic: (f.schematic?.stringValue || 'led') as Product['schematic'],
      priceMad: num(f.priceMad, 0),
      discountPriceMad: f.discountPriceMad ? num(f.discountPriceMad, 0) : null,
      priceUnit: {
        fr: f.priceUnitFr?.stringValue || 'pièce',
        ar: f.priceUnitAr?.stringValue || 'قطعة',
      },
      stockQuantity: num(f.stockQuantity, 25),
      availabilityStatus: (f.availabilityStatus?.stringValue || 'in_stock') as Product['availabilityStatus'],
      variants: variants.length > 0 ? variants : ['Standard'],
      specs,
      relatedIds,
      seoTitle: {
        fr: f.seoTitleFr?.stringValue || '',
        ar: f.seoTitleAr?.stringValue || '',
      },
      seoDescription: {
        fr: f.seoDescFr?.stringValue || '',
        ar: f.seoDescAr?.stringValue || '',
      },
    });
  }

  if (products.length === 0) {
    throw new Error('Aucun produit trouvé dans Firestore.');
  }

  await apiJson('/api/admin/products/sync', {
    method: 'POST',
    body: JSON.stringify({ products }),
  });
  return products.length;
}

export async function saveBrandRecord(
  input: Omit<PartnerBrand, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const brandId =
    input.id || `brand-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const res = await apiJson<{ brand: PartnerBrand }>(
    `/api/admin/brands/${encodeURIComponent(brandId)}`,
    {
      method: 'PUT',
      body: JSON.stringify({ ...input, id: brandId }),
    }
  );
  return res.brand.id;
}

export async function deleteBrandRecord(brandId: string): Promise<void> {
  await apiJson(`/api/admin/brands/${encodeURIComponent(brandId)}`, {
    method: 'DELETE',
  });
}

export async function syncBrandsFromFirestore(): Promise<number> {
  const cfg = (await import('../../firebase-applet-config.json')).default;
  const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${cfg.firestoreDatabaseId}/documents:runQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'brands' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'published' },
            op: 'EQUAL',
            value: { booleanValue: true },
          },
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error('Impossible de lire les marques depuis Firestore.');
  }

  const rows = (await res.json()) as Array<{
    document?: {
      name: string;
      fields?: Record<string, {
        stringValue?: string;
        integerValue?: string;
        booleanValue?: boolean;
      }>;
    };
  }>;

  const brands: PartnerBrand[] = [];
  for (const row of rows) {
    const doc = row.document;
    if (!doc?.fields) continue;
    const f = doc.fields;
    const id = doc.name.split('/').pop() || '';
    if (!id) continue;

    brands.push({
      id,
      code: f.code?.stringValue || id.toUpperCase(),
      name: {
        fr: f.nameFr?.stringValue || id,
        ar: f.nameAr?.stringValue || f.nameFr?.stringValue || id,
      },
      description: {
        fr: f.descriptionFr?.stringValue || '',
        ar: f.descriptionAr?.stringValue || '',
      },
      logoUrl: f.logoUrl?.stringValue || '',
      sector: (f.sector?.stringValue || 'electrical') as PartnerBrand['sector'],
      statusLabel: {
        fr: f.statusLabelFr?.stringValue || 'Partenaire Officiel',
        ar: f.statusLabelAr?.stringValue || 'شريك رسمي',
      },
      displayOrder: Number(f.displayOrder?.integerValue ?? 0),
      published: f.published?.booleanValue !== false,
    });
  }

  if (brands.length === 0) {
    throw new Error('Aucune marque publiée trouvée dans Firestore.');
  }

  await apiJson('/api/admin/brands/sync', {
    method: 'POST',
    body: JSON.stringify({ brands }),
  });
  return brands.length;
}

export async function updateQuoteRecord(
  quoteId: string,
  patch: { status: QuoteStatus; adminNotes?: string }
): Promise<void> {
  await apiJson(`/api/admin/quotes/${encodeURIComponent(quoteId)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function deleteQuoteRecord(quoteId: string): Promise<void> {
  await apiJson(`/api/admin/quotes/${encodeURIComponent(quoteId)}`, {
    method: 'DELETE',
  });
}

export async function updateInquiryRecordStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  await apiJson(`/api/admin/inquiries/${encodeURIComponent(inquiryId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  await apiJson(`/api/admin/inquiries/${encodeURIComponent(inquiryId)}`, {
    method: 'DELETE',
  });
}

export async function saveHomepageSection(section: HomepageSectionConfig): Promise<void> {
  await apiJson(`/api/admin/homepage-sections/${encodeURIComponent(section.id)}`, {
    method: 'PUT',
    body: JSON.stringify(section),
  });
}

export async function saveWebsiteContentRecord(record: WebsiteContentRecord): Promise<void> {
  await apiJson(`/api/admin/website-content/${encodeURIComponent(record.id)}`, {
    method: 'PUT',
    body: JSON.stringify(record),
  });
}

export async function saveCompanySettingsRecord(settings: CompanySettingsRecord): Promise<void> {
  await apiJson('/api/admin/company-settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

export async function saveSeoSettingsRecord(seo: SeoSettingsRecord): Promise<void> {
  await apiJson(`/api/admin/seo-settings/${encodeURIComponent(seo.id)}`, {
    method: 'PUT',
    body: JSON.stringify(seo),
  });
}

export async function registerMediaAsset(
  input: Omit<MediaAssetRecord, 'id' | 'createdAt'>
): Promise<MediaAssetRecord> {
  const res = await apiJson<{ asset: MediaAssetRecord }>('/api/admin/media-library', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return res.asset;
}

export async function deleteMediaAssetRecord(assetId: string): Promise<void> {
  await apiJson(`/api/admin/media-library/${encodeURIComponent(assetId)}`, {
    method: 'DELETE',
  });
}

export async function saveAdminInvite(input: {
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  invitedBy: string;
}): Promise<void> {
  await apiJson('/api/admin/invites', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function updateAdminProfileRole(
  uid: string,
  patch: { role: AdminRole; active: boolean }
): Promise<void> {
  await apiJson(`/api/admin/profiles/${encodeURIComponent(uid)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function deleteAdminInviteRecord(emailLower: string): Promise<void> {
  await apiJson(`/api/admin/invites/${encodeURIComponent(emailLower)}`, {
    method: 'DELETE',
  });
}

export interface SocialConnectionStatus {
  connected: boolean;
  facebookPageId: string;
  facebookPageName: string;
  instagramAccountId: string;
  instagramUsername: string;
  connectedAt?: string;
}

export async function fetchSocialConnectionStatus(): Promise<SocialConnectionStatus> {
  return apiJson('/api/admin/social/status');
}

export async function connectSocialAccounts(input: {
  pageAccessToken: string;
  facebookPageId?: string;
  instagramAccountId?: string;
}): Promise<SocialConnectionStatus> {
  return apiJson('/api/admin/social/connect', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function disconnectSocialAccounts(): Promise<void> {
  await apiJson('/api/admin/social/disconnect', { method: 'POST' });
}

export async function publishProductToSocial(input: {
  productId: string;
  targets: Array<'facebook' | 'instagram'>;
  caption: string;
  siteOrigin: string;
}): Promise<{
  results: {
    facebook?: { ok: boolean; postId?: string; error?: string };
    instagram?: { ok: boolean; postId?: string; error?: string };
  };
}> {
  return apiJson('/api/admin/social/publish', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
