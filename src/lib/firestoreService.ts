import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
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
import {
  db,
  handleFirestoreError,
  isBootstrappedAdminEmail,
  OperationType,
} from './firebase';

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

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

// --- Mappers ---
function docToCategory(id: string, data: Record<string, unknown>): Category {
  return {
    id,
    slug: String(data.slug || id),
    name: {
      fr: String(data.nameFr || ''),
      ar: String(data.nameAr || ''),
    },
    description: {
      fr: String(data.descriptionFr || ''),
      ar: String(data.descriptionAr || ''),
    },
    image: String(data.image || ''),
    imageFocus: data.imageFocus ? String(data.imageFocus) : 'object-center',
    icon: String(data.icon || 'layers'),
    schematic: (data.schematic as Category['schematic']) || 'led',
    displayOrder: Number(data.displayOrder ?? 0),
    published: data.published !== false,
    subcategories: Array.isArray(data.subcategories)
      ? (data.subcategories as Category['subcategories'])
      : [],
    createdAt: tsToIso(data.createdAt),
    updatedAt: tsToIso(data.updatedAt),
  };
}

function docToBrand(id: string, data: Record<string, unknown>): PartnerBrand {
  return {
    id,
    code: String(data.code || id.toUpperCase()),
    name: {
      fr: String(data.nameFr || ''),
      ar: String(data.nameAr || ''),
    },
    description: {
      fr: String(data.descriptionFr || ''),
      ar: String(data.descriptionAr || ''),
    },
    logoUrl: data.logoUrl ? String(data.logoUrl) : '',
    sector: (data.sector as PartnerBrand['sector']) || 'electrical',
    statusLabel: {
      fr: String(data.statusLabelFr || ''),
      ar: String(data.statusLabelAr || ''),
    },
    displayOrder: Number(data.displayOrder ?? 0),
    published: data.published !== false,
    createdAt: tsToIso(data.createdAt),
    updatedAt: tsToIso(data.updatedAt),
  };
}

function docToProduct(id: string, data: Record<string, unknown>): Product {
  const mainImage = String(data.mainImage || '');
  const gallery = Array.isArray(data.galleryImages)
    ? (data.galleryImages as string[]).filter(Boolean)
    : mainImage
    ? [mainImage]
    : [];

  return {
    id,
    slug: String(data.slug || id),
    reference: String(data.reference || ''),
    categoryId: String(data.categoryId || ''),
    brandId: data.brandId ? String(data.brandId) : '',
    featured: Boolean(data.featured),
    published: data.published !== false,
    isDemo: Boolean(data.isDemo),
    application: (data.application as Product['application']) || 'both',
    name: {
      fr: String(data.nameFr || ''),
      ar: String(data.nameAr || ''),
    },
    shortDescription: {
      fr: String(data.shortDescFr || ''),
      ar: String(data.shortDescAr || ''),
    },
    detailedDescription: {
      fr: String(data.detailedDescFr || ''),
      ar: String(data.detailedDescAr || ''),
    },
    image: mainImage,
    galleryImages: gallery,
    imageFocus: data.imageFocus ? String(data.imageFocus) : 'object-center',
    schematic: (data.schematic as Product['schematic']) || 'led',
    priceMad: Number(data.priceMad ?? 0),
    discountPriceMad:
      typeof data.discountPriceMad === 'number' && data.discountPriceMad > 0
        ? data.discountPriceMad
        : null,
    priceUnit: {
      fr: String(data.priceUnitFr || 'pièce'),
      ar: String(data.priceUnitAr || 'قطعة'),
    },
    stockQuantity: Number(data.stockQuantity ?? 0),
    availabilityStatus:
      (data.availabilityStatus as Product['availabilityStatus']) || 'in_stock',
    variants: Array.isArray(data.variants) ? (data.variants as string[]) : [],
    specs: Array.isArray(data.specs) ? (data.specs as Product['specs']) : [],
    relatedIds: Array.isArray(data.relatedIds) ? (data.relatedIds as string[]) : [],
    seoTitle: {
      fr: String(data.seoTitleFr || ''),
      ar: String(data.seoTitleAr || ''),
    },
    seoDescription: {
      fr: String(data.seoDescFr || ''),
      ar: String(data.seoDescAr || ''),
    },
    createdAt: tsToIso(data.createdAt),
    updatedAt: tsToIso(data.updatedAt),
  };
}

// --- Auth & Admin Profile Resolution ---
export async function resolveAuthorizedAdminProfile(
  user: User
): Promise<AdminProfileRecord | null> {
  if (!user.email || (!user.emailVerified && !isBootstrappedAdminEmail(user.email))) {
    return null;
  }

  const emailLower = user.email.toLowerCase();
  const isBootstrapped = isBootstrappedAdminEmail(emailLower);

  try {
    const profileRef = doc(db, 'profiles', user.uid);
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const data = snap.data();
      const active = data.active === true;
      const role = data.role as AdminRole;
      if (active && ['super_admin', 'admin', 'editor'].includes(role)) {
        return {
          id: snap.id,
          uid: String(data.uid || user.uid),
          email: String(data.email || emailLower),
          fullName: String(data.fullName || user.displayName || 'Admin'),
          role,
          active,
          createdAt: tsToIso(data.createdAt),
          updatedAt: tsToIso(data.updatedAt),
        };
      }
      if (!isBootstrapped) return null;
    }

    let resolvedRole: AdminRole | null = isBootstrapped ? 'super_admin' : null;
    let resolvedName = user.displayName || emailLower.split('@')[0];

    if (!resolvedRole) {
      const inviteRef = doc(db, 'admin_invites', emailLower);
      const inviteSnap = await getDoc(inviteRef);
      if (inviteSnap.exists() && inviteSnap.data().active === true) {
        const inv = inviteSnap.data();
        resolvedRole = (inv.role as AdminRole) || 'admin';
        resolvedName = String(inv.fullName || resolvedName);
      }
    }

    if (!resolvedRole) return null;

    await setDoc(profileRef, {
      uid: user.uid,
      email: emailLower,
      fullName: resolvedName.slice(0, 120),
      role: resolvedRole,
      active: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id: user.uid,
      uid: user.uid,
      email: emailLower,
      fullName: resolvedName,
      role: resolvedRole,
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `profiles/${user.uid}`);
  }
}

