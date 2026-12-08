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
import { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductImage, TechnicalSchematic } from '../components/ProductMedia';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { trackMetaViewContent } from '../lib/metaPixel';
import { resolveProductPriceDisplay } from '../lib/priceDisplay';
import { buildWhatsAppUrl } from '../shared/brandConfig';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProductDetailPage({ slug, onNavigate }: ProductDetailPageProps) {
  const { language, isRtl, t } = useLanguage();
  const { addItem, openDrawer } = useQuote();
  const { products, categories, brands, companySettings, loading } = useSiteData();

  const product = products.find((p) => p.slug === slug && p.published);

  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setSelectedVariant(product?.variants[0] || '');
    setActiveImage(product?.image || product?.galleryImages?.[0] || '');
    setQuantity(1);
    setAdded(false);
    setZoomOpen(false);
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
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-square bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-[#F4F6F8] rounded-lg animate-pulse" />
            <div className="h-4 w-1/3 bg-[#F4F6F8] rounded animate-pulse" />
            <div className="h-32 bg-[#F4F6F8] rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#10243A]">{t.productDetail.notFoundTitle}</h1>
        <p className="text-sm text-slate-600">{t.productDetail.notFoundBody}</p>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1769AA] rounded-lg cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.productDetail.backToCatalog}</span>
        </button>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const brand = brands.find((b) => b.id === product.brandId);
  const explicitRelated = products.filter(
    (p) => p.published && p.id !== product.id && product.relatedIds.includes(p.id)
  );
  const relatedProducts =
    explicitRelated.length > 0
      ? explicitRelated
      : products
          .filter((p) => p.published && p.id !== product.id && p.categoryId === product.categoryId)
          .slice(0, 3);
  const activeVariant = selectedVariant || product.variants[0] || 'Standard';
  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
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

  const whatsappProductMsg =
    language === 'fr'
      ? `Bonjour, je souhaite obtenir un devis / des informations pour le produit : ${product.name.fr} (Réf: ${product.reference}, Variante: ${activeVariant}).`
      : `السلام عليكم، أود الحصول على عرض سعر ومعلومات حول المنتج: ${product.name.ar} (المرجع: ${product.reference}، الخيار: ${activeVariant}).`;

  const handleAddToQuote = () => {
    addItem({ ...product, priceMad: effectivePrice }, activeVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleQuickQuote = () => {
    addItem({ ...product, priceMad: effectivePrice }, activeVariant, quantity);
    openDrawer();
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
    <div className="bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1769AA] hover:text-[#10243A] cursor-pointer"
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
                className="hover:text-[#10243A] cursor-pointer"
              >
                {category.name[language]}
              </button>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="font-tech text-[#10243A]">{product.reference}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div
              onClick={() => mainImageUrl && setZoomOpen(true)}
              className="group relative aspect-[4/3] bg-[#F4F6F8] border border-slate-200 rounded-xl overflow-hidden cursor-zoom-in"
            >
              <ProductImage
                src={mainImageUrl}
                alt={product.name[language]}
                schematic={product.schematic}
                focusClass={product.imageFocus}
              />
              <div className="absolute top-4 start-4 bg-white/95 border border-slate-200 rounded-lg p-2.5 text-[#10243A]">
                <TechnicalSchematic type={product.schematic} className="w-7 h-7" />
              </div>
              {mainImageUrl && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomOpen(true);
                  }}
                  aria-label={language === 'fr' ? 'Agrandir l’image' : 'تكبير الصورة'}
                  className="absolute bottom-4 end-4 bg-white/95 hover:bg-white border border-slate-200 rounded-lg p-2 text-[#10243A] shadow-xs transition-opacity opacity-90 group-hover:opacity-100 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 bg-[#F4F6F8] cursor-pointer transition-all ${
                      mainImageUrl === imgUrl
                        ? 'border-[#F28C28]'
                        : 'border-slate-200 hover:border-[#1769AA]'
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
          </div>

          {/* Right: Contiguous Purchase / Quote Module */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-tech font-semibold text-[#1769AA]">
                  {t.productDetail.referenceLabel}: {product.reference}
                </span>
                {brand && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#10243A]">
                      {brand.name[language]}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    product.availabilityStatus === 'out_of_stock'
                      ? 'text-red-600'
                      : 'text-emerald-700'
                  }`}
                >
                  {availabilityText}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#10243A] leading-tight text-balance">
                {product.name[language]}
              </h1>

              {companySettings.showPrices && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {crossedPrice !== null && (
                    <span className="text-base line-through text-slate-400 tabular-nums" dir="ltr">
                      {crossedPrice.toFixed(2)} {currency}
                    </span>
                  )}
                  <span className="text-2xl font-bold text-[#10243A] tabular-nums" dir="ltr">
                    {effectivePrice.toFixed(2)} {currency}
                  </span>
                  {discountPercent !== null && discountPercent > 0 && (
                    <span
                      className="px-2 py-0.5 text-xs font-bold text-white bg-[#F28C28] rounded-md tabular-nums"
                      dir="ltr"
                    >
                      -{discountPercent}%
                    </span>
                  )}
                  <span className="text-sm text-slate-500">
                    / {product.priceUnit[language]} · {t.products.priceLabel}
                  </span>
                </div>
              )}

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.detailedDescription[language]}
              </p>
            </div>

            {product.variants.length > 0 && (
              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#10243A]">
                  {t.productDetail.variantsTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        activeVariant === variant
                          ? 'bg-[#10243A] text-white border-[#10243A]'
                          : 'bg-[#F4F6F8] text-[#10243A] border-slate-200 hover:border-[#1769AA]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 bg-[#F4F6F8] border border-slate-200 rounded-xl space-y-4">
              {companySettings.enableQuoteCart && (
                <>
                  <div className="flex items-center gap-4">
                    <label className="text-xs font-semibold text-[#10243A]" htmlFor="pdp-qty">
                      {t.quoteDrawer.qtyLabel}
                    </label>
                    <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        className="p-2.5 text-[#10243A] hover:bg-slate-100 rounded-s-lg cursor-pointer"
                        aria-label="-"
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
                        className="w-16 py-2 text-center text-sm font-bold tabular-nums bg-white text-[#10243A] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => Math.min(10000, prev + 1))}
                        className="p-2.5 text-[#10243A] hover:bg-slate-100 rounded-e-lg cursor-pointer"
                        aria-label="+"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      disabled={product.availabilityStatus === 'out_of_stock'}
                      onClick={handleQuickQuote}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors ${
                        product.availabilityStatus === 'out_of_stock'
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          : 'text-white bg-[#F28C28] hover:bg-[#d97719] cursor-pointer'
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>
                        {product.availabilityStatus === 'out_of_stock'
                          ? language === 'fr'
                            ? 'Rupture de stock'
                            : 'نفد المخزون'
                          : t.productDetail.quickQuoteBtn}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={product.availabilityStatus === 'out_of_stock'}
                      onClick={handleAddToQuote}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold border border-slate-200 rounded-lg transition-colors ${
                        product.availabilityStatus === 'out_of_stock'
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'text-[#10243A] bg-white hover:bg-slate-100 cursor-pointer'
                      }`}
                    >
                      {added ? (
                        <Check className="w-4 h-4 text-[#1769AA]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      <span>
                        {added ? t.products.addedFeedback : t.productDetail.addToQuoteBtn}
                      </span>
                    </button>
                  </div>
                </>
              )}

              <a
                href={buildWhatsAppUrl(whatsappProductMsg, companySettings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.productDetail.whatsappBtn}</span>
              </a>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] font-medium text-slate-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#1769AA] shrink-0" />
                  <span>
                    {language === 'fr' ? 'Livraison partout au Maroc' : 'التوصيل لجميع مدن المغرب'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#1769AA] shrink-0" />
                  <span>
                    {language === 'fr' ? 'Support technique WhatsApp' : 'دعم تقني عبر واتساب'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#1769AA] shrink-0" />
                  <span>
                    {language === 'fr' ? 'Offres spéciales B2B & Chantiers' : 'عروض خاصة للشركات والمقاولات'}
                  </span>
                </div>
              </div>
            </div>

            {product.specs.length > 0 && (
              <div className="space-y-3 pt-2">
                <h2 className="text-sm font-bold text-[#10243A]">
                  {t.productDetail.specsTitle}
                </h2>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-sm text-start">
                    <tbody className="divide-y divide-slate-200">
                      {product.specs.map((spec, idx) => (
                        <tr key={`${spec.label.fr}-${idx}`} className="bg-white odd:bg-[#F4F6F8]/60">
                          <th className="py-3 px-4 font-semibold text-[#10243A] text-start w-2/5">
                            {spec.label[language]}
                          </th>
                          <td className="py-3 px-4 text-slate-600 tabular-nums">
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
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-[#10243A] mb-6">
              {t.productDetail.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onSelectProduct={(s) => onNavigate(`/products/${s}`)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {zoomOpen && mainImageUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#10243A]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={product.name[language]}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label={language === 'fr' ? 'Fermer' : 'إغلاق'}
            className="absolute top-4 end-4 p-2.5 rounded-full bg-white text-[#10243A] hover:bg-slate-100 shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={mainImageUrl}
            alt={product.name[language]}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] object-contain rounded-xl bg-white shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
