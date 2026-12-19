import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Headphones,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductImage, TechnicalSchematic } from '../components/ProductMedia';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { submitWhatsAppOrder } from '../lib/apiService';
import {
  trackMetaContact,
  trackMetaInitiateCheckout,
  trackMetaLead,
  trackMetaViewContent,
} from '../lib/metaPixel';
import { resolveProductPriceDisplay } from '../lib/priceDisplay';
import { buildWhatsAppUrl } from '../shared/brandConfig';
import { openWhatsApp } from '../shared/whatsappOrder';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProductDetailPage({ slug, onNavigate }: ProductDetailPageProps) {
  const { language, isRtl, t } = useLanguage();
  const { addItem } = useQuote();
  const { products, categories, brands, companySettings, loading } = useSiteData();

  const product = products.find((p) => p.slug === slug && p.published);

  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const [codCheckoutTracked, setCodCheckoutTracked] = useState(false);
  const [codOrderSaving, setCodOrderSaving] = useState(false);
  const [codOrderError, setCodOrderError] = useState('');

  useEffect(() => {
    setSelectedVariant(product?.variants[0] || '');
    setActiveImage(product?.image || product?.galleryImages?.[0] || '');
    setQuantity(1);
    setAdded(false);
    setZoomOpen(false);
    setCodCheckoutTracked(false);
    setCodOrderSaving(false);
    setCodOrderError('');
    if (product) {
      trackMetaViewContent(product);
    }
  }, [slug, product?.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  if (loading && products.length === 0) {
    return (
      <div className="bg-[#F5F6F8] min-h-[70vh]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 aspect-[4/3] bg-white border border-[#E2E6EC] rounded-[20px] animate-pulse" />
            <div className="lg:col-span-6 space-y-4">
              <div className="h-9 w-2/3 bg-white rounded-xl animate-pulse" />
              <div className="h-5 w-1/3 bg-white rounded-lg animate-pulse" />
              <div className="h-40 bg-white rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#F5F6F8] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-xl w-full bg-white border border-[#E2E6EC] rounded-2xl p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#0B1F3A]">{t.productDetail.notFoundTitle}</h1>
          <p className="text-sm text-[#475569]">{t.productDetail.notFoundBody}</p>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#D4A017] hover:bg-[#be8e12] rounded-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
          >
            <BackArrow className="w-4 h-4" />
            <span>{t.productDetail.backToCatalog}</span>
          </button>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const brand = brands.find((b) => b.id === product.brandId);
  const explicitRelated = products.filter(
    (p) => p.published && p.id !== product.id && product.relatedIds.includes(p.id)
  );
  const sameCategoryRelated = products.filter(
    (p) =>
      p.published &&
      p.id !== product.id &&
      p.categoryId === product.categoryId &&
      !explicitRelated.some((e) => e.id === p.id)
  );
  const relatedCandidates = [...explicitRelated, ...sameCategoryRelated].slice(0, 4);
  const relatedProducts =
    relatedCandidates.length >= 4
      ? relatedCandidates.slice(0, 4)
      : relatedCandidates.length >= 2
      ? relatedCandidates.slice(0, 2)
      : relatedCandidates;

  const activeVariant = selectedVariant || product.variants[0] || 'Standard';
  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages.slice(0, 4)
      : product.image
      ? [product.image]
      : [];
  const mainImageUrl = activeImage || gallery[0] || product.image;

  const currency = companySettings.currency || t.products.currency;
  const { activePrice: effectivePrice, crossedPrice } = resolveProductPriceDisplay(product);
  const discountPercent =
    crossedPrice !== null && crossedPrice > effectivePrice
      ? Math.round(((crossedPrice - effectivePrice) / crossedPrice) * 100)
      : null;
  const isOutOfStock = product.availabilityStatus === 'out_of_stock';

  const whatsappProductMsg =
    language === 'fr'
      ? `Bonjour, je souhaite obtenir un devis / des informations pour le produit : ${product.name.fr} (Réf: ${product.reference}, Variante: ${activeVariant}).`
      : `السلام عليكم، أود الحصول على عرض سعر ومعلومات حول المنتج: ${product.name.ar} (المرجع: ${product.reference}، الخيار: ${activeVariant}).`;

  const handleAddToQuote = () => {
    if (isOutOfStock) return;
    addItem({ ...product, priceMad: effectivePrice }, activeVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const codTotal = Number((effectivePrice * quantity).toFixed(2));

  const handleCodOrder = async () => {
    if (isOutOfStock || codOrderSaving) return;
    setCodOrderSaving(true);
    setCodOrderError('');
    try {
      await submitWhatsAppOrder({
        productId: product.id,
        reference: product.reference,
        variant: activeVariant,
        quantity,
        language,
      });
    } catch (error) {
      console.error('Failed to save WhatsApp order:', error);
      setCodOrderError(
        language === 'fr'
          ? 'La commande n’a pas pu être enregistrée. Réessayez dans un instant.'
          : 'ما تسجلاتش الطلب. عاود المحاولة من بعد.'
      );
      setCodOrderSaving(false);
      return;
    }

    if (!codCheckoutTracked) {
      setCodCheckoutTracked(true);
      trackMetaInitiateCheckout(codTotal, quantity);
    }
    trackMetaLead(codTotal, [product.reference || product.id]);
    openWhatsApp(
      {
        items: [
          {
            sku: product.reference,
            name: product.name[language],
            dimensions: activeVariant,
            quantity,
            unitPrice: effectivePrice,
          },
        ],
      },
      companySettings.whatsapp
    );
    setCodOrderSaving(false);
  };
  const availabilityText =
    product.availabilityStatus === 'in_stock'
      ? language === 'fr'
        ? `En stock (${product.stockQuantity})`
        : `متوفر (${product.stockQuantity})`
      : product.availabilityStatus === 'low_stock'
      ? language === 'fr'
        ? `Stock limité (${product.stockQuantity})`
        : `مخزون محدود (${product.stockQuantity})`
      : product.availabilityStatus === 'out_of_stock'
      ? language === 'fr'
        ? 'Rupture de stock'
        : 'نفد المخزون'
      : language === 'fr'
      ? 'Sur commande'
      : 'حسب الطلب';

  return (
    <div className="bg-[#F5F6F8] pb-24 lg:pb-0">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-1 font-semibold text-[#0B1F3A] hover:text-[#1769AA] cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{t.productDetail.backToCatalog}</span>
          </button>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate(`/products?category=${category.id}`)}
                className="min-h-[44px] px-1 hover:text-[#0B1F3A] cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
              >
                {category.name[language]}
              </button>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="font-tech font-medium text-[#0B1F3A]">{product.reference}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left: Product Gallery + Specs Table on PC */}
          <div className="lg:col-span-6 space-y-5">
            <div className="group relative aspect-[3/4] sm:aspect-[4/3] bg-white border border-[#E2E6EC] rounded-[20px] overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => mainImageUrl && setZoomOpen(true)}
                aria-label={language === 'fr' ? 'Agrandir l’image du produit' : 'تكبير صورة المنتج'}
                className="w-full h-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B1F3A]"
              >
                <ProductImage
                  src={mainImageUrl}
                  alt={product.name[language]}
                  schematic={product.schematic}
                  focusClass={product.imageFocus}
                  fit="contain"
                />
              </button>
              {mainImageUrl && (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={language === 'fr' ? 'Agrandir l’image' : 'تكبير الصورة'}
                  className="absolute bottom-4 end-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white/95 hover:bg-white border border-[#E2E6EC] rounded-xl text-[#0B1F3A] shadow-xs transition-opacity opacity-95 group-hover:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    aria-label={`${product.name[language]} ${idx + 1}`}
                    className={`aspect-square rounded-xl overflow-hidden border-2 bg-white cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] ${
                      mainImageUrl === imgUrl
                        ? 'border-[#D4A017] ring-2 ring-[#D4A017]/25'
                        : 'border-[#E2E6EC] hover:border-[#0B1F3A]'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name[language]} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            {product.specs.length > 0 && (
              <div className="hidden lg:block bg-white border border-[#E2E6EC] rounded-2xl p-6 space-y-3">
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  {t.productDetail.specsTitle}
                </h2>
                <div className="border border-[#E2E6EC] rounded-2xl overflow-hidden">
                  <table className="w-full text-sm text-start">
                    <tbody className="divide-y divide-[#E2E6EC]">
                      {product.specs.map((spec, idx) => (
                        <tr key={`${spec.label.fr}-${idx}`} className="bg-white odd:bg-[#F5F6F8]">
                          <th className="py-3 px-4 font-semibold text-[#0B1F3A] text-start w-2/5">
                            {spec.label[language]}
                          </th>
                          <td className="py-3 px-4 text-[#334155] tabular-nums">
                            {spec.value[language]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E2E6EC] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-tech font-semibold text-[#0B1F3A] bg-[#F5F6F8] border border-[#E2E6EC] px-2.5 py-1 rounded-md">
                  {t.productDetail.referenceLabel}: {product.reference}
                </span>
                {brand && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0B1F3A]">
                      {brand.name[language]}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    isOutOfStock ? 'text-red-700' : 'text-emerald-700'
                  }`}
                >
                  {availabilityText}
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[38px] font-bold text-[#0B1F3A] leading-[1.15] text-balance">
                {product.name[language]}
              </h1>

              {companySettings.showPrices && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="text-[30px] sm:text-[36px] font-bold text-[#0B1F3A] tabular-nums leading-none" dir="ltr">
                    {effectivePrice.toFixed(2)} {currency}
                  </span>
                  {crossedPrice !== null && (
                    <span className="text-lg line-through text-[#475569] tabular-nums" dir="ltr">
                      {crossedPrice.toFixed(2)} {currency}
                    </span>
                  )}
                  {discountPercent !== null && discountPercent > 0 && (
                    <span
                      className="px-2.5 py-1 text-xs font-bold text-[#0B1F3A] bg-[#D4A017] rounded-lg tabular-nums"
                      dir="ltr"
                    >
                      -{discountPercent}%
                    </span>
                  )}
                  <span className="text-sm text-[#475569]">
                    / {product.priceUnit[language]} · {t.products.priceLabel}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleCodOrder}
                disabled={isOutOfStock || codOrderSaving}
                className={`w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold rounded-xl shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] ${isOutOfStock ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'text-[#0B1F3A] bg-[#D4A017] hover:bg-[#be8e12] cursor-pointer'}`}
              >
                <ShoppingCart className="w-4 h-4 shrink-0" />
                <span>
                  {codOrderSaving
                    ? language === 'fr'
                      ? 'Enregistrement…'
                      : 'كيتسجل الطلب…'
                    : language === 'fr'
                    ? 'Commander maintenant'
                    : 'اطلب الآن'}
                </span>
              </button>
              {codOrderError && (
                <p role="alert" className="-mt-2 text-sm font-medium text-red-700">
                  {codOrderError}
                </p>
              )}

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {product.detailedDescription[language]}
              </p>

              {product.variants.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-[#E2E6EC]">
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    {t.productDetail.variantsTitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-[10px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] ${
                          activeVariant === variant
                            ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                            : 'bg-[#F5F6F8] text-[#0B1F3A] border-[#E2E6EC] hover:border-[#0B1F3A]'
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#E2E6EC] space-y-3.5">
                {companySettings.enableQuoteCart && (
                  <>
                    <div className="flex items-center gap-4">
                      <label className="text-xs font-semibold text-[#0B1F3A]" htmlFor="pdp-qty">
                        {t.quoteDrawer.qtyLabel}
                      </label>
                      <div className="inline-flex items-center bg-[#F5F6F8] border border-[#E2E6EC] rounded-[11px]">
                        <button
                          type="button"
                          onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0B1F3A] hover:bg-slate-200/70 rounded-s-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                          aria-label={language === 'fr' ? 'Diminuer la quantité' : 'إنقاص الكمية'}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          id="pdp-qty"
                          type="number"
                          min={1}
                          max={10000}
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(Math.max(1, Math.min(10000, parseInt(e.target.value, 10) || 1)))
                          }
                          className="w-16 min-h-[44px] text-center text-sm font-bold tabular-nums bg-white text-[#0B1F3A] border-x border-[#E2E6EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                        />
                        <button
                          type="button"
                          onClick={() => setQuantity((prev) => Math.min(10000, prev + 1))}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0B1F3A] hover:bg-slate-200/70 rounded-e-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                          aria-label={language === 'fr' ? 'Augmenter la quantité' : 'زيادة الكمية'}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={handleAddToQuote}
                      className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold border-2 rounded-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] ${
                        isOutOfStock
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                          : 'text-[#0B1F3A] border-[#0B1F3A] bg-white hover:bg-[#0B1F3A]/5 cursor-pointer'
                      }`}
                    >
                      {added ? (
                        <Check className="w-4 h-4 text-[#0B1F3A]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      <span>
                        {added
                          ? t.products.addedFeedback
                          : language === 'fr'
                          ? 'Ajouter au panier'
                          : 'أضف إلى السلة'}
                      </span>
                    </button>
                  </>
                )}

                <a
                    href={buildWhatsAppUrl(whatsappProductMsg, companySettings.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackMetaContact('product_detail_whatsapp')}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132f54] rounded-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4A017]" />
                    <span>{language === 'fr' ? 'Besoin d’un conseil ? WhatsApp' : 'بغيتي نصيحة؟ واتساب'}</span>
                </a>

                <div className="pt-3 border-t border-[#E2E6EC] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-[#334155]">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                    <span>
                      {language === 'fr' ? 'Livraison partout au Maroc' : 'التوصيل لجميع مدن المغرب'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                    <span>
                      {language === 'fr' ? 'Support technique WhatsApp' : 'دعم تقني عبر واتساب'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                    <span>
                      {language === 'fr' ? 'Offres B2B et chantiers' : 'عروض B2B والمقاولات'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {product.specs.length > 0 && (
          <section className="lg:hidden mt-6 bg-white border border-[#E2E6EC] rounded-2xl p-5 space-y-3">
            <h2 className="text-base font-bold text-[#0B1F3A]">
              {t.productDetail.specsTitle}
            </h2>
            <div className="border border-[#E2E6EC] rounded-2xl overflow-hidden">
              <table className="w-full text-sm text-start">
                <tbody className="divide-y divide-[#E2E6EC]">
                  {product.specs.map((spec, idx) => (
                    <tr key={`${spec.label.fr}-${idx}`} className="bg-white odd:bg-[#F5F6F8]">
                      <th className="py-3 px-4 font-semibold text-[#0B1F3A] text-start w-2/5">
                        {spec.label[language]}
                      </th>
                      <td className="py-3 px-4 text-[#334155] tabular-nums">
                        {spec.value[language]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E2E6EC]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-6">
              {t.productDetail.relatedTitle}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onSelectProduct={(nextSlug) => onNavigate(`/products/${nextSlug}`)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky quantity and add-to-cart bar */}
      {companySettings.enableQuoteCart && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-[0_-8px_24px_rgba(11,31,58,0.10)] flex items-center gap-2">
          <div className="flex shrink-0 items-center rounded-lg border border-[#E2E6EC] bg-[#F5F6F8]">
            <button type="button" onClick={() => setQuantity((prev) => Math.max(1, prev - 1))} aria-label={language === 'fr' ? 'Diminuer la quantité' : 'إنقاص الكمية'} className="min-w-10 min-h-11 inline-flex items-center justify-center text-[#0B1F3A]"><Minus className="w-4 h-4" /></button>
            <span className="min-w-8 text-center text-sm font-bold tabular-nums">{quantity}</span>
            <button type="button" onClick={() => setQuantity((prev) => Math.min(10000, prev + 1))} aria-label={language === 'fr' ? 'Augmenter la quantité' : 'زيادة الكمية'} className="min-w-10 min-h-11 inline-flex items-center justify-center text-[#0B1F3A]"><Plus className="w-4 h-4" /></button>
          </div>
          <button type="button" disabled={isOutOfStock} onClick={handleAddToQuote} className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-3 text-xs sm:text-sm font-bold text-white disabled:opacity-50">
            {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{added ? t.products.addedFeedback : language === 'fr' ? 'Ajouter au panier' : 'أضف إلى السلة'}</span>
          </button>
        </div>
      )}
      {zoomOpen && mainImageUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={product.name[language]}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label={language === 'fr' ? 'Fermer' : 'إغلاق'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center absolute top-4 end-4 p-2.5 rounded-full bg-white text-[#0B1F3A] hover:bg-slate-100 shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={mainImageUrl}
            alt={product.name[language]}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] object-contain rounded-[20px] bg-white shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
