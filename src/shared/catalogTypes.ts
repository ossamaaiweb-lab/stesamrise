export type Language = 'fr' | 'ar';

export interface BilingualText {
  fr: string;
  ar: string;
}

export type SchematicType =
  | 'bolt'
  | 'screw'
  | 'nut'
  | 'washer'
  | 'anchor'
  | 'bracket'
  | 'enclosure'
  | 'cable'
  | 'switch'
  | 'socket'
  | 'breaker'
  | 'led'
  | 'pendant'
  | 'wallLamp'
  | 'deskLamp';

export type AvailabilityStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'on_order';

export type AdminRole = 'super_admin' | 'admin' | 'editor';

export interface Category {
  id: string;
  slug: string;
  name: BilingualText;
  description: BilingualText;
  image: string;
  imageFocus?: string;
  icon: string;
  schematic: SchematicType;
  displayOrder: number;
  published: boolean;
  subcategories: BilingualText[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSpec {
  label: BilingualText;
  value: BilingualText;
}

export interface ProductImageItem {
  id: string;
  productId: string;
  url: string;
  altFr?: string;
  altAr?: string;
  isMain: boolean;
  sortOrder: number;
  fileName?: string;
  mimeType?: string;
  sizeBytes?: number;
}

export interface Product {
  id: string;
  slug: string;
  reference: string;
  categoryId: string;
  brandId?: string;
  featured: boolean;
  published: boolean;
  isDemo: boolean;
  application: 'industrial' | 'residential' | 'both';
  name: BilingualText;
  shortDescription: BilingualText;
  detailedDescription: BilingualText;
  image: string;
  galleryImages?: string[];
  imageFocus?: string;
  schematic: SchematicType;
  priceMad: number;
  discountPriceMad?: number | null;
  priceUnit: BilingualText;
  stockQuantity: number;
  availabilityStatus: AvailabilityStatus;
  variants: string[];
  specs: ProductSpec[];
  relatedIds: string[];
  /** Optional manual position in the public catalog; lower values appear first. */
  displayOrder?: number;
  seoTitle?: BilingualText;
  seoDescription?: BilingualText;
  createdAt?: string;
  updatedAt?: string;
}

export interface PartnerBrand {
  id: string;
  code: string;
  name: BilingualText;
  sector: 'fasteners' | 'electrical' | 'lighting';
  description: BilingualText;
  logoUrl?: string;
  statusLabel: BilingualText;
  displayOrder: number;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface QuoteItem {
  productId: string;
  reference: string;
  name: BilingualText;
  variant: string;
  quantity: number;
  priceMad: number;
  priceUnit: BilingualText;
  image: string;
}

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  language: Language;
}

export interface QuotePayload {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  city?: string;
  notes?: string;
  language: Language;
  items: Array<{
    productId: string;
    reference: string;
    productNameFr?: string;
    productNameAr?: string;
    variant: string;
    quantity: number;
    unitPriceMad?: number;
  }>;
}

export type InquiryStatus = 'new' | 'in_progress' | 'resolved';
export type QuoteStatus = 'new' | 'pending' | 'contacted' | 'completed' | 'cancelled';

export interface SubmissionRecord {
  id?: string;
  ticketId: string;
  createdAt: string;
  updatedAt?: string;
  type: 'inquiry' | 'quote';
}

export interface StoredInquiry extends InquiryPayload, SubmissionRecord {
  status: InquiryStatus;
}

export interface StoredQuoteItem {
  id?: string;
  quoteRequestId: string;
  productId: string;
  reference: string;
  productNameFr: string;
  productNameAr: string;
  variant: string;
  quantity: number;
  unitPriceMad: number;
  lineTotalMad: number;
}

export interface StoredQuote extends QuotePayload, SubmissionRecord {
  status: QuoteStatus;
  estimatedTotalMad: number;
  itemsCount: number;
  adminNotes?: string;
  detailedItems?: StoredQuoteItem[];
}

export type HomepageSectionKey =
  | 'hero'
  | 'categories'
  | 'why_us'
  | 'featured_products'
  | 'promo_banner'
  | 'about_preview'
  | 'cta_banner';

export interface HomepageSectionConfig {
  id: string;
  sectionKey: HomepageSectionKey;
  displayOrder: number;
  visible: boolean;
  bgImage?: string;
  eyebrowFr?: string;
  eyebrowAr?: string;
  titleFr: string;
  titleAr: string;
  subtitleFr?: string;
  subtitleAr?: string;
  bodyFr?: string;
  bodyAr?: string;
  primaryBtnLabelFr?: string;
  primaryBtnLabelAr?: string;
  primaryBtnLink?: string;
  secondaryBtnLabelFr?: string;
  secondaryBtnLabelAr?: string;
  secondaryBtnLink?: string;
  featuredProductIds?: string[];
  featuredCategoryIds?: string[];
  updatedAt?: string;
}

export interface WebsiteContentItem {
  id: string;
  titleFr: string;
  titleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  badgeFr?: string;
  badgeAr?: string;
}

export interface WebsiteContentRecord {
  id: string;
  contentKey:
    | 'about_us'
    | 'company_values'
    | 'services'
    | 'contact_page'
    | 'footer_nav';
  titleFr?: string;
  titleAr?: string;
  subtitleFr?: string;
  subtitleAr?: string;
  bodyFr?: string;
  bodyAr?: string;
  missionTitleFr?: string;
  missionTitleAr?: string;
  missionBodyFr?: string;
  missionBodyAr?: string;
  visionTitleFr?: string;
  visionTitleAr?: string;
  visionBodyFr?: string;
  visionBodyAr?: string;
  items?: WebsiteContentItem[];
  updatedAt?: string;
}

export interface CompanySettingsRecord {
  id: string;
  companyNameFr: string;
  companyNameAr: string;
  logoUrl: string;
  shortDescriptorFr: string;
  shortDescriptorAr: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressFr: string;
  addressAr: string;
  cityFr: string;
  cityAr: string;
  countryFr: string;
  countryAr: string;
  googleMapsUrl: string;
  mapLat: string;
  mapLng: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  businessHoursFr: string;
  businessHoursAr: string;
  currency: string;
  defaultLanguage: Language;
  showPrices: boolean;
  enableQuoteCart: boolean;
  maintenanceMode: boolean;
  updatedAt?: string;
}

export interface SeoSettingsRecord {
  id: string;
  pageKey: 'home' | 'about' | 'products' | 'categories' | 'brands' | 'contact';
  titleFr: string;
  titleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  ogTitleFr: string;
  ogTitleAr: string;
  ogDescriptionFr: string;
  ogDescriptionAr: string;
  ogImage: string;
  updatedAt?: string;
}

export type MediaFolder = 'products' | 'categories' | 'brands' | 'homepage' | 'general';

export interface MediaAssetRecord {
  id: string;
  url: string;
  storagePath?: string;
  fileName: string;
  folder: MediaFolder;
  mimeType: string;
  sizeBytes: number;
  uploadedBy?: string;
  createdAt?: string;
}

export interface AdminProfileRecord {
  id: string;
  uid: string;
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminInviteRecord {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  invitedBy: string;
  createdAt?: string;
  updatedAt?: string;
}
