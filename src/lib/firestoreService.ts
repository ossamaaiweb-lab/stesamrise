import { getStoredAdminToken } from '../context/AuthContext';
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
  MediaFolder,
  PartnerBrand,
  Product,
  ProductImageItem,
  QuotePayload,
  QuoteStatus,
  SeoSettingsRecord,
  StoredInquiry,
  StoredQuote,
  StoredQuoteItem,
  WebsiteContentRecord,
} from '../shared/catalogTypes';
import {
  SEED_BRANDS,
  SEED_CATEGORIES,
  SEED_COMPANY_SETTINGS,
  SEED_HOMEPAGE_SECTIONS,
  SEED_MEDIA_ASSETS,
  SEED_PRODUCTS,
  SEED_SEO_SETTINGS,
  SEED_WEBSITE_CONTENT,
} from '../shared/seedData';

export function slugifyText(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 72) || `item-${Date.now()}`
  );
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredAdminToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers });
  const text = await res.text();
  let parsed: unknown = {};
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Erreur serveur (${res.status})`);
  }
  if (!res.ok) {
    const errMsg = (parsed as { error?: string })?.error || `Erreur serveur (${res.status})`;
    throw new Error(errMsg);
  }
  return parsed as T;
}

export async function ensureInitialFirestoreSeed(
  _adminEmail?: string,
  _forceOverwrite = false
): Promise<void> {
  // No-op: catalog is served directly from the server API / seed data
}

export async function fetchPublicSiteBundle() {
  try {
    return await apiRequest<{
      categories: Category[];
      brands: PartnerBrand[];
      products: Product[];
      homepageSections: HomepageSectionConfig[];
      websiteContent: WebsiteContentRecord[];
      companySettings: CompanySettingsRecord | null;
      seoSettings: SeoSettingsRecord[];
    }>('/api/public/bundle');
  } catch {
    return {
      categories: SEED_CATEGORIES,
      brands: SEED_BRANDS,
      products: SEED_PRODUCTS,
      homepageSections: SEED_HOMEPAGE_SECTIONS,
      websiteContent: SEED_WEBSITE_CONTENT,
      companySettings: SEED_COMPANY_SETTINGS,
      seoSettings: SEED_SEO_SETTINGS,
    };
  }
}

export async function submitPublicQuoteRequest(
  payload: QuotePayload,
  _catalogProducts: Product[]
): Promise<{ ticketId: string; estimatedTotalMad: number }> {
  const res = await apiRequest<{ ticketId: string; quote?: { estimatedTotalMad?: number } }>(
    '/api/public/quotes',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  return {
    ticketId: res.ticketId,
    estimatedTotalMad: res.quote?.estimatedTotalMad ?? 0,
  };
}

export async function submitPublicInquiry(payload: InquiryPayload): Promise<{ ticketId: string }> {
  return apiRequest<{ ticketId: string }>('/api/public/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchAdminDashboardData() {
  return apiRequest<{
    categories: Category[];
    brands: PartnerBrand[];
    products: Product[];
    productImages: ProductImageItem[];
    quotes: StoredQuote[];
    quoteItems: StoredQuoteItem[];
    inquiries: StoredInquiry[];
    homepageSections: HomepageSectionConfig[];
    websiteContent: WebsiteContentRecord[];
    companySettings: CompanySettingsRecord;
    seoSettings: SeoSettingsRecord[];
    mediaAssets: MediaAssetRecord[];
    adminProfiles: AdminProfileRecord[];
    profiles: AdminProfileRecord[];
    adminInvites: AdminInviteRecord[];
  }>('/api/admin/dashboard');
}

export async function saveProductRecord(
  draft: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  galleryUrls: string[]
): Promise<string> {
  const id = draft.id || makeDocId('prod');
  const slug = draft.slug.trim() || slugifyText(`${draft.name.fr}-${draft.reference}`);
  const cleanGallery = galleryUrls.map((u) => u.trim()).filter(Boolean);
  const mainImage = draft.image.trim() || cleanGallery[0] || '';
  const finalGallery =
    cleanGallery.length > 0 ? cleanGallery : mainImage ? [mainImage] : [];

  const product: Product = {
    ...draft,
    id,
    slug,
    image: mainImage,
    galleryImages: finalGallery,
    updatedAt: new Date().toISOString(),
  };

  await apiRequest('/api/admin/products/upsert', {
    method: 'POST',
    body: JSON.stringify(product),
  });
  return id;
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
  await apiRequest(`/api/admin/products/${encodeURIComponent(productId)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function duplicateProductRecord(product: Product): Promise<string> {
  const copyRef = `${product.reference}-COPY`;
  return saveProductRecord(
    {
      ...product,
      id: undefined,
      reference: copyRef,
      slug: slugifyText(`${product.name.fr}-${copyRef}-${Date.now().toString(36).slice(-4)}`),
      name: {
        fr: `${product.name.fr} (Copie)`,
        ar: `${product.name.ar} (نسخة)`,
      },
      published: false,
      featured: false,
      isDemo: false,
    },
    product.galleryImages || [product.image]
  );
}

export async function deleteProductRecord(productId: string): Promise<void> {
  await apiRequest(`/api/admin/products/${encodeURIComponent(productId)}`, {
    method: 'DELETE',
  });
}

export async function saveCategoryRecord(
  draft: Omit<Category, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const id = draft.id || slugifyText(draft.name.fr);
  const category: Category = {
    ...draft,
    id,
    slug: draft.slug.trim() || slugifyText(draft.name.fr),
    updatedAt: new Date().toISOString(),
  };
  await apiRequest('/api/admin/categories/upsert', {
    method: 'POST',
    body: JSON.stringify(category),
  });
  return id;
}

export async function deleteCategoryRecord(categoryId: string): Promise<void> {
  await apiRequest(`/api/admin/categories/${encodeURIComponent(categoryId)}`, {
    method: 'DELETE',
  });
}

export async function saveBrandRecord(
  draft: Omit<PartnerBrand, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const id = draft.id || makeDocId('brand');
  const brand: PartnerBrand = {
    ...draft,
    id,
    updatedAt: new Date().toISOString(),
  };
  await apiRequest('/api/admin/brands/upsert', {
    method: 'POST',
    body: JSON.stringify(brand),
  });
  return id;
}

export async function deleteBrandRecord(brandId: string): Promise<void> {
  await apiRequest(`/api/admin/brands/${encodeURIComponent(brandId)}`, {
    method: 'DELETE',
  });
}

export async function updateQuoteRecord(
  quoteId: string,
  patch: { status?: QuoteStatus; adminNotes?: string }
): Promise<void> {
  await apiRequest(`/api/admin/quotes/${encodeURIComponent(quoteId)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function deleteQuoteRecord(quoteId: string): Promise<void> {
  await apiRequest(`/api/admin/quotes/${encodeURIComponent(quoteId)}`, {
    method: 'DELETE',
  });
}

export async function updateInquiryRecordStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  await apiRequest(`/api/admin/inquiries/${encodeURIComponent(inquiryId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  await apiRequest(`/api/admin/inquiries/${encodeURIComponent(inquiryId)}`, {
    method: 'DELETE',
  });
}

export async function saveHomepageSection(section: HomepageSectionConfig): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = dash.homepageSections.map((s) => (s.id === section.id ? section : s));
  if (!next.some((s) => s.id === section.id)) next.push(section);
  await apiRequest('/api/admin/settings/homepage_sections', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function saveWebsiteContentRecord(record: WebsiteContentRecord): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = dash.websiteContent.map((w) => (w.id === record.id ? record : w));
  if (!next.some((w) => w.id === record.id)) next.push(record);
  await apiRequest('/api/admin/settings/website_content', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function saveCompanySettingsRecord(settings: CompanySettingsRecord): Promise<void> {
  await apiRequest('/api/admin/settings/company_settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

export async function saveSeoSettingsRecord(seo: SeoSettingsRecord): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = dash.seoSettings.map((s) => (s.id === seo.id ? seo : s));
  if (!next.some((s) => s.id === seo.id)) next.push(seo);
  await apiRequest('/api/admin/settings/seo_settings', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function registerMediaAsset(input: {
  url: string;
  storagePath?: string;
  fileName: string;
  folder: MediaFolder;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string;
}): Promise<MediaAssetRecord> {
  const id = makeDocId('media');
  const record: MediaAssetRecord = {
    id,
    url: input.url,
    storagePath: input.storagePath,
    fileName: input.fileName,
    folder: input.folder,
    mimeType: input.mimeType,
    sizeBytes: input.sizeBytes,
    uploadedBy: input.uploadedBy,
    createdAt: new Date().toISOString(),
  };
  try {
    const dash = await fetchAdminDashboardData();
    const list = [record, ...(dash.mediaAssets || SEED_MEDIA_ASSETS)];
    await apiRequest('/api/admin/settings/media_assets', {
      method: 'PUT',
      body: JSON.stringify(list),
    });
  } catch {
    // Ignore non-fatal media registry update errors
  }
  return record;
}

export async function deleteMediaAssetRecord(assetId: string): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = (dash.mediaAssets || []).filter((a) => a.id !== assetId);
  await apiRequest('/api/admin/settings/media_assets', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function saveAdminInvite(input: {
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  invitedBy: string;
}): Promise<void> {
  const emailLower = input.email.trim().toLowerCase();
  const dash = await fetchAdminDashboardData();
  const record: AdminInviteRecord = {
    id: emailLower,
    email: emailLower,
    fullName: input.fullName.trim(),
    role: input.role,
    active: input.active,
    invitedBy: input.invitedBy,
    createdAt: new Date().toISOString(),
  };
  const next = [...dash.adminInvites.filter((i) => i.email !== emailLower), record];
  await apiRequest('/api/admin/settings/admin_invites', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function updateAdminProfileRole(
  uid: string,
  patch: { role?: AdminRole; active?: boolean }
): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = dash.adminProfiles.map((p) => (p.uid === uid ? { ...p, ...patch } : p));
  await apiRequest('/api/admin/settings/admin_profiles', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}

export async function deleteAdminInviteRecord(emailLower: string): Promise<void> {
  const dash = await fetchAdminDashboardData();
  const next = dash.adminInvites.filter((i) => i.email !== emailLower.trim().toLowerCase());
  await apiRequest('/api/admin/settings/admin_invites', {
    method: 'PUT',
    body: JSON.stringify(next),
  });
}
