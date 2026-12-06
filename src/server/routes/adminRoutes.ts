import { Request, Response, Router } from 'express';
import { InquiryStatus, QuoteStatus, SchematicType } from '../../shared/catalogTypes.ts';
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

const ALLOWED_SCHEMATICS: SchematicType[] = [
  'bolt',
  'screw',
  'nut',
  'washer',
  'anchor',
  'bracket',
  'enclosure',
  'cable',
  'switch',
  'socket',
  'breaker',
  'led',
  'pendant',
  'wallLamp',
  'deskLamp',
];

const DEFAULT_CATEGORY_IMAGES: Record<string, string> = {
  'suspensions-modernes': '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg',
  'appliques-murales': '/src/assets/images/product_modern_wall_lamp_1796317949237.jpg',
  'lampes-bureau-table': '/src/assets/images/product_modern_table_lamp_1796317949932.jpg',
  'materiel-electrique': '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg',
  'cables-fils': '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg',
  'interrupteurs-prises': '/src/assets/images/cat_switches_led_lighting_1796311422917.jpg',
  'disjoncteurs-protection': '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg',
  'eclairage-led': '/src/assets/images/cat_switches_led_lighting_1796311422917.jpg',
};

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
      res.status(403).json({ error: 'Admin bootstrap is disabled in production. Configure ADMIN_PASSCODE in environment variables.' });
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
      res.status(400).json({ error: 'Admin credentials are not configured in Vercel environment variables.' });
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
    const [stats, categories, products, quotes, inquiries] = await Promise.all([
      serverDb.getStats(),
      serverDb.listCategories(),
      serverDb.listProducts(),
      serverDb.listQuotes(),
      serverDb.listInquiries(),
    ]);
    res.json({
      stats,
      categories,
      products,
      quotes,
      inquiries,
    });
  })
);

adminRouter.post(
  '/products',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const reference = sanitizeString(body.reference, 40).toUpperCase();
    const categoryId = sanitizeString(body.categoryId, 64);
    const nameFr = sanitizeString(body.nameFr, 140);
    const nameAr = sanitizeString(body.nameAr, 140) || nameFr;
    const shortDescFr = sanitizeString(body.shortDescriptionFr, 320);
    const shortDescAr = sanitizeString(body.shortDescriptionAr, 320) || shortDescFr;
    const priceMad = Number(body.priceMad);
    const unitFr = sanitizeString(body.priceUnitFr, 40) || 'pièce';
    const unitAr = sanitizeString(body.priceUnitAr, 40) || 'قطعة';
    const featured = Boolean(body.featured);
    const application =
      body.application === 'industrial' || body.application === 'residential'
        ? body.application
        : 'both';
    const schematicRaw = sanitizeString(body.schematic, 24) as SchematicType;
    const schematic = ALLOWED_SCHEMATICS.includes(schematicRaw) ? schematicRaw : 'led';

    if (reference.length < 3 || nameFr.length < 3 || !Number.isFinite(priceMad) || priceMad <= 0) {
      res.status(400).json({
        error: 'Valid reference, French name, and positive MAD price are required.',
      });
      return;
    }

    const categories = await serverDb.listCategories();
    const categoryExists = categories.some((c) => c.id === categoryId);
    if (!categoryExists) {
      res.status(400).json({ error: 'Invalid categoryId.' });
      return;
    }

    const baseSlug = slugify(`${nameFr}-${reference}`) || `item-${Date.now()}`;
    const existingBySlug = await serverDb.getProductBySlug(baseSlug);
    const slug = existingBySlug ? `${baseSlug}-${Date.now()}` : baseSlug;
    const image =
      DEFAULT_CATEGORY_IMAGES[categoryId] ||
      '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';

    const created = await serverDb.createProduct({
      slug,
      reference,
      categoryId,
      featured,
      published: true,
      stockQuantity: 25,
      availabilityStatus: 'in_stock',
      isDemo: false,
      application,
      name: { fr: nameFr, ar: nameAr },
      shortDescription: {
        fr: shortDescFr || nameFr,
        ar: shortDescAr || nameAr,
      },
      detailedDescription: {
        fr: shortDescFr || nameFr,
        ar: shortDescAr || nameAr,
      },
      image,
      imageFocus: 'object-center',
      schematic,
      priceMad: Number(priceMad.toFixed(2)),
      priceUnit: { fr: unitFr, ar: unitAr },
      variants: ['Standard'],
      specs: [
        {
          label: { fr: 'Référence', ar: 'المرجع' },
          value: { fr: reference, ar: reference },
        },
      ],
    });

    res.status(201).json({ product: created });
  })
);

adminRouter.patch(
  '/products/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 64);
    const body = (req.body ?? {}) as Record<string, unknown>;

    const patch: {
      priceMad?: number;
      featured?: boolean;
      name?: { fr: string; ar: string };
    } = {};

    if (body.priceMad !== undefined) {
      const num = Number(body.priceMad);
      if (!Number.isFinite(num) || num <= 0 || num > 1000000) {
        res.status(400).json({ error: 'Price in MAD must be a positive number.' });
        return;
      }
      patch.priceMad = Number(num.toFixed(2));
    }

    if (typeof body.featured === 'boolean') {
      patch.featured = body.featured;
    }

    if (typeof body.nameFr === 'string' && typeof body.nameAr === 'string') {
      const fr = sanitizeString(body.nameFr, 140);
      const ar = sanitizeString(body.nameAr, 140);
      if (fr.length >= 2 && ar.length >= 2) {
        patch.name = { fr, ar };
      }
    }

    const updated = await serverDb.updateProduct(id, patch);
    if (!updated) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product: updated });
  })
);

adminRouter.delete(
  '/products/:id',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const id = sanitizeString(req.params.id, 64);
    const deleted = await serverDb.deleteProduct(id);
    if (!deleted) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ ok: true });
  })
);

adminRouter.patch(
  '/quotes/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 40);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const status = sanitizeString(body.status, 24) as QuoteStatus;
    if (!['pending', 'reviewed', 'sent', 'closed'].includes(status)) {
      res.status(400).json({ error: 'Invalid quote status.' });
      return;
    }
    const updated = await serverDb.updateQuoteStatus(ticketId, status);
    if (!updated) {
      res.status(404).json({ error: 'Quote not found.' });
      return;
    }
    res.json({ quote: updated });
  })
);

adminRouter.patch(
  '/inquiries/:ticketId',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const ticketId = sanitizeString(req.params.ticketId, 40);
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
