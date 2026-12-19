import { Request, Response, Router } from 'express';
import { resolveProductPriceDisplay } from '../../lib/priceDisplay.ts';
import { InquiryPayload, Language, QuotePayload } from '../../shared/catalogTypes.ts';
import { asyncHandler } from '../asyncHandler.ts';
import { serverDb } from '../database.ts';
import { isValidEmail, isValidLanguage, isValidPhone, sanitizeString } from '../validators.ts';

export const publicRouter = Router();

publicRouter.get(
  '/health',
  asyncHandler(async (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'STE SAM RISE API',
      timestamp: new Date().toISOString(),
    });
  })
);

publicRouter.get(
  '/site-bundle',
  asyncHandler(async (_req: Request, res: Response) => {
    const [
      allCategories,
      allBrands,
      allProducts,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
    ] = await Promise.all([
      serverDb.listCategories(),
      serverDb.listBrands(),
      serverDb.listProducts({ publishedOnly: true }),
      serverDb.listHomepageSections(),
      serverDb.listWebsiteContent(),
      serverDb.getCompanySettings(),
      serverDb.listSeoSettings(),
    ]);

    res.json({
      categories: allCategories.filter((c) => c.published),
      brands: allBrands.filter((b) => b.published),
      products: allProducts,
      homepageSections,
      websiteContent,
      companySettings,
      seoSettings,
    });
  })
);

publicRouter.get(
  '/categories',
  asyncHandler(async (_req: Request, res: Response) => {
    const cats = await serverDb.listCategories();
    res.json({ categories: cats.filter((c) => c.published) });
  })
);

publicRouter.get(
  '/brands',
  asyncHandler(async (_req: Request, res: Response) => {
    const brands = await serverDb.listBrands();
    res.json({ brands: brands.filter((b) => b.published) });
  })
);

publicRouter.get(
  '/products',
  asyncHandler(async (req: Request, res: Response) => {
    const category = sanitizeString(req.query.category, 64);
    const query = sanitizeString(req.query.q, 120);
    const application = sanitizeString(req.query.application, 32);
    const featured = req.query.featured === 'true';

    const products = await serverDb.listProducts({
      category: category || undefined,
      query: query || undefined,
      application: application || undefined,
      featured,
      publishedOnly: true,
    });
    res.json({ products, total: products.length });
  })
);

publicRouter.get(
  '/products/:slug',
  asyncHandler(async (req: Request, res: Response) => {
    const slug = sanitizeString(req.params.slug, 100);
    if (!slug) {
      res.status(400).json({ error: 'Invalid product identifier.' });
      return;
    }
    const product = await serverDb.getProductBySlug(slug);
    if (!product || !product.published) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product });
  })
);

publicRouter.post(
  '/inquiries',
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = sanitizeString(body.fullName, 120);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const subject = sanitizeString(body.subject, 160);
    const message = sanitizeString(body.message, 2000);
    const language: Language = isValidLanguage(body.language) ? body.language : 'fr';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Full name is required.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Valid email address is required.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Valid phone number is required.' });
      return;
    }
    if (subject.length < 2 || message.length < 10) {
      res.status(400).json({ error: 'Subject and message (min 10 chars) are required.' });
      return;
    }

    const payload: InquiryPayload = { fullName, email, phone, subject, message, language };
    const saved = await serverDb.saveInquiry(payload);
    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt,
    });
  })
);

publicRouter.post(
  '/whatsapp-orders',
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const productId = sanitizeString(body.productId, 64);
    const reference = sanitizeString(body.reference, 64);
    const variant = sanitizeString(body.variant, 100);
    const quantity = Number(body.quantity);
    const language: Language = isValidLanguage(body.language) ? body.language : 'fr';

    if (!productId || !reference || !variant || !Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
      res.status(400).json({ error: 'A valid product, variant, and quantity are required.' });
      return;
    }

    const products = await serverDb.listProducts({ publishedOnly: true });
    const product = products.find((candidate) => candidate.id === productId && candidate.reference === reference);
    if (!product || product.availabilityStatus === 'out_of_stock') {
      res.status(400).json({ error: 'This product cannot be ordered at the moment.' });
      return;
    }

    const saved = await serverDb.saveQuote({
      fullName: 'Commande WhatsApp',
      email: '',
      phone: '',
      language,
      notes: 'Commande directe via WhatsApp; aucune coordonnée client fournie.',
      items: [
        {
          productId: product.id,
          reference: product.reference,
          productNameFr: product.name.fr,
          productNameAr: product.name.ar,
          variant,
          quantity,
          unitPriceMad: resolveProductPriceDisplay(product).activePrice,
        },
      ],
    });

    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt,
      estimatedTotalMad: saved.estimatedTotalMad,
    });
  })
);

