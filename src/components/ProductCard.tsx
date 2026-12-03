import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { Product } from '../shared/catalogTypes';
import { ProductImage, TechnicalSchematic } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (slug: string) => void;
}

export function ProductCard({ product, onSelectProduct }: ProductCardProps) {
  const { language, isRtl, t } = useLanguage();
  const { addItem, openDrawer } = useQuote();
  const { companySettings } = useSiteData();
  const [selectingQty, setSelectingQty] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || 'Standard');
  const [justAdded, setJustAdded] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const currency = companySettings.currency || t.products.currency;
  const hasDiscount =
    typeof product.discountPriceMad === 'number' &&
    product.discountPriceMad > 0 &&
    product.discountPriceMad < product.priceMad;
  const activePrice = hasDiscount ? product.discountPriceMad! : product.priceMad;
  const isOutOfStock = product.availabilityStatus === 'out_of_stock';

  const handleConfirmAdd = () => {
    addItem(
      {
        ...product,
        priceMad: activePrice,
      },
      selectedVariant || product.variants[0] || 'Standard',
      Math.max(1, qty)
    );
    setSelectingQty(false);
    setQty(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2400);
  };

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
      <a
        href={`/products/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectProduct(product.slug);
        }}
        className="relative aspect-[4/3] bg-[#F4F6F8] overflow-hidden block"
      >
        <ProductImage
          src={product.image}
          alt={product.name[language]}
          schematic={product.schematic}
          focusClass={product.imageFocus}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 start-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-md p-1.5 text-[#10243A]">
          <TechnicalSchematic type={product.schematic} className="w-5 h-5" />
        </div>
        {companySettings.showPrices && (
          <div
            className="absolute top-3 end-3 bg-[#10243A]/95 backdrop-blur-sm text-white px-2.5 py-1 rounded-md shadow-xs"
            dir="ltr"
          >
            <span className="text-xs font-bold tabular-nums">
              {activePrice.toFixed(2)} {currency}
            </span>
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute bottom-3 start-3 bg-red-600/95 text-white px-2 py-0.5 rounded text-[11px] font-semibold">
            {language === 'fr' ? 'Rupture de stock' : 'نفد المخزون'}
          </div>
        )}
      </a>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-tech font-medium text-[#1769AA] shrink-0">
              {product.reference}
            </span>
            {product.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{t.productDetail.demoTag}</span>
              </>
            )}
          </div>
          {companySettings.showPrices && (
            <span className="font-semibold text-[#10243A] tabular-nums shrink-0" dir="ltr">
              {activePrice.toFixed(2)} {currency}
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-[#10243A] leading-snug mb-1">
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct(product.slug);
            }}
            className="hover:text-[#1769AA] transition-colors"
          >
            {product.name[language]}
          </a>
        </h3>

        {companySettings.showPrices && (
          <p className="text-xs font-medium text-[#1769AA] mb-2">
            {t.products.priceLabel}:{' '}
            {hasDiscount && (
              <span className="line-through text-slate-400 me-1.5 tabular-nums" dir="ltr">
                {product.priceMad.toFixed(2)}
              </span>
            )}
            <span className="font-bold text-[#10243A] tabular-nums" dir="ltr">
              {activePrice.toFixed(2)} {currency}
            </span>{' '}
            <span className="text-slate-500">/ {product.priceUnit[language]}</span>
          </p>
        )}

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">
          {product.shortDescription[language]}
        </p>

        {selectingQty && companySettings.enableQuoteCart ? (
          <div className="pt-3 border-t border-slate-200 space-y-3 bg-[#F4F6F8] -mx-5 -mb-5 p-4 mt-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#10243A]">
                {language === 'fr' ? 'Choisir la quantité' : 'اختر الكمية المطلوبة'}
              </span>
              <button
                type="button"
                onClick={() => setSelectingQty(false)}
                aria-label={t.quoteDrawer.close}
                className="p-1 text-slate-400 hover:text-[#10243A] rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {product.variants.length > 1 && (
              <select
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-[#10243A] focus:outline-none focus:border-[#1769AA]"
              >
                {product.variants.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            )}

            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="p-2 text-[#10243A] hover:bg-slate-100 rounded-s-lg cursor-pointer"
                  aria-label="-"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Math.min(10000, parseInt(e.target.value, 10) || 1)))}
                  className="w-14 text-center text-xs font-bold tabular-nums text-[#10243A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.min(10000, prev + 1))}
                  className="p-2 text-[#10243A] hover:bg-slate-100 rounded-e-lg cursor-pointer"
                  aria-label="+"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {companySettings.showPrices && (
                <span className="text-xs font-bold text-[#10243A] tabular-nums" dir="ltr">
                  {(activePrice * qty).toFixed(2)} {currency}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {language === 'fr' ? 'Confirmer l’ajout au panier' : 'تأكيد الإضافة للسلة'}
              </span>
            </button>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
            {companySettings.enableQuoteCart && (
              <button
                type="button"
                onClick={() => {
                  setSelectedVariant(product.variants[0] || 'Standard');
                  setQty(1);
                  setSelectingQty(true);
                }}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  justAdded
                    ? 'bg-[#10243A] text-white'
                    : 'bg-[#F28C28] hover:bg-[#d97719] text-white'
                }`}
              >
                {justAdded ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <ShoppingCart className="w-3.5 h-3.5" />
                )}
                <span>{justAdded ? t.products.addedFeedback : t.products.requestQuote}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => (justAdded ? openDrawer() : onSelectProduct(product.slug))}
              className={`${
                companySettings.enableQuoteCart ? '' : 'flex-1'
              } inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap cursor-pointer`}
            >
              <span>{justAdded ? t.nav.quoteList : t.products.viewDetails}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
