import { ArrowLeft, ArrowRight, Check, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProductPriceDisplay } from '../lib/priceDisplay';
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
  const [justAdded, setJustAdded] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const currency = companySettings.currency || t.products.currency;
  const { activePrice, crossedPrice } = resolveProductPriceDisplay(product);
  const isOutOfStock = product.availabilityStatus === 'out_of_stock';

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
    setTimeout(() => setJustAdded(false), 2400);
  };

  return (
    <article className="group bg-white border border-[#E2E6EC] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#0B1F3A]/30">
      <a
        href={`/products/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectProduct(product.slug);
        }}
        className="relative aspect-[4/3] bg-[#F5F6F8] overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B1F3A]"
      >
        <ProductImage
          src={product.image}
          alt={product.name[language]}
          schematic={product.schematic}
          focusClass={product.imageFocus}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 start-3 bg-white/95 backdrop-blur-sm border border-[#E2E6EC] rounded-lg p-1.5 text-[#0B1F3A]">
          <TechnicalSchematic type={product.schematic} className="w-5 h-5" />
        </div>
        {companySettings.showPrices && (
          <div
            className="absolute top-3 end-3 bg-[#0B1F3A]/95 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1.5"
            dir="ltr"
          >
            {crossedPrice !== null && (
              <span className="text-[11px] line-through text-slate-300 tabular-nums">
                {crossedPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xs font-bold tabular-nums">
              {activePrice.toFixed(2)} {currency}
            </span>
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute bottom-3 start-3 bg-red-700/95 text-white px-2.5 py-0.5 rounded-md text-[11px] font-semibold">
            {language === 'fr' ? 'Rupture de stock' : 'نفد المخزون'}
          </div>
        )}
      </a>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#475569] mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-tech font-semibold text-[#0B1F3A] shrink-0">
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
            <span className="font-semibold text-[#10243A] tabular-nums shrink-0 flex items-center gap-1.5" dir="ltr">
              {crossedPrice !== null && (
                <span className="text-[11px] font-normal line-through text-slate-400">
                  {crossedPrice.toFixed(2)}
                </span>
              )}
              <span>
                {activePrice.toFixed(2)} {currency}
              </span>
            </span>
          )}
        </div>

        <h3 className="font-heading text-base font-bold text-[#0B1F3A] leading-snug mb-1.5">
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct(product.slug);
            }}
            className="hover:text-[#D4A017] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
          >
            {product.name[language]}
          </a>
        </h3>

        {companySettings.showPrices && (
          <p className="text-xs font-medium text-[#475569] mb-2">
            {t.products.priceLabel}:{' '}
            {crossedPrice !== null && (
              <span className="line-through text-[#475569] me-1.5 tabular-nums" dir="ltr">
                {crossedPrice.toFixed(2)}
              </span>
            )}
            <span className="font-bold text-[#0B1F3A] tabular-nums" dir="ltr">
              {activePrice.toFixed(2)} {currency}
            </span>{' '}
            <span className="text-[#475569]">/ {product.priceUnit[language]}</span>
          </p>
        )}

        <p className="text-sm text-[#334155] leading-relaxed line-clamp-2 mb-4 flex-1">
          {product.shortDescription[language]}
        </p>

        <div className="pt-4 border-t border-[#E2E6EC] flex items-center gap-2">
          {companySettings.enableQuoteCart && (
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleDirectAdd}
              className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-[11px] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2 ${
                isOutOfStock
                  ? 'bg-slate-200 text-slate-600 cursor-not-allowed'
                  : justAdded
                  ? 'bg-[#0B1F3A] text-white cursor-pointer'
                  : 'bg-[#D4A017] hover:bg-[#c29114] text-[#0B1F3A] cursor-pointer'
              }`}
            >
              {isOutOfStock ? (
                <span>{language === 'fr' ? 'Rupture de stock' : 'نفد المخزون'}</span>
              ) : (
                <>
                  {justAdded ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{justAdded ? t.products.addedFeedback : t.products.requestQuote}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => (justAdded ? openDrawer() : onSelectProduct(product.slug))}
            className={`${
              companySettings.enableQuoteCart ? '' : 'flex-1'
            } min-h-[44px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-[#F5F6F8] border border-[#0B1F3A] rounded-[11px] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2`}
          >
            <span>{justAdded ? t.nav.quoteList : t.products.viewDetails}</span>
            <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