publicRouter.post(
  '/quotes',
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = sanitizeString(body.fullName, 120);
    const company = sanitizeString(body.company, 140);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const city = sanitizeString(body.city, 80);
    const notes = sanitizeString(body.notes, 1500);
    const language: Language = isValidLanguage(body.language) ? body.language : 'fr';
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Valid full name is required.' });
      return;
    }
    if (email && !isValidEmail(email)) {
      res.status(400).json({ error: 'Valid email address is required.' });
      return;
    }
    if (phone && !isValidPhone(phone)) {
      res.status(400).json({ error: 'Valid phone number is required.' });
      return;
    }
    if (!email && !phone && !city) {
      res.status(400).json({ error: 'City, phone, or email is required.' });
      return;
    }
    if (rawItems.length === 0 || rawItems.length > 50) {
      res.status(400).json({ error: 'Quote request must contain between 1 and 50 items.' });
      return;
    }

    const items = rawItems
      .map((item) => {
        const record = (item ?? {}) as Record<string, unknown>;
        const productId = sanitizeString(record.productId, 64);
        const reference = sanitizeString(record.reference, 64);
        const variant = sanitizeString(record.variant, 100);
        const quantity = Math.min(Math.max(Math.round(Number(record.quantity) || 1), 1), 100000);
        return { productId, reference, variant, quantity };
      })
      .filter((item) => item.productId && item.reference);

    if (items.length === 0) {
      res.status(400).json({ error: 'No valid catalog items provided.' });
      return;
    }

    const payload: QuotePayload = {
      fullName,
      company: company || undefined,
      email,
      phone,
      city: city || undefined,
      notes: notes || undefined,
      language,
      items,
    };
    const saved = await serverDb.saveQuote(payload);
    res.status(201).json({
      ticketId: saved.ticketId,
      createdAt: saved.createdAt,
      estimatedTotalMad: saved.estimatedTotalMad,
    });
  })
);

function escapeCsvCell(value: string): string {
  const clean = value.replace(/[\r\n]+/g, ' ').trim();
  const safe = /^[=+\-@]/.test(clean) ? `'${clean}` : clean;
  return `"${safe.replace(/"/g, '""')}"`;
}

