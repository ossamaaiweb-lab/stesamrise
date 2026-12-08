import { neon } from '@neondatabase/serverless';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { decryptSecret, encryptSecret } from './auth.ts';
import {
  SEED_BRANDS,
  SEED_CATEGORIES,
  SEED_COMPANY_SETTINGS,
  SEED_HOMEPAGE_SECTIONS,
  SEED_MEDIA_ASSETS,
  SEED_PRODUCTS,
  SEED_SEO_SETTINGS,
  SEED_WEBSITE_CONTENT,
} from '../shared/seedData.ts';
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
  QuotePayload,
  QuoteStatus,
  SeoSettingsRecord,
  StoredInquiry,
  StoredQuote,
  WebsiteContentRecord,
} from '../shared/catalogTypes.ts';

export interface SocialIntegrationConfig {
  facebookPageId: string;
  facebookPageName: string;
  instagramAccountId: string;
  instagramUsername: string;
  pageAccessToken: string;
  connectedAt: string;
}

interface DatabaseSchema {
  version: number;
  adminCredentialHash: string | null;
  socialConfig?: SocialIntegrationConfig | null;
  categories: Category[];
  brands: PartnerBrand[];
  products: Product[];
  inquiries: StoredInquiry[];
  quotes: StoredQuote[];
  homepageSections: HomepageSectionConfig[];
  websiteContent: WebsiteContentRecord[];
  companySettings: CompanySettingsRecord;
  seoSettings: SeoSettingsRecord[];
  mediaLibrary: MediaAssetRecord[];
  adminProfiles: AdminProfileRecord[];
  adminInvites: AdminInviteRecord[];
}

export interface StoredMediaAsset {
  storagePath: string;
  mimeType: string;
  dataBase64: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'samgold-db.json');

function cloneSeed(): DatabaseSchema {
  return {
    version: 2,
    adminCredentialHash: null,
    categories: JSON.parse(JSON.stringify(SEED_CATEGORIES)) as Category[],
    brands: JSON.parse(JSON.stringify(SEED_BRANDS)) as PartnerBrand[],
    products: JSON.parse(JSON.stringify(SEED_PRODUCTS)) as Product[],
    inquiries: [],
    quotes: [],
    homepageSections: JSON.parse(JSON.stringify(SEED_HOMEPAGE_SECTIONS)) as HomepageSectionConfig[],
    websiteContent: JSON.parse(JSON.stringify(SEED_WEBSITE_CONTENT)) as WebsiteContentRecord[],
    companySettings: JSON.parse(JSON.stringify(SEED_COMPANY_SETTINGS)) as CompanySettingsRecord,
    seoSettings: JSON.parse(JSON.stringify(SEED_SEO_SETTINGS)) as SeoSettingsRecord[],
    mediaLibrary: JSON.parse(JSON.stringify(SEED_MEDIA_ASSETS)) as MediaAssetRecord[],
    adminProfiles: [],
    adminInvites: [],
  };
}

class ServerDatabase {
  private localState: DatabaseSchema | null = null;
  private neonInitPromise: Promise<void> | null = null;

  private get databaseUrl(): string | undefined {
    const url = process.env.DATABASE_URL?.trim();
    return url && url.length > 0 ? url : undefined;
  }

  private get sql() {
    const url = this.databaseUrl;
    if (!url) {
      throw new Error('DATABASE_URL is not configured.');
    }
    return neon(url);
  }

  private async ensureNeonReady(): Promise<void> {
    if (!this.databaseUrl) return;
    if (!this.neonInitPromise) {
      this.neonInitPromise = this.initNeonSchemaAndSeed().catch((err) => {
        this.neonInitPromise = null;
        throw err;
      });
    }
    await this.neonInitPromise;
  }

