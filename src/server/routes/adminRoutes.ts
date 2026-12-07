import { Request, Response, Router } from 'express';
import {
  AdminRole,
  Category,
  CompanySettingsRecord,
  HomepageSectionConfig,
  InquiryStatus,
  MediaAssetRecord,
  PartnerBrand,
  Product,
  QuoteStatus,
  SeoSettingsRecord,
  WebsiteContentRecord,
} from '../../shared/catalogTypes.ts';
import { asyncHandler } from '../asyncHandler.ts';
import {
  decodeAdminToken,
  hasEnvPasscode,
  hashPassword,
  isAdminInitialized,
  issueAdminToken,
  requireAdminAuth,
  verifyAdminEmail,
  verifyAdminPasscode,
} from '../auth.ts';
import { serverDb } from '../database.ts';
import { sanitizeString, slugify } from '../validators.ts';

export const adminRouter = Router();

adminRouter.get(
  '/status',
  asyncHandler(async (_req: Request, res: Response) => {
    res.json({
      initialized: await isAdminInitialized(),
      envPasscodeActive: hasEnvPasscode(),
    });
  })
);

adminRouter.post(
  '/bootstrap',
  asyncHandler(async (req: Request, res: Response) => {
    if (process.env.NODE_ENV === 'production' && process.env.ALLOW_ADMIN_BOOTSTRAP !== 'true') {
      res.status(403).json({
        error: 'Admin bootstrap is disabled in production. Configure ADMIN_PASSCODE in environment variables.',
      });
      return;
    }
    if (await isAdminInitialized()) {
      res.status(409).json({ error: 'Admin passcode is already configured.' });
      return;
    }
    const body = (req.body ?? {}) as Record<string, unknown>;
    const passcode = sanitizeString(body.passcode, 128);
    if (passcode.length < 6) {
      res.status(400).json({ error: 'Passcode must be at least 6 characters.' });
      return;
    }
    await serverDb.setAdminHash(hashPassword(passcode));
    const token = issueAdminToken();
    res.status(201).json({ token });
  })
);

adminRouter.post(
  '/login',
  asyncHandler(async (req: Request, res: Response) => {
    if (!(await isAdminInitialized())) {
      res.status(400).json({
        error: 'Admin credentials are not configured in environment variables.',
      });
      return;
    }
    const body = (req.body ?? {}) as Record<string, unknown>;
    const email = sanitizeString(body.email, 160);
    const passcode = sanitizeString(body.password ?? body.passcode, 128);
    if (!email || !verifyAdminEmail(email) || !passcode || !(await verifyAdminPasscode(passcode))) {
      res.status(401).json({ error: 'E-mail ou mot de passe administrateur incorrect.' });
      return;
    }
    const token = issueAdminToken(email);
    res.json({ token, email, role: 'super_admin' });
  })
);

adminRouter.get(
  '/session',
  asyncHandler(async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Missing session token.' });
      return;
    }
    const decoded = decodeAdminToken(authHeader.slice(7).trim());
    if (!decoded) {
      res.status(401).json({ error: 'Invalid or expired session token.' });
      return;
    }
    res.json({ email: decoded.email, role: decoded.role });
  })
);

adminRouter.get(
  '/overview',
  requireAdminAuth,
  asyncHandler(async (_req: Request, res: Response) => {
    const [
      stats,
      categories,
      brands,
      products,
      quotes,
      inquiries,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
      mediaAssets,
      profiles,
      invites,
    ] = await Promise.all([
      serverDb.getStats(),
      serverDb.listCategories(),
      serverDb.listBrands(),
      serverDb.listProducts(),
      serverDb.listQuotes(),
      serverDb.listInquiries(),
      serverDb.listHomepageSections(),
      serverDb.listWebsiteContent(),
      serverDb.getCompanySettings(),
      serverDb.listSeoSettings(),
      serverDb.listMediaLibrary(),
      serverDb.listAdminProfiles(),
      serverDb.listAdminInvites(),
    ]);

    res.json({
      stats,
      categories,
      brands,
      products,
      productImages: [],
      quotes,
      inquiries,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
      mediaAssets,
      profiles,
      adminInvites: invites,
    });
  })
);

