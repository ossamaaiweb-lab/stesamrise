import { neon } from '@neondatabase/serverless';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { CATEGORIES, PARTNER_BRANDS, PRODUCTS } from '../shared/catalogData.ts';
import {
  Category,
  InquiryPayload,
  InquiryStatus,
  PartnerBrand,
  Product,
  QuotePayload,
  QuoteStatus,
  StoredInquiry,
  StoredQuote,
} from '../shared/catalogTypes.ts';

interface DatabaseSchema {
  version: number;
  adminCredentialHash: string | null;
  categories: Category[];
  brands: PartnerBrand[];
  products: Product[];
  inquiries: StoredInquiry[];
  quotes: StoredQuote[];
  settings?: Record<string, unknown>;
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
    version: 1,
    adminCredentialHash: null,
    categories: JSON.parse(JSON.stringify(CATEGORIES)) as Category[],
    brands: JSON.parse(JSON.stringify(PARTNER_BRANDS)) as PartnerBrand[],
    products: JSON.parse(JSON.stringify(PRODUCTS)) as Product[],
    inquiries: [],
    quotes: [],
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
          this.localState = {
            version: parsed.version ?? 1,
            adminCredentialHash:
              typeof parsed.adminCredentialHash === 'string' ? parsed.adminCredentialHash : null,
            categories: parsed.categories,
            brands: parsed.brands,
            products: parsed.products,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
            settings:
              parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {},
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

  async listCategories(): Promise<Category[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM categories ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data as Category);
    }
    return this.getLocalState().categories;
  }

  async listBrands(): Promise<PartnerBrand[]> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT data FROM brands ORDER BY sort_order ASC, id ASC`;
      return rows.map((r) => r.data as PartnerBrand);
    }
    return this.getLocalState().brands;
  }

  async listProducts(filters?: {
    category?: string;
    query?: string;
    featured?: boolean;
    application?: string;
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

    const created: Product = {
      ...input,
      id,
      relatedIds: sameCategory,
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

  async updateProduct(
    id: string,
    patch: Partial<Pick<Product, 'priceMad' | 'featured' | 'name' | 'shortDescription' | 'priceUnit'>>
  ): Promise<Product | null> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const current = await this.getProductById(id);
      if (!current) return null;
      const updated: Product = {
        ...current,
        ...patch,
        name: patch.name ? { ...current.name, ...patch.name } : current.name,
        shortDescription: patch.shortDescription
          ? { ...current.shortDescription, ...patch.shortDescription }
          : current.shortDescription,
        priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
      };
      await this.sql`
        UPDATE products SET data = ${JSON.stringify(updated)}::jsonb WHERE id = ${id}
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
      name: patch.name ? { ...current.name, ...patch.name } : current.name,
      shortDescription: patch.shortDescription
        ? { ...current.shortDescription, ...patch.shortDescription }
        : current.shortDescription,
      priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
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

  async saveInquiry(payload: InquiryPayload): Promise<StoredInquiry> {
    const record: StoredInquiry = {
      ...payload,
      ticketId: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      createdAt: new Date().toISOString(),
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
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM inquiries WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data as StoredInquiry | undefined;
      if (!current) return null;
      const updated: StoredInquiry = { ...current, status };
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

  async saveQuote(payload: QuotePayload): Promise<StoredQuote> {
    const products = await this.listProducts();
    const estimatedTotalMad = payload.items.reduce((sum, item) => {
      const product =
        products.find((p) => p.id === item.productId) ||
        products.find((p) => p.reference === item.reference);
      const hasDiscount =
        product &&
        typeof product.discountPriceMad === 'number' &&
        product.discountPriceMad > 0 &&
        product.discountPriceMad < product.priceMad;
      const unitPrice = product ? (hasDiscount ? product.discountPriceMad! : product.priceMad) : 0;
      return sum + Math.round(unitPrice * item.quantity * 100) / 100;
    }, 0);

    const record: StoredQuote = {
      ...payload,
      ticketId: `DEV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      createdAt: new Date().toISOString(),
      type: 'quote',
      status: 'pending',
      estimatedTotalMad: Number(estimatedTotalMad.toFixed(2)),
      itemsCount: payload.items.length,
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

  async updateQuoteStatus(ticketId: string, status: QuoteStatus): Promise<StoredQuote | null> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`
        SELECT data FROM quotes WHERE ticket_id = ${ticketId} LIMIT 1
      `;
      const current = rows[0]?.data as StoredQuote | undefined;
      if (!current) return null;
      const updated: StoredQuote = { ...current, status };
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

  async getSettingJson<T>(key: string, fallback: T): Promise<T> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const rows = await this.sql`SELECT value FROM app_settings WHERE key = ${key} LIMIT 1`;
      const raw = rows[0]?.value as string | undefined;
      if (!raw) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    }
    const state = this.getLocalState();
    const val = state.settings?.[key];
    return val !== undefined ? (val as T) : fallback;
  }

  async setSettingJson<T>(key: string, value: T): Promise<void> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      const raw = JSON.stringify(value);
      await this.sql`
        INSERT INTO app_settings (key, value)
        VALUES (${key}, ${raw})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
      `;
      return;
    }
    const state = this.getLocalState();
    if (!state.settings) state.settings = {};
    state.settings[key] = value;
    this.persistLocal(state);
  }

  async upsertCategory(cat: Category): Promise<Category> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO categories (id, sort_order, data)
        VALUES (${cat.id}, ${cat.displayOrder ?? 0}, ${JSON.stringify(cat)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET sort_order = EXCLUDED.sort_order,
              data = EXCLUDED.data
      `;
      return cat;
    }
    const state = this.getLocalState();
    const idx = state.categories.findIndex((c) => c.id === cat.id);
    if (idx >= 0) state.categories[idx] = cat;
    else state.categories.push(cat);
    this.persistLocal(state);
    return cat;
  }

  async deleteCategory(id: string): Promise<boolean> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM categories WHERE id = ${id}`;
      return true;
    }
    const state = this.getLocalState();
    state.categories = state.categories.filter((c) => c.id !== id);
    this.persistLocal(state);
    return true;
  }

  async upsertBrand(brand: PartnerBrand): Promise<PartnerBrand> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO brands (id, sort_order, data)
        VALUES (${brand.id}, ${brand.displayOrder ?? 0}, ${JSON.stringify(brand)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET sort_order = EXCLUDED.sort_order,
              data = EXCLUDED.data
      `;
      return brand;
    }
    const state = this.getLocalState();
    const idx = state.brands.findIndex((b) => b.id === brand.id);
    if (idx >= 0) state.brands[idx] = brand;
    else state.brands.push(brand);
    this.persistLocal(state);
    return brand;
  }

  async deleteBrand(id: string): Promise<boolean> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM brands WHERE id = ${id}`;
      return true;
    }
    const state = this.getLocalState();
    state.brands = state.brands.filter((b) => b.id !== id);
    this.persistLocal(state);
    return true;
  }

  async upsertProduct(product: Product): Promise<Product> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`
        INSERT INTO products (id, slug, sort_order, data)
        VALUES (${product.id}, ${product.slug}, 0, ${JSON.stringify(product)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET slug = EXCLUDED.slug,
              data = EXCLUDED.data
      `;
      return product;
    }
    const state = this.getLocalState();
    const idx = state.products.findIndex((p) => p.id === product.id);
    if (idx >= 0) state.products[idx] = product;
    else state.products.unshift(product);
    this.persistLocal(state);
    return product;
  }

  async deleteQuote(ticketId: string): Promise<boolean> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM quotes WHERE ticket_id = ${ticketId}`;
      return true;
    }
    const state = this.getLocalState();
    state.quotes = state.quotes.filter((q) => q.ticketId !== ticketId);
    this.persistLocal(state);
    return true;
  }

  async deleteInquiry(ticketId: string): Promise<boolean> {
    if (this.databaseUrl) {
      await this.ensureNeonReady();
      await this.sql`DELETE FROM inquiries WHERE ticket_id = ${ticketId}`;
      return true;
    }
    const state = this.getLocalState();
    state.inquiries = state.inquiries.filter((i) => i.ticketId !== ticketId);
    this.persistLocal(state);
    return true;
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
        pendingQuotesCount: quotes.filter((q) => q.status === 'pending').length,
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
      pendingQuotesCount: state.quotes.filter((q) => q.status === 'pending').length,
      newInquiriesCount: state.inquiries.filter((i) => i.status === 'new').length,
      storageMode: 'local-json' as const,
    };
  }
}

export const serverDb = new ServerDatabase();