  private async initNeonSchemaAndSeed(): Promise<void> {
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

    // Seed missing categories (preserves existing rows)
    const existingCatRows = await sql`SELECT id FROM categories`;
    const existingCatIds = new Set(existingCatRows.map((r) => r.id as string));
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

    // Seed missing brands (preserves existing rows)
    const existingBrandRows = await sql`SELECT id FROM brands`;
    const existingBrandIds = new Set(existingBrandRows.map((r) => r.id as string));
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

    // Remove legacy 16 demo products (prod-1 .. prod-16)
    await sql`DELETE FROM products WHERE (data->>'isDemo')::boolean = true`;

    // Seed missing real products (ensures all non-demo seed products exist without overwriting existing rows)
    const existingProdRows = await sql`SELECT id FROM products`;
    const existingProdIds = new Set(existingProdRows.map((r) => r.id as string));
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

  private getLocalState(): DatabaseSchema {
    if (this.localState) return this.localState;
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
        if (
          parsed &&
          Array.isArray(parsed.categories) &&
          Array.isArray(parsed.products) &&
          Array.isArray(parsed.brands)
        ) {
          const seed = cloneSeed();
          // Ensure any missing seed brands (like best-mark & sanilum) are merged if version < 2
          const mergedBrands =
            parsed.brands.length < seed.brands.length
              ? [
                  ...parsed.brands,
                  ...seed.brands.filter((sb) => !parsed.brands!.some((b) => b.id === sb.id)),
                ]
              : parsed.brands;

          this.localState = {
            version: 2,
            adminCredentialHash:
              typeof parsed.adminCredentialHash === 'string' ? parsed.adminCredentialHash : null,
            categories: parsed.categories,
            brands: mergedBrands,
            products: parsed.products,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
            homepageSections: Array.isArray(parsed.homepageSections)
              ? parsed.homepageSections
              : seed.homepageSections,
            websiteContent: Array.isArray(parsed.websiteContent)
              ? parsed.websiteContent
              : seed.websiteContent,
            companySettings: parsed.companySettings || seed.companySettings,
            seoSettings: Array.isArray(parsed.seoSettings) ? parsed.seoSettings : seed.seoSettings,
            mediaLibrary: Array.isArray(parsed.mediaLibrary)
              ? parsed.mediaLibrary
              : seed.mediaLibrary,
            adminProfiles: Array.isArray(parsed.adminProfiles) ? parsed.adminProfiles : [],
            adminInvites: Array.isArray(parsed.adminInvites) ? parsed.adminInvites : [],
          };
          return this.localState;
        }
      }
    } catch (err) {
      console.error('Database read error, re-seeding default state:', err);
    }

