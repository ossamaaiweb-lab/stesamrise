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
  const token =
    typeof window !== 'undefined' ? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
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