publicRouter.get(
  '/catalog-feed.csv',
  asyncHandler(async (req: Request, res: Response) => {
    const [products, brands, settings] = await Promise.all([
      serverDb.listProducts({ publishedOnly: true }),
      serverDb.listBrands(),
      serverDb.getCompanySettings(),
    ]);

    const host = req.get('x-forwarded-host') || req.get('host') || 'www.stesamrise.com';
    const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
    const envOrigin = process.env.APP_URL?.trim();
    const origin =
      envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
    const currency = settings.currency || 'MAD';
    const brandMap = new Map(brands.map((b) => [b.id, b.name.fr]));

    const header = [
      'id',
      'title',
      'description',
      'availability',
      'condition',
      'price',
      'sale_price',
      'link',
      'image_link',
      'brand',
      'product_type',
    ].join(',');

    const lines = products.map((p) => {
      const { activePrice, crossedPrice } = resolveProductPriceDisplay(p);
      const regularPrice = crossedPrice ?? activePrice;
      const salePrice = crossedPrice !== null ? activePrice : null;

      const availability =
        p.availabilityStatus === 'out_of_stock'
          ? 'out of stock'
          : p.availabilityStatus === 'on_order'
          ? 'available for order'
          : 'in stock';

      const rawImg =
        p.image && !p.image.startsWith('data:')
          ? p.image
          : '/assets/ste-sam-rise-logo.jpg';
      const imageLink = rawImg.startsWith('/') ? `${origin}${rawImg}` : rawImg;
      const productLink = `${origin}/products/${p.slug}`;
      const brandName = (p.brandId && brandMap.get(p.brandId)) || 'STE SAM RISE';

      return [
        escapeCsvCell(p.reference || p.id),
        escapeCsvCell(p.name.fr.slice(0, 200)),
        escapeCsvCell((p.shortDescription.fr || p.name.fr).slice(0, 9999)),
        escapeCsvCell(availability),
        escapeCsvCell('new'),
        escapeCsvCell(`${regularPrice.toFixed(2)} ${currency}`),
        escapeCsvCell(salePrice !== null ? `${salePrice.toFixed(2)} ${currency}` : ''),
        escapeCsvCell(productLink),
        escapeCsvCell(imageLink),
        escapeCsvCell(brandName),
        escapeCsvCell(p.categoryId),
      ].join(',');
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=900');
    res.send(`\uFEFF${header}\n${lines.join('\n')}`);
  })
);

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function renderProductShareHtml(req: Request, res: Response, rawSlug: unknown) {
  const slug = sanitizeString(rawSlug, 140);
  const product = slug ? await serverDb.getProductBySlug(slug) : undefined;
  const settings = await serverDb.getCompanySettings();

  const host = req.get('x-forwarded-host') || req.get('host') || 'www.stesamrise.com';
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const envOrigin = process.env.APP_URL?.trim();
  const origin =
    envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
  const currency = settings.currency || 'MAD';

  if (!product || !product.published) {
    res.redirect(302, `${origin}/products`);
    return;
  }

  const title = `${product.name.fr} (${product.reference}) — ${product.priceMad} ${currency} | STE SAM RISE`;
  const description =
    product.shortDescription.fr ||
    `${product.name.fr} — ${product.priceMad} ${currency} sur STE SAM RISE`;
  const rawImg = product.image || '/assets/ste-sam-rise-logo.jpg';
  const imageUrl = rawImg.startsWith('/') ? `${origin}${rawImg}` : rawImg;
  const productUrl = `${origin}/products/${product.slug}`;

  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtmlAttr(title)}</title>
  <meta name="description" content="${escapeHtmlAttr(description)}" />
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="STE SAM RISE" />
  <meta property="og:title" content="${escapeHtmlAttr(title)}" />
  <meta property="og:description" content="${escapeHtmlAttr(description)}" />
  <meta property="og:url" content="${escapeHtmlAttr(productUrl)}" />
  <meta property="og:image" content="${escapeHtmlAttr(imageUrl)}" />
  <meta property="og:image:alt" content="${escapeHtmlAttr(product.name.fr)}" />
  <meta property="product:price:amount" content="${product.priceMad.toFixed(2)}" />
  <meta property="product:price:currency" content="${escapeHtmlAttr(currency)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtmlAttr(title)}" />
  <meta name="twitter:description" content="${escapeHtmlAttr(description)}" />
  <meta name="twitter:image" content="${escapeHtmlAttr(imageUrl)}" />
  <meta http-equiv="refresh" content="0;url=${escapeHtmlAttr(productUrl)}" />
</head>
<body>
  <p>Redirection vers <a href="${escapeHtmlAttr(productUrl)}">${escapeHtmlAttr(product.name.fr)}</a>...</p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.send(html);
}

publicRouter.get(
  '/index',
  asyncHandler(async (req: Request, res: Response) => {
    if (typeof req.query.shareSlug === 'string' && req.query.shareSlug) {
      await renderProductShareHtml(req, res, req.query.shareSlug);
      return;
    }
    res.status(404).json({ error: 'API endpoint not found.' });
  })
);

publicRouter.get(
  '/share/:slug',
  asyncHandler(async (req: Request, res: Response) => {
    await renderProductShareHtml(req, res, req.params.slug);
  })
);

function getPublicOrigin(req: Request): string {
  const host = req.get('x-forwarded-host') || req.get('host') || 'www.stesamrise.com';
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const envOrigin = process.env.APP_URL?.trim();
  return envOrigin && /^https?:\/\/[^/]+$/i.test(envOrigin) ? envOrigin : `${proto}://${host}`;
}

export async function renderSitemapXml(req: Request, res: Response) {
  const origin = getPublicOrigin(req);
  const products = await serverDb.listProducts({ publishedOnly: true });
  const today = new Date().toISOString().split('T')[0];

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/products', priority: '0.9', changefreq: 'daily' },
    { path: '/categories', priority: '0.8', changefreq: 'weekly' },
    { path: '/brands', priority: '0.7', changefreq: 'weekly' },
    { path: '/about', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  ];

  const urls: string[] = staticPaths.map(
    (entry) =>
      `  <url>\n    <loc>${escapeHtmlAttr(`${origin}${entry.path}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  );

  for (const p of products) {
    const lastmod = (p.updatedAt || p.createdAt || '').split('T')[0] || today;
    urls.push(
      `  <url>\n    <loc>${escapeHtmlAttr(`${origin}/products/${p.slug}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    '\n'
  )}\n</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.send(xml);
}

export function renderRobotsTxt(req: Request, res: Response) {
  const origin = getPublicOrigin(req);
  const txt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/login',
    'Disallow: /api/admin',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
  ].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(txt);
}

publicRouter.get(
  '/sitemap.xml',
  asyncHandler(async (req: Request, res: Response) => {
    await renderSitemapXml(req, res);
  })
);

publicRouter.get('/robots.txt', (req: Request, res: Response) => {
  renderRobotsTxt(req, res);
});
