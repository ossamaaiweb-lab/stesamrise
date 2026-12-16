import { ArrowLeft, ArrowRight, Check, Plus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProductPriceDisplay } from '../lib/priceDisplay';
import { Product } from '../shared/catalogTypes';
import { ProductImage } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (slug: string) => void;
}

export function ProductCard({ product, onSelectProduct }: ProductCardProps) {
  const { language, isRtl, t } = useLanguage();
  const { addItem, openDrawer } = useQuote();
  const { companySettings, categories } = useSiteData();
  const [justAdded, setJustAdded] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const currency = companySettings.currency || t.products.currency;
  const { activePrice, crossedPrice } = resolveProductPriceDisplay(product);
  const isOutOfStock = product.availabilityStatus === 'out_of_stock';
  const isOnOrder = product.availabilityStatus === 'on_order';

  const category = categories.find((c) => c.id === product.categoryId);
  const categoryLabel = category ? category.name[language] : product.reference;

  const discountPct =
    crossedPrice !== null && crossedPrice > activePrice
      ? Math.round(((crossedPrice - activePrice) / crossedPrice) * 100)
      : null;

  const formatPrice = (val: number) =>
    Number.isInteger(val) ? String(val) : val.toFixed(2);

  const handleDirectAdd = () => {
    addItem(
      {
        ...product,
        priceMad: activePrice,
      },
      product.variants[0] || 'Standard',
      1
    );
    setJustAdded(true);
    openDrawer();
    setTimeout(() => setJustAdded(false), 2400);
  };

  return (
    <article className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D4A017]/50">
      <a
        href={`/products/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectProduct(product.slug);
        }}
        className="relative aspect-[3/4] bg-[#F7F6F2] overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B1F3A]"
      >
        <ProductImage
          src={product.image}
          alt={product.name[language]}
          schematic={product.schematic}
          focusClass={product.imageFocus}
          fit="contain"
          className="transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top-start badge: Out of stock / Promo % / Featured */}
        {isOutOfStock ? (
          <span className="absolute top-2.5 sm:top-3.5 start-2.5 sm:start-3.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-red-700/95 text-white shadow-xs">
            {language === 'fr' ? 'Rupture' : 'نفد المخزون'}
          </span>
        ) : discountPct !== null && discountPct >= 5 ? (
          <span
            className="absolute top-2.5 sm:top-3.5 start-2.5 sm:start-3.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-[#D4A017] text-[#0B1F3A] shadow-xs"
            dir="ltr"
          >
            -{discountPct}%
          </span>
        ) : product.featured ? (
          <span className="absolute top-2.5 sm:top-3.5 start-2.5 sm:start-3.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-[#0B1F3A]/95 text-white shadow-xs">
            {language === 'fr' ? 'Sélection' : 'مختار'}
          </span>
        ) : null}

        {/* Top-end stock pill (desktop) */}
        {!isOutOfStock && (
          <span className="hidden sm:inline-flex items-center gap-1.5 absolute top-3.5 end-3.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 backdrop-blur-xs text-emerald-700 shadow-xs">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isOnOrder ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            />
            <span>
              {isOnOrder
                ? language === 'fr'
                  ? 'Sur commande'
                  : 'حسب الطلب'
                : language === 'fr'
                ? 'En stock'
                : 'متوفر'}
            </span>
          </span>
        )}

        {/* Hover quick-view bar (desktop) */}
        <div className="hidden sm:block absolute inset-x-3.5 bottom-3.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
          <div className="w-full py-2.5 px-3 rounded-xl bg-white/95 backdrop-blur-sm text-xs font-semibold text-[#0B1F3A] shadow-md flex items-center justify-center gap-1.5">
            <span>{t.products.viewDetails}</span>
            <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </div>
      </a>

      <div className="p-3 sm:p-5 flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1 sm:mb-1.5 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#9A7220] truncate">
            {categoryLabel}
          </span>
          <span className="hidden sm:inline font-tech text-[11px] text-slate-400 shrink-0">
            {product.reference}
          </span>
        </div>

        <h3 className="font-heading text-[13px] sm:text-[17px] font-bold text-[#0B1F3A] leading-snug line-clamp-2 min-h-[2.3rem] sm:min-h-[2.85rem] mb-2 sm:mb-3 min-w-0">
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct(product.slug);
            }}
            className="hover:text-[#9A7220] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
          >
            {product.name[language]}
          </a>
        </h3>

        <div className="mt-auto pt-2.5 sm:pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3">
          {companySettings.showPrices ? (
            <div className="min-w-0" dir="ltr">
              {crossedPrice !== null && (
                <p className="text-[10px] sm:text-xs text-slate-400 line-through tabular-nums leading-tight">
                  {formatPrice(crossedPrice)} {currency}
                </p>
              )}
              <p className="text-base sm:text-xl font-extrabold text-[#0B1F3A] tabular-nums tracking-tight leading-none">
                {formatPrice(activePrice)}{' '}
                <span className="text-[11px] sm:text-xs font-semibold text-slate-500">
                  {currency}
                </span>
              </p>
            </div>
          ) : (
            <div />
          )}

          {companySettings.enableQuoteCart ? (
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => (justAdded ? openDrawer() : handleDirectAdd())}
              className={`w-full sm:w-auto min-h-[38px] sm:min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2 ${
                isOutOfStock
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                  : 'bg-[#0B1F3A] hover:bg-[#D4A017] hover:text-[#0B1F3A] text-white cursor-pointer'
              }`}
            >
              {isOutOfStock ? (
                <span>{language === 'fr' ? 'Indisponible' : 'غير متوفر'}</span>
              ) : justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'fr' ? 'Ajouté' : 'أُضيف'}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 sm:hidden" aria-hidden="true" />
                  <ShoppingCart className="w-3.5 h-3.5 hidden sm:inline" aria-hidden="true" />
                  <span>{language === 'fr' ? 'Ajouter' : 'أضف'}</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectProduct(product.slug)}
              className="w-full sm:w-auto min-h-[38px] sm:min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-[#0B1F3A] bg-slate-100 hover:bg-[#0B1F3A] hover:text-white rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.products.viewDetails}</span>
              <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