// --- Products CRUD ---
adminRouter.post(
  '/products',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Partial<Product>;
    if (body.id && body.name && body.reference) {
      const saved = await serverDb.saveProduct(body as Product);
      res.status(201).json({ product: saved });
      return;
    }

    const raw = (req.body ?? {}) as Record<string, unknown>;
    const reference = sanitizeString(raw.reference, 64).toUpperCase();
    const categoryId = sanitizeString(raw.categoryId, 64);
    const nameFr = sanitizeString(raw.nameFr, 180);
    const nameAr = sanitizeString(raw.nameAr, 180) || nameFr;
    const shortDescFr = sanitizeString(raw.shortDescriptionFr, 500);
    const shortDescAr = sanitizeString(raw.shortDescriptionAr, 500) || shortDescFr;
    const priceMad = Number(raw.priceMad);

    if (reference.length < 2 || nameFr.length < 2 || !Number.isFinite(priceMad) || priceMad <= 0) {
      res.status(400).json({ error: 'Valid reference, name, and positive MAD price are required.' });
      return;
    }

    const baseSlug = slugify(`${nameFr}-${reference}`) || `item-${Date.now()}`;
    const existingBySlug = await serverDb.getProductBySlug(baseSlug);
    const slug = existingBySlug ? `${baseSlug}-${Date.now()}` : baseSlug;

    const created = await serverDb.createProduct({
      slug,
      reference,
      categoryId,
      featured: Boolean(raw.featured),
      published: true,
      stockQuantity: 25,
      availabilityStatus: 'in_stock',
      isDemo: false,
      application:
        raw.application === 'industrial' || raw.application === 'residential'
          ? raw.application
          : 'both',
      name: { fr: nameFr, ar: nameAr },
      shortDescription: { fr: shortDescFr || nameFr, ar: shortDescAr || nameAr },
      detailedDescription: { fr: shortDescFr || nameFr, ar: shortDescAr || nameAr },
      image: sanitizeString(raw.image, 500) || '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg',
      imageFocus: 'object-center',
      schematic: 'led',
      priceMad: Number(priceMad.toFixed(2)),
      priceUnit: {
        fr: sanitizeString(raw.priceUnitFr, 50) || 'pièce',
        ar: sanitizeString(raw.priceUnitAr, 50) || 'قطعة',
      },
      variants: ['Standard'],
      specs: [{ label: { fr: 'Référence', ar: 'المرجع' }, value: { fr: reference, ar: reference } }],
    });

    res.status(201).json({ product: created });
  })
);

adminRouter.put(
  '/products/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const body = (req.body ?? {}) as Product;
    const saved = await serverDb.saveProduct({ ...body, id });
    res.json({ product: saved });
  })
);

adminRouter.patch(
  '/products/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const body = (req.body ?? {}) as Record<string, unknown>;

    const patch: Partial<Product> = {};
    if (body.priceMad !== undefined) {
      const num = Number(body.priceMad);
      if (!Number.isFinite(num) || num <= 0 || num > 10000000) {
        res.status(400).json({ error: 'Price in MAD must be a positive number.' });
        return;
      }
      patch.priceMad = Number(num.toFixed(2));
    }
    if (typeof body.featured === 'boolean') patch.featured = body.featured;
    if (typeof body.published === 'boolean') patch.published = body.published;
    if (typeof body.stockQuantity === 'number') patch.stockQuantity = body.stockQuantity;
    if (typeof body.availabilityStatus === 'string') {
      patch.availabilityStatus = body.availabilityStatus as Product['availabilityStatus'];
    }
    if (typeof body.nameFr === 'string' && typeof body.nameAr === 'string') {
      patch.name = {
        fr: sanitizeString(body.nameFr, 180),
        ar: sanitizeString(body.nameAr, 180),
      };
    }

    const updated = await serverDb.updateProduct(id, patch);
    if (!updated) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product: updated });
  })
);

adminRouter.post(
  '/products/:id/duplicate',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const source = await serverDb.getProductById(id);
    if (!source) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    const suffix = Date.now().toString(36).slice(-4).toUpperCase();
    const { id: _oldId, relatedIds: _rel, ...rest } = source;
    const created = await serverDb.createProduct({
      ...rest,
      slug: `${source.slug}-copie-${suffix.toLowerCase()}`,
      reference: `${source.reference}-${suffix}`,
      published: false,
      name: {
        fr: `${source.name.fr} (Copie)`,
        ar: `${source.name.ar} (نسخة)`,
      },
    });
    res.status(201).json({ product: created });
  })
);

adminRouter.delete(
  '/products/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteProduct(id);
    if (!deleted) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

adminRouter.post(
  '/products/sync',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as { products?: Product[] };
    if (!Array.isArray(body.products) || body.products.length === 0) {
      res.status(400).json({ error: 'Products array is required.' });
      return;
    }
    const count = await serverDb.syncProducts(body.products);
    res.json({ count });
  })
);

// --- Categories CRUD ---
adminRouter.put(
  '/categories/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const body = (req.body ?? {}) as Category;
    const saved = await serverDb.saveCategory({ ...body, id });
    res.json({ category: saved });
  })
);