    const seeded = cloneSeed();
    this.localState = seeded;
    this.persistLocal(seeded);
    return seeded;
  }

  private persistLocal(nextState: DatabaseSchema): void {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${DB_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(nextState, null, 2), 'utf8');
      fs.renameSync(tmpFile, DB_FILE);
    } catch (err) {
      console.warn('Local persistence skipped (read-only filesystem):', (err as Error).message);
    }
  }

  async getAdminHash(): Promise<string | null> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT value FROM app_settings WHERE key = 'admin_credential_hash' LIMIT 1
      `;
      return (rows[0]?.value as string | undefined) ?? null;
    }
    return this.getLocalState().adminCredentialHash;
  }

  async setAdminHash(hash: string): Promise<void> {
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

  async getSocialConfig(): Promise<SocialIntegrationConfig | null> {
    let parsed: SocialIntegrationConfig | null = null;
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT value FROM app_settings WHERE key = 'social_integration_config' LIMIT 1
      `;
      const raw = rows[0]?.value as string | undefined;
      if (raw) {
        try {
          parsed = JSON.parse(raw) as SocialIntegrationConfig;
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

  async saveSocialConfig(config: SocialIntegrationConfig): Promise<void> {
    const encryptedConfig: SocialIntegrationConfig = {
      ...config,
      pageAccessToken: encryptSecret(config.pageAccessToken),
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

  async clearSocialConfig(): Promise<void> {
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
  async listCategories(): Promise<Category[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM categories ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data as Category);
    }
    return [...this.getLocalState().categories].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }

  async saveCategory(category: Category): Promise<Category> {
    const now = new Date().toISOString();
    const record: Category = {
      ...category,
      createdAt: category.createdAt || now,
      updatedAt: now,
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

  async deleteCategory(id: string): Promise<boolean> {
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

  async replaceCategories(categories: Category[]): Promise<Category[]> {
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
  async listBrands(): Promise<PartnerBrand[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM brands ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data as PartnerBrand);
    }
    return [...this.getLocalState().brands].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }

  async saveBrand(brand: PartnerBrand): Promise<PartnerBrand> {
    const now = new Date().toISOString();
    const record: PartnerBrand = {
      ...brand,
      createdAt: brand.createdAt || now,
      updatedAt: now,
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

  async deleteBrand(id: string): Promise<boolean> {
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

  async replaceBrands(brands: PartnerBrand[]): Promise<PartnerBrand[]> {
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
  async listProducts(filters?: {
    category?: string;
    query?: string;
    featured?: boolean;
    application?: string;
    publishedOnly?: boolean;
  }): Promise<Product[]> {
    let result: Product[];
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM products ORDER BY sort_order ASC, created_at DESC
      `;
      result = rows.map((r) => r.data as Product);
    } else {
      result = [...this.getLocalState().products];
    }

    if (filters?.publishedOnly) {
      result = result.filter((p) => p.published);
    }

    if (filters?.category && filters.category !== 'all') {
      result = result.filter((p) => p.categoryId === filters.category);
    }

    if (filters?.application && filters.application !== 'all') {
      result = result.filter(
        (p) => p.application === filters.application || p.application === 'both'
      );
    }

    if (filters?.featured) {
      result = result.filter((p) => p.featured);
    }

    if (filters?.query && filters.query.trim().length > 0) {
      const q = filters.query.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.reference.toLowerCase().includes(q) ||
          p.name.fr.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.shortDescription.fr.toLowerCase().includes(q) ||
          p.shortDescription.ar.toLowerCase().includes(q)
      );
    }

    return result;
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM products WHERE slug = ${slug} LIMIT 1`;
      return rows[0]?.data as Product | undefined;
    }
    return this.getLocalState().products.find((p) => p.slug === slug);
  }

  async getProductById(id: string): Promise<Product | undefined> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM products WHERE id = ${id} LIMIT 1`;
      return rows[0]?.data as Product | undefined;
    }
    return this.getLocalState().products.find((p) => p.id === id);
  }

  async createProduct(input: Omit<Product, 'id' | 'relatedIds'>): Promise<Product> {
    const id = `prod-${crypto.randomBytes(4).toString('hex')}`;
    const existing = await this.listProducts({ category: input.categoryId });
    const sameCategory = existing.slice(0, 3).map((p) => p.id);
    const now = new Date().toISOString();

    const created: Product = {
      ...input,
      id,
      relatedIds: sameCategory,
      createdAt: input.createdAt || now,
      updatedAt: now,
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

  async saveProduct(product: Product): Promise<Product> {
    const now = new Date().toISOString();
    const record: Product = {
      ...product,
      createdAt: product.createdAt || now,
      updatedAt: now,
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

  async updateProduct(
    id: string,
    patch: Partial<Product>
  ): Promise<Product | null> {
    const now = new Date().toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const current = await this.getProductById(id);
      if (!current) return null;
      const updated: Product = {
        ...current,
        ...patch,
        id: current.id,
        name: patch.name ? { ...current.name, ...patch.name } : current.name,
        shortDescription: patch.shortDescription
          ? { ...current.shortDescription, ...patch.shortDescription }
          : current.shortDescription,
        detailedDescription: patch.detailedDescription
          ? { ...current.detailedDescription, ...patch.detailedDescription }
          : current.detailedDescription,
        priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
        updatedAt: now,
      };
      await this.sql`
        UPDATE products SET slug = ${updated.slug}, data = ${JSON.stringify(updated)}::jsonb WHERE id = ${id}
      `;
      return updated;
    }

    const state = this.getLocalState();
    const index = state.products.findIndex((p) => p.id === id);
    if (index < 0) return null;

    const current = state.products[index];
    const updated: Product = {
      ...current,
      ...patch,
      id: current.id,
      name: patch.name ? { ...current.name, ...patch.name } : current.name,
      shortDescription: patch.shortDescription
        ? { ...current.shortDescription, ...patch.shortDescription }
        : current.shortDescription,
      detailedDescription: patch.detailedDescription
        ? { ...current.detailedDescription, ...patch.detailedDescription }
        : current.detailedDescription,
      priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
      updatedAt: now,
    };

    state.products[index] = updated;
    this.persistLocal(state);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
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

  async syncProducts(products: Product[]): Promise<number> {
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
  async saveInquiry(payload: InquiryPayload): Promise<StoredInquiry> {
    const ticketId = `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const now = new Date().toISOString();
    const record: StoredInquiry = {
      ...payload,
      id: ticketId,
      ticketId,
      createdAt: now,
      updatedAt: now,
      type: 'inquiry',
      status: 'new',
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

  async listInquiries(): Promise<StoredInquiry[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries ORDER BY created_at DESC LIMIT 500
      `;
      return rows.map((r) => r.data as StoredInquiry);
    }
    return this.getLocalState().inquiries;
  }

  async updateInquiryStatus(ticketId: string, status: InquiryStatus): Promise<StoredInquiry | null> {
    const now = new Date().toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data as StoredInquiry | undefined;
      if (!current) return null;
      const updated: StoredInquiry = { ...current, status, updatedAt: now };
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

  async deleteInquiry(ticketId: string): Promise<boolean> {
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
  async saveQuote(payload: QuotePayload): Promise<StoredQuote> {
    const products = await this.listProducts();
    const detailedItems = payload.items.map((item, idx) => {
      const product =
        products.find((p) => p.id === item.productId) ||
        products.find((p) => p.reference === item.reference);
      const hasDiscount =
        product &&
        typeof product.discountPriceMad === 'number' &&
        product.discountPriceMad > 0 &&
        product.discountPriceMad < product.priceMad;
      const unitPrice = product ? (hasDiscount ? product.discountPriceMad! : product.priceMad) : 0;
      const lineTotal = Math.round(unitPrice * item.quantity * 100) / 100;
      return {
        id: `qi-${idx}-${crypto.randomBytes(3).toString('hex')}`,
        quoteRequestId: '',
        productId: item.productId,
        reference: item.reference,
        productNameFr: product?.name.fr || item.productNameFr || item.reference,
        productNameAr: product?.name.ar || item.productNameAr || item.reference,
        variant: item.variant || 'Standard',
        quantity: item.quantity,
        unitPriceMad: unitPrice,
        lineTotalMad: lineTotal,
      };
    });

    const estimatedTotalMad = detailedItems.reduce((sum, item) => sum + item.lineTotalMad, 0);
    const ticketId = `DEV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const now = new Date().toISOString();

    const record: StoredQuote = {
      ...payload,
      id: ticketId,
      ticketId,
      createdAt: now,
      updatedAt: now,
      type: 'quote',
      status: 'new',
      estimatedTotalMad: Number(estimatedTotalMad.toFixed(2)),
      itemsCount: detailedItems.length,
      detailedItems: detailedItems.map((di) => ({ ...di, quoteRequestId: ticketId })),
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

  async listQuotes(): Promise<StoredQuote[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes ORDER BY created_at DESC LIMIT 500
      `;
      return rows.map((r) => r.data as StoredQuote);
    }
    return this.getLocalState().quotes;
  }

  async updateQuote(
    ticketId: string,
    patch: { status?: QuoteStatus; adminNotes?: string }
  ): Promise<StoredQuote | null> {
    const now = new Date().toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data as StoredQuote | undefined;
      if (!current) return null;
      const updated: StoredQuote = {
        ...current,
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.adminNotes !== undefined ? { adminNotes: patch.adminNotes } : {}),
        updatedAt: now,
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
    if (patch.adminNotes !== undefined) target.adminNotes = patch.adminNotes;
    target.updatedAt = now;
    this.persistLocal(state);
    return target;
  }

  async deleteQuote(ticketId: string): Promise<boolean> {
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
  async listHomepageSections(): Promise<HomepageSectionConfig[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM homepage_sections ORDER BY sort_order ASC`;
      return rows.map((r) => r.data as HomepageSectionConfig);
    }
    return [...this.getLocalState().homepageSections].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    );
  }

  async saveHomepageSection(section: HomepageSectionConfig): Promise<HomepageSectionConfig> {
    const record: HomepageSectionConfig = { ...section, updatedAt: new Date().toISOString() };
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
  async listWebsiteContent(): Promise<WebsiteContentRecord[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM website_content ORDER BY id ASC`;
      return rows.map((r) => r.data as WebsiteContentRecord);
    }
    return this.getLocalState().websiteContent;
  }

  async saveWebsiteContent(record: WebsiteContentRecord): Promise<WebsiteContentRecord> {
    const updated: WebsiteContentRecord = { ...record, updatedAt: new Date().toISOString() };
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
  async getCompanySettings(): Promise<CompanySettingsRecord> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM company_settings WHERE id = 'main' LIMIT 1`;
      return (rows[0]?.data as CompanySettingsRecord | undefined) || SEED_COMPANY_SETTINGS;
    }
    return this.getLocalState().companySettings;
  }

  async saveCompanySettings(settings: CompanySettingsRecord): Promise<CompanySettingsRecord> {
    const updated: CompanySettingsRecord = {
      ...settings,
      id: 'main',
      updatedAt: new Date().toISOString(),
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
  async listSeoSettings(): Promise<SeoSettingsRecord[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM seo_settings ORDER BY id ASC`;
      return rows.map((r) => r.data as SeoSettingsRecord);
    }
    return this.getLocalState().seoSettings;
  }

  async saveSeoSettings(seo: SeoSettingsRecord): Promise<SeoSettingsRecord> {
    const updated: SeoSettingsRecord = { ...seo, updatedAt: new Date().toISOString() };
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
  async listMediaLibrary(): Promise<MediaAssetRecord[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM media_library ORDER BY created_at DESC`;
      return rows.map((r) => r.data as MediaAssetRecord);
    }
    return this.getLocalState().mediaLibrary;
  }

  async registerMediaAsset(asset: Omit<MediaAssetRecord, 'id' | 'createdAt'>): Promise<MediaAssetRecord> {
    const record: MediaAssetRecord = {
      ...asset,
      id: `media-${crypto.randomBytes(4).toString('hex')}`,
      createdAt: new Date().toISOString(),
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

  async deleteMediaLibraryRecord(id: string): Promise<boolean> {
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
  async listAdminProfiles(): Promise<AdminProfileRecord[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_profiles ORDER BY id ASC`;
      return rows.map((r) => r.data as AdminProfileRecord);
    }
    return this.getLocalState().adminProfiles;
  }

  async updateAdminProfileRole(uid: string, role: AdminRole, active: boolean): Promise<boolean> {
    const now = new Date().toISOString();
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_profiles WHERE id = ${uid} LIMIT 1`;
      const current = rows[0]?.data as AdminProfileRecord | undefined;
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

  async listAdminInvites(): Promise<AdminInviteRecord[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM admin_invites ORDER BY id ASC`;
      return rows.map((r) => r.data as AdminInviteRecord);
    }
    return this.getLocalState().adminInvites;
  }

  async saveAdminInvite(invite: AdminInviteRecord): Promise<AdminInviteRecord> {
    const now = new Date().toISOString();
    const record: AdminInviteRecord = {
      ...invite,
      id: invite.email.trim().toLowerCase(),
      email: invite.email.trim().toLowerCase(),
      createdAt: invite.createdAt || now,
      updatedAt: now,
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

  async deleteAdminInvite(emailLower: string): Promise<boolean> {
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
  async saveMediaAsset(asset: StoredMediaAsset): Promise<void> {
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

  async getMediaAsset(storagePath: string): Promise<StoredMediaAsset | null> {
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
      storagePath: row.storage_path as string,
      mimeType: row.mime_type as string,
      dataBase64: row.data_base64 as string,
    };
  }

  async deleteMediaAsset(storagePath: string): Promise<void> {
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
        this.listQuotes(),
      ]);
      return {
        categoriesCount: categories.length,
        productsCount: products.length,
        inquiriesCount: inquiries.length,
        quotesCount: quotes.length,
        pendingQuotesCount: quotes.filter((q) => q.status === 'pending' || q.status === 'new').length,
        newInquiriesCount: inquiries.filter((i) => i.status === 'new').length,
        storageMode: 'neon-postgres' as const,
      };
    }

    const state = this.getLocalState();
    return {
      categoriesCount: state.categories.length,
      productsCount: state.products.length,
      inquiriesCount: state.inquiries.length,
      quotesCount: state.quotes.length,
      pendingQuotesCount: state.quotes.filter((q) => q.status === 'pending' || q.status === 'new').length,
      newInquiriesCount: state.inquiries.filter((i) => i.status === 'new').length,
      storageMode: 'local-json' as const,
    };
  }
}

export const serverDb = new ServerDatabase();