function computeReasonableOldPrice(priceMad: number): number | null {
  if (!Number.isFinite(priceMad) || priceMad <= 1) return null;
  if (priceMad < 5) return Math.ceil(priceMad * 1.25);
  if (priceMad < 200) {
    const val = Math.ceil((priceMad * 1.2) / 5) * 5;
    return val > priceMad ? val : priceMad + 5;
  }
  const val = Math.ceil((priceMad * 1.18) / 10) * 10;
  return val > priceMad ? val : priceMad + 20;
}

// --- Initial Firestore Seed ---
export async function ensureInitialFirestoreSeed(
  adminEmail: string,
  forceOverwrite = false
): Promise<void> {
  try {
    const settingsRef = doc(db, 'company_settings', 'main');
    const settingsSnap = await getDoc(settingsRef);

    if (!forceOverwrite && settingsSnap.exists()) {
      const existing = settingsSnap.data();
      if (
        existing.phone === '+212 6 11 09 43 79' ||
        existing.phone === '+212611094379' ||
        existing.whatsapp === '212611094379'
      ) {
        await updateDoc(settingsRef, {
          phone: SEED_COMPANY_SETTINGS.phone,
          whatsapp: SEED_COMPANY_SETTINGS.whatsapp,
          updatedAt: serverTimestamp(),
        });
      }
      const probeSnap = await getDoc(doc(db, 'products', 'prod-20352-sn'));
      if (!probeSnap.exists()) {
        const syncBatch = writeBatch(db);
        const importedBrands = SEED_BRANDS.filter(
          (b) => b.id === 'brand-best-mark' || b.id === 'brand-sanilum'
        );
        for (const brand of importedBrands) {
          syncBatch.set(
            doc(db, 'brands', brand.id),
            {
              code: brand.code,
              nameFr: brand.name.fr,
              nameAr: brand.name.ar,
              descriptionFr: brand.description.fr,
              descriptionAr: brand.description.ar,
              logoUrl: brand.logoUrl || '',
              sector: brand.sector,
              statusLabelFr: brand.statusLabel.fr,
              statusLabelAr: brand.statusLabel.ar,
              displayOrder: brand.displayOrder,
              published: brand.published,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        }

        const importedProducts = SEED_PRODUCTS.filter((p) => !p.isDemo);
        for (const p of importedProducts) {
          syncBatch.set(
            doc(db, 'products', p.id),
            {
              slug: p.slug,
              reference: p.reference,
              categoryId: p.categoryId,
              brandId: p.brandId || '',
              nameFr: p.name.fr,
              nameAr: p.name.ar,
              shortDescFr: p.shortDescription.fr,
              shortDescAr: p.shortDescription.ar,
              detailedDescFr: p.detailedDescription.fr,
              detailedDescAr: p.detailedDescription.ar,
              priceMad: p.priceMad > 0 ? p.priceMad : 1,
              discountPriceMad: p.discountPriceMad ?? null,
              priceUnitFr: p.priceUnit.fr,
              priceUnitAr: p.priceUnit.ar,
              stockQuantity: p.stockQuantity,
              availabilityStatus: p.availabilityStatus,
              mainImage: p.image,
              galleryImages: p.galleryImages || [p.image],
              imageFocus: p.imageFocus || 'object-center',
              schematic: p.schematic,
              application: p.application,
              variants: p.variants,
              specs: p.specs,
              relatedIds: p.relatedIds,
              seoTitleFr: p.seoTitle?.fr || '',
              seoTitleAr: p.seoTitle?.ar || '',
              seoDescFr: p.seoDescription?.fr || '',
              seoDescAr: p.seoDescription?.ar || '',
              featured: p.featured,
              published: p.published,
              isDemo: p.isDemo,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );

          syncBatch.set(
            doc(db, 'product_images', `img-${p.id}-0`),
            {
              productId: p.id,
              url: p.image,
              altFr: p.name.fr,
              altAr: p.name.ar,
              isMain: true,
              sortOrder: 0,
              fileName: `${p.slug}.jpg`,
              mimeType: 'image/jpeg',
              sizeBytes: 180000,
              createdAt: serverTimestamp(),
            },
            { merge: true }
          );
        }

        await syncBatch.commit();
      }

      const oldPriceSyncKey = 'samrise_old_prices_synced_v1';
      if (
        typeof window !== 'undefined' &&
        window.localStorage.getItem(oldPriceSyncKey) !== '1'
      ) {
        const allProdsSnap = await getDocs(collection(db, 'products'));
        const pendingUpdates: Array<{ id: string; oldPrice: number }> = [];
        for (const docSnap of allProdsSnap.docs) {
          const data = docSnap.data();
          const pm = Number(data.priceMad);
          const dm = typeof data.discountPriceMad === 'number' ? data.discountPriceMad : 0;
          if (Number.isFinite(pm) && pm > 1 && (!dm || dm <= pm)) {
            const oldPrice = computeReasonableOldPrice(pm);
            if (oldPrice !== null) {
              pendingUpdates.push({ id: docSnap.id, oldPrice });
            }
          }
        }
        for (let i = 0; i < pendingUpdates.length; i += 400) {
          const chunk = pendingUpdates.slice(i, i + 400);
          const oldBatch = writeBatch(db);
          for (const item of chunk) {
            oldBatch.update(doc(db, 'products', item.id), {
              discountPriceMad: item.oldPrice,
              updatedAt: serverTimestamp(),
            });
          }
          await oldBatch.commit();
        }
        window.localStorage.setItem(oldPriceSyncKey, '1');
      }

      return;
    }

    const batch = writeBatch(db);

    // Company Settings
    const cs = SEED_COMPANY_SETTINGS;
    batch.set(settingsRef, {
      companyNameFr: cs.companyNameFr,
      companyNameAr: cs.companyNameAr,
      logoUrl: cs.logoUrl,
      shortDescriptorFr: cs.shortDescriptorFr,
      shortDescriptorAr: cs.shortDescriptorAr,
      phone: cs.phone,
      whatsapp: cs.whatsapp,
      email: cs.email,
      addressFr: cs.addressFr,
      addressAr: cs.addressAr,
      cityFr: cs.cityFr,
      cityAr: cs.cityAr,
      countryFr: cs.countryFr,
      countryAr: cs.countryAr,
      googleMapsUrl: cs.googleMapsUrl,
      mapLat: cs.mapLat,
      mapLng: cs.mapLng,
      facebookUrl: cs.facebookUrl,
      instagramUrl: cs.instagramUrl,
      linkedinUrl: cs.linkedinUrl,
      businessHoursFr: cs.businessHoursFr,
      businessHoursAr: cs.businessHoursAr,
      currency: cs.currency,
      defaultLanguage: cs.defaultLanguage,
      showPrices: cs.showPrices,
      enableQuoteCart: cs.enableQuoteCart,
      maintenanceMode: cs.maintenanceMode,
      updatedAt: serverTimestamp(),
    });

    // Categories (all 14)
    for (const cat of SEED_CATEGORIES) {
      batch.set(doc(db, 'categories', cat.id), {
        slug: cat.slug,
        nameFr: cat.name.fr,
        nameAr: cat.name.ar,
        descriptionFr: cat.description.fr,
        descriptionAr: cat.description.ar,
        image: cat.image,
        imageFocus: cat.imageFocus || 'object-center',
        icon: cat.icon,
        schematic: cat.schematic,
        displayOrder: cat.displayOrder,
        published: cat.published,
        subcategories: cat.subcategories,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    // Brands
    for (const brand of SEED_BRANDS) {
      batch.set(doc(db, 'brands', brand.id), {
        code: brand.code,
        nameFr: brand.name.fr,
        nameAr: brand.name.ar,
        descriptionFr: brand.description.fr,
        descriptionAr: brand.description.ar,
        logoUrl: brand.logoUrl || '',
        sector: brand.sector,
        statusLabelFr: brand.statusLabel.fr,
        statusLabelAr: brand.statusLabel.ar,
        displayOrder: brand.displayOrder,
        published: brand.published,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    // Products + Product Images
    for (const p of SEED_PRODUCTS) {
      batch.set(doc(db, 'products', p.id), {
        slug: p.slug,
        reference: p.reference,
        categoryId: p.categoryId,
        brandId: p.brandId || '',
        nameFr: p.name.fr,
        nameAr: p.name.ar,
        shortDescFr: p.shortDescription.fr,
        shortDescAr: p.shortDescription.ar,
        detailedDescFr: p.detailedDescription.fr,
        detailedDescAr: p.detailedDescription.ar,
        priceMad: p.priceMad,
        discountPriceMad: p.discountPriceMad ?? null,
        priceUnitFr: p.priceUnit.fr,
        priceUnitAr: p.priceUnit.ar,
        stockQuantity: p.stockQuantity,
        availabilityStatus: p.availabilityStatus,
        mainImage: p.image,
        galleryImages: p.galleryImages || [p.image],
        imageFocus: p.imageFocus || 'object-center',
        schematic: p.schematic,
        application: p.application,
        variants: p.variants,
        specs: p.specs,
        relatedIds: p.relatedIds,
        seoTitleFr: p.seoTitle?.fr || '',
        seoTitleAr: p.seoTitle?.ar || '',
        seoDescFr: p.seoDescription?.fr || '',
        seoDescAr: p.seoDescription?.ar || '',
        featured: p.featured,
        published: p.published,
        isDemo: p.isDemo,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      batch.set(doc(db, 'product_images', `img-${p.id}-0`), {
        productId: p.id,
        url: p.image,
        altFr: p.name.fr,
        altAr: p.name.ar,
        isMain: true,
        sortOrder: 0,
        fileName: `${p.slug}.jpg`,
        mimeType: 'image/jpeg',
        sizeBytes: 180000,
        createdAt: serverTimestamp(),
      });
    }

    // Homepage Sections
    for (const sec of SEED_HOMEPAGE_SECTIONS) {
      batch.set(doc(db, 'homepage_sections', sec.id), {
        sectionKey: sec.sectionKey,
        displayOrder: sec.displayOrder,
        visible: sec.visible,
        bgImage: sec.bgImage || '',
        eyebrowFr: sec.eyebrowFr || '',
        eyebrowAr: sec.eyebrowAr || '',
        titleFr: sec.titleFr,
        titleAr: sec.titleAr,
        subtitleFr: sec.subtitleFr || '',
        subtitleAr: sec.subtitleAr || '',
        bodyFr: sec.bodyFr || '',
        bodyAr: sec.bodyAr || '',
        primaryBtnLabelFr: sec.primaryBtnLabelFr || '',
        primaryBtnLabelAr: sec.primaryBtnLabelAr || '',
        primaryBtnLink: sec.primaryBtnLink || '',
        secondaryBtnLabelFr: sec.secondaryBtnLabelFr || '',
        secondaryBtnLabelAr: sec.secondaryBtnLabelAr || '',
        secondaryBtnLink: sec.secondaryBtnLink || '',
        featuredProductIds: sec.featuredProductIds || [],
        featuredCategoryIds: sec.featuredCategoryIds || [],
        updatedAt: serverTimestamp(),
      });
    }

    // Website Content CMS
    for (const content of SEED_WEBSITE_CONTENT) {
      batch.set(doc(db, 'website_content', content.id), {
        contentKey: content.contentKey,
        titleFr: content.titleFr || '',
        titleAr: content.titleAr || '',
        subtitleFr: content.subtitleFr || '',
        subtitleAr: content.subtitleAr || '',
        bodyFr: content.bodyFr || '',
        bodyAr: content.bodyAr || '',
        missionTitleFr: content.missionTitleFr || '',
        missionTitleAr: content.missionTitleAr || '',
        missionBodyFr: content.missionBodyFr || '',
        missionBodyAr: content.missionBodyAr || '',
        visionTitleFr: content.visionTitleFr || '',
        visionTitleAr: content.visionTitleAr || '',
        visionBodyFr: content.visionBodyFr || '',
        visionBodyAr: content.visionBodyAr || '',
        items: content.items || [],
        updatedAt: serverTimestamp(),
      });
    }

    // SEO Settings
    for (const seo of SEED_SEO_SETTINGS) {
      batch.set(doc(db, 'seo_settings', seo.id), {
        pageKey: seo.pageKey,
        titleFr: seo.titleFr,
        titleAr: seo.titleAr,
        descriptionFr: seo.descriptionFr,
        descriptionAr: seo.descriptionAr,
        ogTitleFr: seo.ogTitleFr,
        ogTitleAr: seo.ogTitleAr,
        ogDescriptionFr: seo.ogDescriptionFr,
        ogDescriptionAr: seo.ogDescriptionAr,
        ogImage: seo.ogImage,
        updatedAt: serverTimestamp(),
      });
    }

    // Media Assets
    for (const asset of SEED_MEDIA_ASSETS) {
      batch.set(doc(db, 'media_library', asset.id), {
        url: asset.url,
        storagePath: asset.storagePath || '',
        fileName: asset.fileName,
        folder: asset.folder,
        mimeType: asset.mimeType,
        sizeBytes: asset.sizeBytes,
        uploadedBy: adminEmail,
        createdAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'seed_initial_data');
  }
}

// --- Public Reads (Published only for catalog) ---
export async function fetchPublicSiteBundle() {
  const [catSnap, brandSnap, prodSnap, homeSnap, contentSnap, settingsSnap, seoSnap] =
    await Promise.all([
      getDocs(query(collection(db, 'categories'), where('published', '==', true))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'categories')
      ),
      getDocs(query(collection(db, 'brands'), where('published', '==', true))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'brands')
      ),
      getDocs(query(collection(db, 'products'), where('published', '==', true))).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'products')
      ),
      getDocs(collection(db, 'homepage_sections')).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'homepage_sections')
      ),
      getDocs(collection(db, 'website_content')).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'website_content')
      ),
      getDoc(doc(db, 'company_settings', 'main')).catch((e) =>
        handleFirestoreError(e, OperationType.GET, 'company_settings/main')
      ),
      getDocs(collection(db, 'seo_settings')).catch((e) =>
        handleFirestoreError(e, OperationType.LIST, 'seo_settings')
      ),
    ]);

  const categories = catSnap.docs
    .map((d) => docToCategory(d.id, d.data()))
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const brands = brandSnap.docs
    .map((d) => docToBrand(d.id, d.data()))
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const products = prodSnap.docs.map((d) => docToProduct(d.id, d.data()));
  const homepageSections = homeSnap.docs
    .map((d) => ({ id: d.id, ...(d.data() as Omit<HomepageSectionConfig, 'id'>), updatedAt: tsToIso(d.data().updatedAt) }))
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const websiteContent = contentSnap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<WebsiteContentRecord, 'id'>),
    updatedAt: tsToIso(d.data().updatedAt),
  }));
  const companySettings = settingsSnap.exists()
    ? ({
        id: settingsSnap.id,
        ...(settingsSnap.data() as Omit<CompanySettingsRecord, 'id'>),
        updatedAt: tsToIso(settingsSnap.data().updatedAt),
      } as CompanySettingsRecord)
    : null;
  const seoSettings = seoSnap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<SeoSettingsRecord, 'id'>),
    updatedAt: tsToIso(d.data().updatedAt),
  }));

  return {
    categories,
    brands,
    products,
    homepageSections,
    websiteContent,
    companySettings,
    seoSettings,
  };
}