adminRouter.delete(
  '/categories/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteCategory(id);
    if (!deleted) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

adminRouter.post(
  '/categories/sync',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as { categories?: Category[] };
    if (!Array.isArray(body.categories) || body.categories.length === 0) {
      res.status(400).json({ error: 'Categories array is required.' });
      return;
    }
    const saved = await serverDb.replaceCategories(body.categories);
    res.json({ categories: saved });
  })
);

// --- Brands CRUD ---
adminRouter.put(
  '/brands/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const body = (req.body ?? {}) as PartnerBrand;
    const saved = await serverDb.saveBrand({ ...body, id });
    res.json({ brand: saved });
  })
);

adminRouter.delete(
  '/brands/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteBrand(id);
    if (!deleted) {
      res.status(404).json({ error: 'Brand not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

// --- Quotes & Inquiries ---
adminRouter.patch(
  '/quotes/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const status = body.status ? (sanitizeString(body.status, 24) as QuoteStatus) : undefined;
    if (status && !['new', 'pending', 'contacted', 'completed', 'cancelled'].includes(status)) {
      res.status(400).json({ error: 'Invalid quote status.' });
      return;
    }
    const adminNotes =
      typeof body.adminNotes === 'string' ? sanitizeString(body.adminNotes, 1500) : undefined;

    const updated = await serverDb.updateQuote(ticketId, { status, adminNotes });
    if (!updated) {
      res.status(404).json({ error: 'Quote not found.' });
      return;
    }
    res.json({ quote: updated });
  })
);

adminRouter.delete(
  '/quotes/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const deleted = await serverDb.deleteQuote(ticketId);
    if (!deleted) {
      res.status(404).json({ error: 'Quote not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

adminRouter.patch(
  '/inquiries/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const status = sanitizeString(body.status, 24) as InquiryStatus;
    if (!['new', 'in_progress', 'resolved'].includes(status)) {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const updated = await serverDb.updateInquiryStatus(ticketId, status);
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ inquiry: updated });
  })
);

adminRouter.delete(
  '/inquiries/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 64);
    const deleted = await serverDb.deleteInquiry(ticketId);
    if (!deleted) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

// --- Homepage, Website Content, Company Settings, SEO ---
adminRouter.put(
  '/homepage-sections/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 64);
    const body = (req.body ?? {}) as HomepageSectionConfig;
    const saved = await serverDb.saveHomepageSection({ ...body, id });
    res.json({ section: saved });
  })
);

adminRouter.put(
  '/website-content/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 64);
    const body = (req.body ?? {}) as WebsiteContentRecord;
    const saved = await serverDb.saveWebsiteContent({ ...body, id });
    res.json({ content: saved });
  })
);

adminRouter.put(
  '/company-settings',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as CompanySettingsRecord;
    const saved = await serverDb.saveCompanySettings(body);
    res.json({ settings: saved });
  })
);

adminRouter.put(
  '/seo-settings/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 64);
    const body = (req.body ?? {}) as SeoSettingsRecord;
    const saved = await serverDb.saveSeoSettings({ ...body, id });
    res.json({ seo: saved });
  })
);

// --- Media Library ---
adminRouter.post(
  '/media-library',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Omit<MediaAssetRecord, 'id' | 'createdAt'>;
    const saved = await serverDb.registerMediaAsset(body);
    res.status(201).json({ asset: saved });
  })
);

adminRouter.delete(
  '/media-library/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 128);
    const deleted = await serverDb.deleteMediaLibraryRecord(id);
    if (!deleted) {
      res.status(404).json({ error: 'Media asset not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

// --- Admin Profiles & Invites ---
adminRouter.post(
  '/invites',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const email = sanitizeString(body.email, 160).toLowerCase();
    const fullName = sanitizeString(body.fullName, 120);
    const role = sanitizeString(body.role, 32) as AdminRole;
    const invitedBy = sanitizeString(body.invitedBy, 160) || 'admin';
    if (!email || !fullName || !['super_admin', 'admin', 'editor'].includes(role)) {
      res.status(400).json({ error: 'Valid email, fullName, and role are required.' });
      return;
    }
    const saved = await serverDb.saveAdminInvite({
      id: email,
      email,
      fullName,
      role,
      active: true,
      invitedBy,
    });
    res.status(201).json({ invite: saved });
  })
);

adminRouter.delete(
  '/invites/:email',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const email = sanitizeString(req.params.email, 160).toLowerCase();
    await serverDb.deleteAdminInvite(email);
    res.json({ ok: true });
  })
);

adminRouter.patch(
  '/profiles/:uid',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const uid = sanitizeString(req.params.uid, 128);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const role = sanitizeString(body.role, 32) as AdminRole;
    const active = Boolean(body.active);
    const ok = await serverDb.updateAdminProfileRole(uid, role, active);
    if (!ok) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }
    res.json({ ok: true });
  })
);
