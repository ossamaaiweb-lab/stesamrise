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
  clearAdminSessionCookie,
  decodeAdminToken,
  extractAdminToken,
  hasEnvPasscode,
  hashPassword,
  isAdminInitialized,
  issueAdminToken,
  requireAdminAuth,
  setAdminSessionCookie,
  verifyAdminEmail,
  verifyAdminPasscode,
} from '../auth.ts';
import { serverDb } from '../database.ts';
import { sanitizeSafeUrl, sanitizeString, slugify } from '../validators.ts';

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
    setAdminSessionCookie(res, token);
    res.status(201).json({ ok: true });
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
    setAdminSessionCookie(res, token);
    res.json({ email, role: 'super_admin' });
  })
);

adminRouter.post(
  '/logout',
  asyncHandler(async (_req: Request, res: Response) => {
    clearAdminSessionCookie(res);
    res.json({ ok: true });
  })
);

adminRouter.get(
  '/session',
  asyncHandler(async (req: Request, res: Response) => {
    const token = extractAdminToken(req);
    if (!token) {
      res.status(401).json({ error: 'Missing session token.' });
      return;
    }
    const decoded = decodeAdminToken(token);
    if (!decoded) {
      clearAdminSessionCookie(res);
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
    const cleanImage = sanitizeSafeUrl(body.image, 500) || '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';
    const cleanGallery = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((u) => sanitizeSafeUrl(u, 500)).filter(Boolean).slice(0, 12)
      : [cleanImage];
    const saved = await serverDb.saveProduct({
      ...body,
      id,
      image: cleanImage,
      galleryImages: cleanGallery.length > 0 ? cleanGallery : [cleanImage],
    });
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
    const saved = await serverDb.saveCategory({
      ...body,
      id,
      image: sanitizeSafeUrl(body.image, 500),
    });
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
    const saved = await serverDb.saveBrand({
      ...body,
      id,
      logoUrl: body.logoUrl ? sanitizeSafeUrl(body.logoUrl, 500) : '',
    });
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

adminRouter.post(
  '/brands/sync',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as { brands?: PartnerBrand[] };
    if (!Array.isArray(body.brands) || body.brands.length === 0) {
      res.status(400).json({ error: 'Brands array is required.' });
      return;
    }
    const saved = await serverDb.replaceBrands(body.brands);
    res.json({ brands: saved });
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
    const saved = await serverDb.saveCompanySettings({
      ...body,
      logoUrl: sanitizeSafeUrl(body.logoUrl, 500) || '/assets/ste-sam-rise-logo.jpg',
      googleMapsUrl: sanitizeSafeUrl(body.googleMapsUrl, 500),
      facebookUrl: sanitizeSafeUrl(body.facebookUrl, 300),
      instagramUrl: sanitizeSafeUrl(body.instagramUrl, 300),
      linkedinUrl: sanitizeSafeUrl(body.linkedinUrl, 300),
    });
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

// --- Social Media (Facebook Page & Instagram Business Graph API) ---
adminRouter.get(
  '/social/status',
  requireAdminAuth,
  asyncHandler(async (_req: Request, res: Response) => {
    const cfg = await serverDb.getSocialConfig();
    if (!cfg) {
      res.json({
        connected: false,
        facebookPageId: '',
        facebookPageName: '',
        instagramAccountId: '',
        instagramUsername: '',
      });
      return;
    }
    res.json({
      connected: true,
      facebookPageId: cfg.facebookPageId,
      facebookPageName: cfg.facebookPageName,
      instagramAccountId: cfg.instagramAccountId,
      instagramUsername: cfg.instagramUsername,
      connectedAt: cfg.connectedAt,
    });
  })
);

adminRouter.post(
  '/social/connect',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const pageAccessToken = typeof body.pageAccessToken === 'string' ? body.pageAccessToken.trim() : '';
    let facebookPageId = sanitizeString(body.facebookPageId, 80);
    let instagramAccountId = sanitizeString(body.instagramAccountId, 80);

    if (pageAccessToken.length < 20) {
      res.status(400).json({ error: 'Token Meta (Page Access Token) invalide.' });
      return;
    }

    let facebookPageName = facebookPageId ? `Page ${facebookPageId}` : '';
    let instagramUsername = '';

    try {
      const targetNode = facebookPageId || 'me';
      const meUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(
        targetNode
      )}?fields=id,name,instagram_business_account{id,username}&access_token=${encodeURIComponent(
        pageAccessToken
      )}`;
      const metaRes = await fetch(meUrl);
      const metaData = (await metaRes.json()) as {
        id?: string;
        name?: string;
        instagram_business_account?: { id?: string; username?: string };
        error?: { message?: string };
      };

      if (!metaRes.ok || metaData.error) {
        res.status(400).json({
          error: metaData.error?.message || 'Impossible de vérifier le token auprès de Meta Graph API.',
        });
        return;
      }

      if (metaData.id) facebookPageId = metaData.id;
      if (metaData.name) facebookPageName = metaData.name;
      if (!instagramAccountId && metaData.instagram_business_account?.id) {
        instagramAccountId = metaData.instagram_business_account.id;
      }
      if (metaData.instagram_business_account?.username) {
        instagramUsername = metaData.instagram_business_account.username;
      }
    } catch {
      res.status(502).json({ error: 'Erreur réseau lors de la connexion à Meta Graph API.' });
      return;
    }

    if (!facebookPageId && !instagramAccountId) {
      res.status(400).json({
        error: 'Aucune Page Facebook ou compte Instagram Business détecté avec ce token.',
      });
      return;
    }

    const config = {
      facebookPageId,
      facebookPageName,
      instagramAccountId,
      instagramUsername,
      pageAccessToken,
      connectedAt: new Date().toISOString(),
    };
    await serverDb.saveSocialConfig(config);

    res.json({
      connected: true,
      facebookPageId,
      facebookPageName,
      instagramAccountId,
      instagramUsername,
      connectedAt: config.connectedAt,
    });
  })
);

adminRouter.post(
  '/social/disconnect',
  requireAdminAuth,
  asyncHandler(async (_req: Request, res: Response) => {
    await serverDb.clearSocialConfig();
    res.json({ connected: false });
  })
);

adminRouter.post(
  '/social/publish',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const cfg = await serverDb.getSocialConfig();
    if (!cfg) {
      res.status(400).json({
        error: 'Aucun compte Facebook / Instagram connecté. Connectez votre compte d’abord.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const productId = sanitizeString(body.productId, 128);
    const caption = sanitizeString(body.caption, 2200);
    const rawSiteOrigin = sanitizeString(body.siteOrigin, 200);
    const siteOrigin = /^https?:\/\/[^/]+$/i.test(rawSiteOrigin) ? rawSiteOrigin : '';
    const targets = Array.isArray(body.targets)
      ? body.targets.filter((t): t is 'facebook' | 'instagram' => t === 'facebook' || t === 'instagram')
      : [];

    if (!productId || targets.length === 0) {
      res.status(400).json({ error: 'Produit et plateforme cible requis.' });
      return;
    }

    const product = await serverDb.getProductById(productId);
    if (!product) {
      res.status(404).json({ error: 'Produit introuvable.' });
      return;
    }

    let imageUrl = product.image || '';
    if (imageUrl.startsWith('/') && siteOrigin) {
      imageUrl = `${siteOrigin}${imageUrl}`;
    }
    const isPublicHttpImage = /^https?:\/\//i.test(imageUrl);
    const productUrl = siteOrigin ? `${siteOrigin}/products/${product.slug}` : '';
    const fullCaption =
      caption ||
      `${product.name.fr}\nRéf: ${product.reference} — ${product.priceMad} MAD\n${product.shortDescription.fr}${
        productUrl ? `\n\n👉 ${productUrl}` : ''
      }`;

    const results: Record<string, { ok: boolean; postId?: string; error?: string }> = {};

    if (targets.includes('facebook')) {
      if (!cfg.facebookPageId) {
        results.facebook = { ok: false, error: 'Page Facebook non configurée.' };
      } else {
        try {
          const endpoint = isPublicHttpImage
            ? `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.facebookPageId)}/photos`
            : `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.facebookPageId)}/feed`;
          const params = new URLSearchParams({
            access_token: cfg.pageAccessToken,
            ...(isPublicHttpImage
              ? { url: imageUrl, caption: fullCaption }
              : { message: fullCaption, ...(productUrl ? { link: productUrl } : {}) }),
          });
          const fbRes = await fetch(endpoint, { method: 'POST', body: params });
          const fbData = (await fbRes.json()) as { id?: string; post_id?: string; error?: { message?: string } };
          if (!fbRes.ok || fbData.error) {
            results.facebook = {
              ok: false,
              error: fbData.error?.message || 'Échec publication Facebook.',
            };
          } else {
            results.facebook = { ok: true, postId: fbData.post_id || fbData.id };
          }
        } catch (err) {
          results.facebook = { ok: false, error: (err as Error).message };
        }
      }
    }

    if (targets.includes('instagram')) {
      if (!cfg.instagramAccountId) {
        results.instagram = { ok: false, error: 'Compte Instagram Business non lié à la Page.' };
      } else if (!isPublicHttpImage) {
        results.instagram = {
          ok: false,
          error: 'Instagram nécessite une image publique HTTPS (ex: site déployé sur Vercel).',
        };
      } else {
        try {
          const createParams = new URLSearchParams({
            image_url: imageUrl,
            caption: fullCaption,
            access_token: cfg.pageAccessToken,
          });
          const createRes = await fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.instagramAccountId)}/media`,
            { method: 'POST', body: createParams }
          );
          const createData = (await createRes.json()) as {
            id?: string;
            error?: { message?: string };
          };

          if (!createRes.ok || !createData.id || createData.error) {
            results.instagram = {
              ok: false,
              error: createData.error?.message || 'Échec création média Instagram.',
            };
          } else {
            const publishParams = new URLSearchParams({
              creation_id: createData.id,
              access_token: cfg.pageAccessToken,
            });
            const pubRes = await fetch(
              `https://graph.facebook.com/v21.0/${encodeURIComponent(
                cfg.instagramAccountId
              )}/media_publish`,
              { method: 'POST', body: publishParams }
            );
            const pubData = (await pubRes.json()) as { id?: string; error?: { message?: string } };
            if (!pubRes.ok || pubData.error) {
              results.instagram = {
                ok: false,
                error: pubData.error?.message || 'Échec publication Instagram.',
              };
            } else {
              results.instagram = { ok: true, postId: pubData.id };
            }
          }
        } catch (err) {
          results.instagram = { ok: false, error: (err as Error).message };
        }
      }
    }

    res.json({ results });
  })
);