// --- Public Quote Request & Inquiry Submission ---
export async function submitPublicQuoteRequest(
  payload: QuotePayload,
  catalogProducts: Product[]
): Promise<{ ticketId: string; estimatedTotalMad: number }> {
  const quoteId = makeDocId('qt');
  const randomBytes = new Uint8Array(4);
  crypto.getRandomValues(randomBytes);
  const ticketHex = Array.from(randomBytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  const ticketId = `DEV-${ticketHex}`;

  let estimatedTotalMad = 0;
  const lineItems = payload.items.map((item) => {
    const match =
      catalogProducts.find((p) => p.id === item.productId) ||
      catalogProducts.find((p) => p.reference === item.reference);
    const effectivePrice = match
      ? typeof match.discountPriceMad === 'number' &&
        match.discountPriceMad > 0 &&
        match.discountPriceMad < match.priceMad
        ? match.discountPriceMad
        : match.priceMad
      : item.unitPriceMad || 0;
    const qty = Math.max(1, Math.min(100000, Math.round(item.quantity)));
    const lineTotal = Number((effectivePrice * qty).toFixed(2));
    estimatedTotalMad += lineTotal;

    return {
      productId: item.productId,
      reference: item.reference.slice(0, 64),
      productNameFr: (match?.name.fr || item.productNameFr || item.reference).slice(0, 180),
      productNameAr: (match?.name.ar || item.productNameAr || item.reference).slice(0, 180),
      variant: (item.variant || 'Standard').slice(0, 120),
      quantity: qty,
      unitPriceMad: Number(effectivePrice.toFixed(2)),
      lineTotalMad: lineTotal,
    };
  });

  estimatedTotalMad = Number(estimatedTotalMad.toFixed(2));

  try {
    const batch = writeBatch(db);
    const quoteDoc: Record<string, unknown> = {
      ticketId,
      fullName: payload.fullName.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 160),
      phone: payload.phone.trim().slice(0, 40),
      language: payload.language,
      status: 'new',
      estimatedTotalMad,
      itemsCount: lineItems.length,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (payload.company?.trim()) quoteDoc.company = payload.company.trim().slice(0, 140);
    if (payload.city?.trim()) quoteDoc.city = payload.city.trim().slice(0, 80);
    if (payload.notes?.trim()) quoteDoc.notes = payload.notes.trim().slice(0, 1500);

    batch.set(doc(db, 'quote_requests', quoteId), quoteDoc);

    lineItems.forEach((li, idx) => {
      const itemId = makeDocId(`qi-${idx}`);
      batch.set(doc(db, 'quote_request_items', itemId), {
        quoteRequestId: quoteId,
        productId: li.productId,
        reference: li.reference,
        productNameFr: li.productNameFr,
        productNameAr: li.productNameAr,
        variant: li.variant,
        quantity: li.quantity,
        unitPriceMad: li.unitPriceMad,
        lineTotalMad: li.lineTotalMad,
        createdAt: serverTimestamp(),
      });
    });

    await batch.commit();
    return { ticketId, estimatedTotalMad };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'quote_requests');
  }
}

