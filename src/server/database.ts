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
  private state: DatabaseSchema;

  constructor() {
    this.state = this.loadOrInitialize();
  }

  private loadOrInitialize(): DatabaseSchema {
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
          return {
            version: parsed.version ?? 1,
            adminCredentialHash:
              typeof parsed.adminCredentialHash === 'string' ? parsed.adminCredentialHash : null,
            categories: parsed.categories,
            brands: parsed.brands,
            products: parsed.products,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
          };
        }
      }
    } catch (err) {
      console.error('Database read error, re-seeding default state:', err);
    }

    const seeded = cloneSeed();
    this.persist(seeded);
    return seeded;
  }

  private persist(nextState: DatabaseSchema): void {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = `${DB_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(nextState, null, 2), 'utf8');
    fs.renameSync(tmpFile, DB_FILE);
  }

  getAdminHash(): string | null {
    return this.state.adminCredentialHash;
  }

  setAdminHash(hash: string): void {
    this.state.adminCredentialHash = hash;
    this.persist(this.state);
  }

  listCategories(): Category[] {
    return this.state.categories;
  }

  listBrands(): PartnerBrand[] {
    return this.state.brands;
  }

  listProducts(filters?: {
    category?: string;
    query?: string;
    featured?: boolean;
    application?: string;
  }): Product[] {
    let result = [...this.state.products];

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

  getProductBySlug(slug: string): Product | undefined {
    return this.state.products.find((p) => p.slug === slug);
  }

  getProductById(id: string): Product | undefined {
    return this.state.products.find((p) => p.id === id);
  }

  createProduct(input: Omit<Product, 'id' | 'relatedIds'>): Product {
    const id = `prod-${crypto.randomBytes(4).toString('hex')}`;
    const sameCategory = this.state.products
      .filter((p) => p.categoryId === input.categoryId)
      .slice(0, 3)
      .map((p) => p.id);

    const created: Product = {
      ...input,
      id,
      relatedIds: sameCategory,
    };
    this.state.products.unshift(created);
    this.persist(this.state);
    return created;
  }

  updateProduct(
    id: string,
    patch: Partial<Pick<Product, 'priceMad' | 'featured' | 'name' | 'shortDescription' | 'priceUnit'>>
  ): Product | null {
    const index = this.state.products.findIndex((p) => p.id === id);
    if (index < 0) return null;

    const current = this.state.products[index];
    const updated: Product = {
      ...current,
      ...patch,
      name: patch.name ? { ...current.name, ...patch.name } : current.name,
      shortDescription: patch.shortDescription
        ? { ...current.shortDescription, ...patch.shortDescription }
        : current.shortDescription,
      priceUnit: patch.priceUnit ? { ...current.priceUnit, ...patch.priceUnit } : current.priceUnit,
    };

    this.state.products[index] = updated;
    this.persist(this.state);
    return updated;
  }

  deleteProduct(id: string): boolean {
    const before = this.state.products.length;
    this.state.products = this.state.products.filter((p) => p.id !== id);
    if (this.state.products.length === before) return false;
    this.persist(this.state);
    return true;
  }

  saveInquiry(payload: InquiryPayload): StoredInquiry {
    const record: StoredInquiry = {
      ...payload,
      ticketId: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      createdAt: new Date().toISOString(),
      type: 'inquiry',
      status: 'new',
    };
    this.state.inquiries.unshift(record);
    if (this.state.inquiries.length > 500) {
      this.state.inquiries.pop();
    }
    this.persist(this.state);
    return record;
  }

  listInquiries(): StoredInquiry[] {
    return this.state.inquiries;
  }

  updateInquiryStatus(ticketId: string, status: InquiryStatus): StoredInquiry | null {
    const target = this.state.inquiries.find((i) => i.ticketId === ticketId);
    if (!target) return null;
    target.status = status;
    this.persist(this.state);
    return target;
  }

  saveQuote(payload: QuotePayload): StoredQuote {
    const estimatedTotalMad = payload.items.reduce((sum, item) => {
      const product =
        this.state.products.find((p) => p.id === item.productId) ||
        this.state.products.find((p) => p.reference === item.reference);
      const unitPrice = product ? product.priceMad : 0;
      return sum + unitPrice * item.quantity;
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
    this.state.quotes.unshift(record);
    if (this.state.quotes.length > 500) {
      this.state.quotes.pop();
    }
    this.persist(this.state);
    return record;
  }

  listQuotes(): StoredQuote[] {
    return this.state.quotes;
  }

  updateQuoteStatus(ticketId: string, status: QuoteStatus): StoredQuote | null {
    const target = this.state.quotes.find((q) => q.ticketId === ticketId);
    if (!target) return null;
    target.status = status;
    this.persist(this.state);
    return target;
  }

  getStats() {
    return {
      categoriesCount: this.state.categories.length,
      productsCount: this.state.products.length,
      inquiriesCount: this.state.inquiries.length,
      quotesCount: this.state.quotes.length,
      pendingQuotesCount: this.state.quotes.filter((q) => q.status === 'pending').length,
      newInquiriesCount: this.state.inquiries.filter((i) => i.status === 'new').length,
    };
  }
}

export const serverDb = new ServerDatabase();
