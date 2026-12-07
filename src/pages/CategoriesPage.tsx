import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductImage, TechnicalSchematic } from '../components/ProductMedia';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

interface CategoriesPageProps {
  onNavigate: (path: string) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  const { language, isRtl, t } = useLanguage();
  const { categories, products, loading } = useSiteData();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const publishedCategories = categories.filter((c) => c.published);
  const publishedProducts = products.filter((p) => p.published);

  return (
    <div className="bg-white">
      <section className="bg-[#10243A] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#F28C28]">{t.categoriesPage.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {t.categoriesPage.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {t.categoriesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading && publishedCategories.length === 0
            ? [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-64 bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse"
                />
              ))
            : publishedCategories.map((category, idx) => {
            const count = publishedProducts.filter((p) => p.categoryId === category.id).length;
            return (
              <div
                key={category.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-shadow hover:shadow-md"
              >
                <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto bg-[#F4F6F8]">
                  <ProductImage
                    src={category.image}
                    alt={category.name[language]}
                    schematic={category.schematic}
                    focusClass={category.imageFocus}
                  />
                  <div className="absolute top-3 start-3 bg-white/95 border border-slate-200 rounded-md p-1.5 text-[#10243A]">
                    <TechnicalSchematic type={category.schematic} className="w-5 h-5" />
                  </div>
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-tech font-semibold text-[#1769AA]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {count} {t.products.resultsCount}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-[#10243A]">
                      {category.name[language]}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {category.description[language]}
                    </p>

                    {category.subcategories.length > 0 && (
                      <div className="pt-2">
                        <p className="text-xs font-semibold text-[#10243A]/70 mb-1">
                          {t.categoriesPage.subcategoriesLabel}:
                        </p>
                        <p className="text-xs text-slate-600">
                          {category.subcategories.map((sub) => sub[language]).join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/products?category=${category.id}`)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg transition-colors self-start cursor-pointer"
                  >
                    <span>{t.categoriesPage.exploreCategory}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