export async function submitPublicInquiry(payload: InquiryPayload): Promise<{ ticketId: string }> {
  const inquiryId = makeDocId('inq');
  const ticketId = `INQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      ticketId,
      fullName: payload.fullName.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 160),
      phone: payload.phone.trim().slice(0, 40),
      subject: payload.subject.trim().slice(0, 160),
      message: payload.message.trim().slice(0, 2000),
      language: payload.language,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { ticketId };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'inquiries');
  }
}

// --- Admin Full Reads ---
export async function fetchAdminDashboardData() {
  const [
    catSnap,
    brandSnap,
    prodSnap,
    prodImagesSnap,
    quoteSnap,
    quoteItemsSnap,
    inqSnap,
    homeSnap,
    contentSnap,
    settingsSnap,
    seoSnap,
    mediaSnap,
    profilesSnap,
    invitesSnap,
  ] = await Promise.all([
    getDocs(collection(db, 'categories')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'categories')
    ),
    getDocs(collection(db, 'brands')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'brands')
    ),
    getDocs(collection(db, 'products')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'products')
    ),
    getDocs(collection(db, 'product_images')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'product_images')
    ),
    getDocs(query(collection(db, 'quote_requests'), orderBy('createdAt', 'desc'))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'quote_requests')
    ),
    getDocs(collection(db, 'quote_request_items')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'quote_request_items')
    ),
    getDocs(query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'inquiries')
    ),
    getDocs(collection(db, 'homepage_sections')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'homepage_sections')
    ),
    getDocs(collection(db, 'website_content')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'website_content')
    ),
    getDoc(doc(db, 'company_settings', 'main')).catch((e) =>
      handleFirestoreError(e, OperationType.GET, 'company_settings/main')
    ),
    getDocs(collection(db, 'seo_settings')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'seo_settings')
    ),
    getDocs(query(collection(db, 'media_library'), orderBy('createdAt', 'desc'))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'media_library')
    ),
    getDocs(collection(db, 'profiles')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'profiles')
    ),
    getDocs(collection(db, 'admin_invites')).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'admin_invites')
    ),
  ]);

  const categories = catSnap.docs
    .map((d) => docToCategory(d.id, d.data()))
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const brands = brandSnap.docs
    .map((d) => docToBrand(d.id, d.data()))
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const products = prodSnap.docs
    .map((d) => docToProduct(d.id, d.data()))
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

  const productImages: ProductImageItem[] = prodImagesSnap.docs
    .map((d) => ({
      id: d.id,
      productId: String(d.data().productId || ''),
      url: String(d.data().url || ''),
      altFr: String(d.data().altFr || ''),
      altAr: String(d.data().altAr || ''),
      isMain: Boolean(d.data().isMain),
      sortOrder: Number(d.data().sortOrder ?? 0),
      fileName: String(d.data().fileName || ''),
      mimeType: String(d.data().mimeType || ''),
      sizeBytes: Number(d.data().sizeBytes ?? 0),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const itemsByQuote = new Map<string, StoredQuoteItem[]>();
  quoteItemsSnap.docs.forEach((d) => {
    const data = d.data();
    const qId = String(data.quoteRequestId || '');
    const list = itemsByQuote.get(qId) || [];
    list.push({
      id: d.id,
      quoteRequestId: qId,
      productId: String(data.productId || ''),
      reference: String(data.reference || ''),
      productNameFr: String(data.productNameFr || ''),
      productNameAr: String(data.productNameAr || ''),
      variant: String(data.variant || ''),
      quantity: Number(data.quantity ?? 1),
      unitPriceMad: Number(data.unitPriceMad ?? 0),
      lineTotalMad: Number(data.lineTotalMad ?? 0),
    });
    itemsByQuote.set(qId, list);
  });

  const quotes: StoredQuote[] = quoteSnap.docs.map((d) => {
    const data = d.data();
    const detailedItems = itemsByQuote.get(d.id) || [];
    return {
      id: d.id,
      ticketId: String(data.ticketId || d.id),
      fullName: String(data.fullName || ''),
      company: data.company ? String(data.company) : '',
      email: String(data.email || ''),
      phone: String(data.phone || ''),
      city: data.city ? String(data.city) : '',
      notes: data.notes ? String(data.notes) : '',
      adminNotes: data.adminNotes ? String(data.adminNotes) : '',
      language: (data.language as 'fr' | 'ar') || 'fr',
      status: (data.status as QuoteStatus) || 'new',
      estimatedTotalMad: Number(data.estimatedTotalMad ?? 0),
      itemsCount: Number(data.itemsCount ?? detailedItems.length),
      items: detailedItems.map((it) => ({
        productId: it.productId,
        reference: it.reference,
        productNameFr: it.productNameFr,
        productNameAr: it.productNameAr,
        variant: it.variant,
        quantity: it.quantity,
        unitPriceMad: it.unitPriceMad,
      })),
      detailedItems,
      createdAt: tsToIso(data.createdAt),
      updatedAt: tsToIso(data.updatedAt),
      type: 'quote',
    };
  });

  const inquiries: StoredInquiry[] = inqSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ticketId: String(data.ticketId || d.id),
      fullName: String(data.fullName || ''),
      email: String(data.email || ''),
      phone: String(data.phone || ''),
      subject: String(data.subject || ''),
      message: String(data.message || ''),
      language: (data.language as 'fr' | 'ar') || 'fr',
      status: (data.status as InquiryStatus) || 'new',
      createdAt: tsToIso(data.createdAt),
      updatedAt: tsToIso(data.updatedAt),
      type: 'inquiry',
    };
  });

  const homepageSections: HomepageSectionConfig[] = homeSnap.docs
    .map((d) => ({
      id: d.id,
      ...(d.data() as Omit<HomepageSectionConfig, 'id'>),
      updatedAt: tsToIso(d.data().updatedAt),
    }))
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const websiteContent: WebsiteContentRecord[] = contentSnap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<WebsiteContentRecord, 'id'>),
    updatedAt: tsToIso(d.data().updatedAt),
  }));

  const companySettings: CompanySettingsRecord = settingsSnap.exists()
    ? ({
        id: settingsSnap.id,
        ...(settingsSnap.data() as Omit<CompanySettingsRecord, 'id'>),
        updatedAt: tsToIso(settingsSnap.data().updatedAt),
      } as CompanySettingsRecord)
    : SEED_COMPANY_SETTINGS;

  const seoSettings: SeoSettingsRecord[] = seoSnap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<SeoSettingsRecord, 'id'>),
    updatedAt: tsToIso(d.data().updatedAt),
  }));

  const mediaAssets: MediaAssetRecord[] = mediaSnap.docs.map((d) => ({
    id: d.id,
    url: String(d.data().url || ''),
    storagePath: String(d.data().storagePath || ''),
    fileName: String(d.data().fileName || ''),
    folder: (d.data().folder as MediaFolder) || 'general',
    mimeType: String(d.data().mimeType || 'image/jpeg'),
    sizeBytes: Number(d.data().sizeBytes ?? 0),
    uploadedBy: String(d.data().uploadedBy || ''),
    createdAt: tsToIso(d.data().createdAt),
  }));

  const profiles: AdminProfileRecord[] = profilesSnap.docs.map((d) => ({
    id: d.id,
    uid: String(d.data().uid || d.id),
    email: String(d.data().email || ''),
    fullName: String(d.data().fullName || ''),
    role: (d.data().role as AdminRole) || 'editor',
    active: d.data().active === true,
    createdAt: tsToIso(d.data().createdAt),
    updatedAt: tsToIso(d.data().updatedAt),
  }));

  const adminInvites: AdminInviteRecord[] = invitesSnap.docs.map((d) => ({
    id: d.id,
    email: String(d.data().email || d.id),
    fullName: String(d.data().fullName || ''),
    role: (d.data().role as AdminRole) || 'admin',
    active: d.data().active === true,
    invitedBy: String(d.data().invitedBy || ''),
    createdAt: tsToIso(d.data().createdAt),
    updatedAt: tsToIso(d.data().updatedAt),
  }));

  return {
    categories,
    brands,
    products,
    productImages,
    quotes,
    inquiries,
    homepageSections,
    websiteContent,
    companySettings,
    seoSettings,
    mediaAssets,
    profiles,
    adminInvites,
  };
}

// --- Product CRUD ---
export async function saveProductRecord(
  input: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  galleryUrls: string[]
): Promise<string> {
  const isNew = !input.id;
  const productId = input.id || makeDocId('prod');
  const cleanGallery = galleryUrls.filter(Boolean).slice(0, 12);
  const mainImage = input.image || cleanGallery[0] || '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';
  const normalizedGallery = cleanGallery.length > 0 ? cleanGallery : [mainImage];

  const docPayload: Record<string, unknown> = {
    slug: slugifyText(input.slug || `${input.name.fr}-${input.reference}`),
    reference: input.reference.trim().toUpperCase().slice(0, 60),
    categoryId: input.categoryId,
    brandId: input.brandId || '',
    nameFr: input.name.fr.trim().slice(0, 180),
    nameAr: (input.name.ar || input.name.fr).trim().slice(0, 180),
    shortDescFr: input.shortDescription.fr.trim().slice(0, 500),
    shortDescAr: (input.shortDescription.ar || input.shortDescription.fr).trim().slice(0, 500),
    detailedDescFr: (input.detailedDescription.fr || input.shortDescription.fr).trim().slice(0, 2500),
    detailedDescAr: (input.detailedDescription.ar || input.shortDescription.ar).trim().slice(0, 2500),
    priceMad: Number(Number(input.priceMad).toFixed(2)),
    discountPriceMad:
      input.discountPriceMad && input.discountPriceMad > 0
        ? Number(Number(input.discountPriceMad).toFixed(2))
        : null,
    priceUnitFr: (input.priceUnit.fr || 'pièce').trim().slice(0, 50),
    priceUnitAr: (input.priceUnit.ar || 'قطعة').trim().slice(0, 50),
    stockQuantity: Math.max(0, Math.round(Number(input.stockQuantity) || 0)),
    availabilityStatus: input.availabilityStatus || 'in_stock',
    mainImage,
    galleryImages: normalizedGallery,
    imageFocus: input.imageFocus || 'object-center',
    schematic: input.schematic || 'led',
    application: input.application || 'both',
    variants: (input.variants || []).slice(0, 20),
    specs: (input.specs || []).slice(0, 25),
    relatedIds: (input.relatedIds || []).slice(0, 10),
    seoTitleFr: (input.seoTitle?.fr || '').slice(0, 180),
    seoTitleAr: (input.seoTitle?.ar || '').slice(0, 180),
    seoDescFr: (input.seoDescription?.fr || '').slice(0, 360),
    seoDescAr: (input.seoDescription?.ar || '').slice(0, 360),
    featured: Boolean(input.featured),
    published: Boolean(input.published),
    isDemo: Boolean(input.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'products', productId), {
        ...docPayload,
        createdAt: serverTimestamp(),
      });
    } else {
      const existingSnap = await getDoc(doc(db, 'products', productId));
      const existingCreatedAt = existingSnap.exists() ? existingSnap.data()?.createdAt : null;
      if (existingCreatedAt) {
        await setDoc(doc(db, 'products', productId), {
          ...docPayload,
          createdAt: existingCreatedAt,
        });
      } else {
        await updateDoc(doc(db, 'products', productId), docPayload);
      }
    }

    // Sync product_images collection as a non-blocking secondary index
    try {
      const existingImgs = await getDocs(
        query(collection(db, 'product_images'), where('productId', '==', productId))
      );
      if (existingImgs.docs.length > 0) {
        const delBatch = writeBatch(db);
        existingImgs.docs.forEach((d) => delBatch.delete(d.ref));
        await delBatch.commit();
      }
      const createBatch = writeBatch(db);
      normalizedGallery.forEach((url, idx) => {
        createBatch.set(doc(db, 'product_images', makeDocId('pimg')), {
          productId,
          url,
          altFr: input.name.fr.slice(0, 180),
          altAr: (input.name.ar || input.name.fr).slice(0, 180),
          isMain: url === mainImage || idx === 0,
          sortOrder: idx,
          createdAt: serverTimestamp(),
        });
      });
      await createBatch.commit();
    } catch (imgSyncErr) {
      console.warn('Secondary product_images sync skipped:', imgSyncErr);
    }

    return productId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `products/${productId}`);
  }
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
  try {
    await updateDoc(doc(db, 'products', productId), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `products/${productId}`);
  }
}

export async function duplicateProductRecord(product: Product): Promise<string> {
  const newRef = `${product.reference}-COPY-${Math.floor(Math.random() * 900 + 100)}`;
  const copySlug = slugifyText(`${product.slug}-copie-${Date.now().toString(36)}`);
  return saveProductRecord(
    {
      ...product,
      id: undefined,
      slug: copySlug,
      reference: newRef,
      name: {
        fr: `${product.name.fr} (Copie)`,
        ar: `${product.name.ar} (نسخة)`,
      },
      published: false,
      featured: false,
    },
    product.galleryImages || [product.image]
  );
}

export async function deleteProductRecord(productId: string): Promise<void> {
  try {
    const imgs = await getDocs(
      query(collection(db, 'product_images'), where('productId', '==', productId))
    );
    const batch = writeBatch(db);
    imgs.docs.forEach((d) => batch.delete(d.ref));
    batch.delete(doc(db, 'products', productId));
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `products/${productId}`);
  }
}

// --- Category CRUD ---
export async function saveCategoryRecord(
  input: Omit<Category, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const isNew = !input.id;
  const catId = input.id || slugifyText(input.slug || input.name.fr);
  const payload = {
    slug: slugifyText(input.slug || input.name.fr),
    nameFr: input.name.fr.trim().slice(0, 120),
    nameAr: (input.name.ar || input.name.fr).trim().slice(0, 120),
    descriptionFr: input.description.fr.trim().slice(0, 600),
    descriptionAr: (input.description.ar || input.description.fr).trim().slice(0, 600),
    image: input.image || '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg',
    imageFocus: input.imageFocus || 'object-center',
    icon: input.icon || 'layers',
    schematic: input.schematic || 'led',
    displayOrder: Math.max(0, Math.round(Number(input.displayOrder) || 0)),
    published: Boolean(input.published),
    subcategories: input.subcategories || [],
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'categories', catId), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'categories', catId), payload);
    }
    return catId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `categories/${catId}`);
  }
}

export async function deleteCategoryRecord(categoryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'categories', categoryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `categories/${categoryId}`);
  }
}

// --- Brand CRUD ---
export async function saveBrandRecord(
  input: Omit<PartnerBrand, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const isNew = !input.id;
  const brandId = input.id || makeDocId('brand');
  const payload = {
    code: input.code.trim().toUpperCase().slice(0, 40),
    nameFr: input.name.fr.trim().slice(0, 120),
    nameAr: (input.name.ar || input.name.fr).trim().slice(0, 120),
    descriptionFr: input.description.fr.trim().slice(0, 600),
    descriptionAr: (input.description.ar || input.description.fr).trim().slice(0, 600),
    logoUrl: input.logoUrl || '',
    sector: input.sector || 'electrical',
    statusLabelFr: (input.statusLabel?.fr || 'Partenaire officiel').slice(0, 100),
    statusLabelAr: (input.statusLabel?.ar || 'شريك رسمي').slice(0, 100),
    displayOrder: Math.max(0, Math.round(Number(input.displayOrder) || 0)),
    published: Boolean(input.published),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'brands', brandId), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'brands', brandId), payload);
    }
    return brandId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `brands/${brandId}`);
  }
}

export async function deleteBrandRecord(brandId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'brands', brandId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `brands/${brandId}`);
  }
}

// --- Quote & Inquiry Management ---
export async function updateQuoteRecord(
  quoteId: string,
  patch: { status: QuoteStatus; adminNotes?: string }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'quote_requests', quoteId), {
      status: patch.status,
      ...(patch.adminNotes !== undefined ? { adminNotes: patch.adminNotes.slice(0, 1500) } : {}),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `quote_requests/${quoteId}`);
  }
}

export async function deleteQuoteRecord(quoteId: string): Promise<void> {
  try {
    const items = await getDocs(
      query(collection(db, 'quote_request_items'), where('quoteRequestId', '==', quoteId))
    );
    const batch = writeBatch(db);
    items.docs.forEach((d) => batch.delete(d.ref));
    batch.delete(doc(db, 'quote_requests', quoteId));
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `quote_requests/${quoteId}`);
  }
}

export async function updateInquiryRecordStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `inquiries/${inquiryId}`);
  }
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `inquiries/${inquiryId}`);
  }
}

// --- Homepage, Website Content, Company Settings & SEO ---
export async function saveHomepageSection(section: HomepageSectionConfig): Promise<void> {
  try {
    await setDoc(doc(db, 'homepage_sections', section.id), {
      sectionKey: section.sectionKey,
      displayOrder: Math.max(0, Math.round(section.displayOrder)),
      visible: Boolean(section.visible),
      bgImage: section.bgImage || '',
      eyebrowFr: section.eyebrowFr || '',
      eyebrowAr: section.eyebrowAr || '',
      titleFr: section.titleFr || '',
      titleAr: section.titleAr || '',
      subtitleFr: section.subtitleFr || '',
      subtitleAr: section.subtitleAr || '',
      bodyFr: section.bodyFr || '',
      bodyAr: section.bodyAr || '',
      primaryBtnLabelFr: section.primaryBtnLabelFr || '',
      primaryBtnLabelAr: section.primaryBtnLabelAr || '',
      primaryBtnLink: section.primaryBtnLink || '',
      secondaryBtnLabelFr: section.secondaryBtnLabelFr || '',
      secondaryBtnLabelAr: section.secondaryBtnLabelAr || '',
      secondaryBtnLink: section.secondaryBtnLink || '',
      featuredProductIds: section.featuredProductIds || [],
      featuredCategoryIds: section.featuredCategoryIds || [],
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `homepage_sections/${section.id}`);
  }
}

export async function saveWebsiteContentRecord(record: WebsiteContentRecord): Promise<void> {
  try {
    await setDoc(doc(db, 'website_content', record.id), {
      contentKey: record.contentKey,
      titleFr: record.titleFr || '',
      titleAr: record.titleAr || '',
      subtitleFr: record.subtitleFr || '',
      subtitleAr: record.subtitleAr || '',
      bodyFr: record.bodyFr || '',
      bodyAr: record.bodyAr || '',
      missionTitleFr: record.missionTitleFr || '',
      missionTitleAr: record.missionTitleAr || '',
      missionBodyFr: record.missionBodyFr || '',
      missionBodyAr: record.missionBodyAr || '',
      visionTitleFr: record.visionTitleFr || '',
      visionTitleAr: record.visionTitleAr || '',
      visionBodyFr: record.visionBodyFr || '',
      visionBodyAr: record.visionBodyAr || '',
      items: record.items || [],
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `website_content/${record.id}`);
  }
}

export async function saveCompanySettingsRecord(settings: CompanySettingsRecord): Promise<void> {
  try {
    await setDoc(doc(db, 'company_settings', 'main'), {
      companyNameFr: settings.companyNameFr.trim().slice(0, 120),
      companyNameAr: settings.companyNameAr.trim().slice(0, 120),
      logoUrl: settings.logoUrl.trim().slice(0, 500),
      shortDescriptorFr: settings.shortDescriptorFr.trim().slice(0, 500),
      shortDescriptorAr: settings.shortDescriptorAr.trim().slice(0, 500),
      phone: settings.phone.trim().slice(0, 40),
      whatsapp: settings.whatsapp.trim().slice(0, 40),
      email: settings.email.trim().slice(0, 160),
      addressFr: settings.addressFr.trim().slice(0, 300),
      addressAr: settings.addressAr.trim().slice(0, 300),
      cityFr: settings.cityFr.trim().slice(0, 80),
      cityAr: settings.cityAr.trim().slice(0, 80),
      countryFr: settings.countryFr.trim().slice(0, 80),
      countryAr: settings.countryAr.trim().slice(0, 80),
      googleMapsUrl: settings.googleMapsUrl.trim().slice(0, 500),
      mapLat: settings.mapLat.trim().slice(0, 40),
      mapLng: settings.mapLng.trim().slice(0, 40),
      facebookUrl: settings.facebookUrl.trim().slice(0, 300),
      instagramUrl: settings.instagramUrl.trim().slice(0, 300),
      linkedinUrl: settings.linkedinUrl.trim().slice(0, 300),
      businessHoursFr: settings.businessHoursFr.trim().slice(0, 240),
      businessHoursAr: settings.businessHoursAr.trim().slice(0, 240),
      currency: settings.currency.trim().slice(0, 10) || 'MAD',
      defaultLanguage: settings.defaultLanguage === 'ar' ? 'ar' : 'fr',
      showPrices: Boolean(settings.showPrices),
      enableQuoteCart: Boolean(settings.enableQuoteCart),
      maintenanceMode: Boolean(settings.maintenanceMode),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'company_settings/main');
  }
}

export async function saveSeoSettingsRecord(seo: SeoSettingsRecord): Promise<void> {
  try {
    await setDoc(doc(db, 'seo_settings', seo.pageKey), {
      pageKey: seo.pageKey,
      titleFr: seo.titleFr.slice(0, 180),
      titleAr: seo.titleAr.slice(0, 180),
      descriptionFr: seo.descriptionFr.slice(0, 360),
      descriptionAr: seo.descriptionAr.slice(0, 360),
      ogTitleFr: seo.ogTitleFr.slice(0, 180),
      ogTitleAr: seo.ogTitleAr.slice(0, 180),
      ogDescriptionFr: seo.ogDescriptionFr.slice(0, 360),
      ogDescriptionAr: seo.ogDescriptionAr.slice(0, 360),
      ogImage: seo.ogImage.slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `seo_settings/${seo.pageKey}`);
  }
}

// --- Media Library ---
export async function registerMediaAsset(
  input: Omit<MediaAssetRecord, 'id' | 'createdAt'>
): Promise<MediaAssetRecord> {
  const id = makeDocId('media');
  try {
    await setDoc(doc(db, 'media_library', id), {
      url: input.url.slice(0, 500),
      storagePath: (input.storagePath || '').slice(0, 300),
      fileName: input.fileName.slice(0, 180),
      folder: input.folder,
      mimeType: input.mimeType.slice(0, 80),
      sizeBytes: Math.max(0, Math.round(input.sizeBytes)),
      uploadedBy: (input.uploadedBy || 'admin').slice(0, 160),
      createdAt: serverTimestamp(),
    });
    return {
      ...input,
      id,
      createdAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `media_library/${id}`);
  }
}

export async function deleteMediaAssetRecord(assetId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'media_library', assetId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `media_library/${assetId}`);
  }
}

// --- Admin Users & Invites ---
export async function saveAdminInvite(input: {
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  invitedBy: string;
}): Promise<void> {
  const emailLower = input.email.trim().toLowerCase();
  try {
    const existing = await getDoc(doc(db, 'admin_invites', emailLower));
    if (existing.exists()) {
      await updateDoc(doc(db, 'admin_invites', emailLower), {
        fullName: input.fullName.trim().slice(0, 120),
        role: input.role,
        active: input.active,
        invitedBy: input.invitedBy.slice(0, 160),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'admin_invites', emailLower), {
        email: emailLower,
        fullName: input.fullName.trim().slice(0, 120),
        role: input.role,
        active: input.active,
        invitedBy: input.invitedBy.slice(0, 160),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `admin_invites/${emailLower}`);
  }
}

export async function updateAdminProfileRole(
  uid: string,
  patch: { role: AdminRole; active: boolean }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'profiles', uid), {
      role: patch.role,
      active: patch.active,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
  }
}

export async function deleteAdminInviteRecord(emailLower: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admin_invites', emailLower));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `admin_invites/${emailLower}`);
  }
}
