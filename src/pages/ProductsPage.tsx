import { RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { sortProductsForCatalog } from '../shared/productOrdering';

interface ProductsPageProps {
  initialCategory?: string;
  onNavigate: (path: string) => void;
}

export function ProductsPage({ initialCategory = 'all', onNavigate }: ProductsPageProps) {
  const { language, t } = useLanguage();
  const { products, categories, brands, loading } = useSiteData();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [application, setApplication] = useState<'all' | 'industrial' | 'residential'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'name'>('default');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
  }, [initialCategory]);

  const publishedCategories = useMemo(
    () => categories.filter((c) => c.published),
    [categories]
  );

  const publishedBrands = useMemo(
    () => brands.filter((b) => b.published),
    [brands]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (!p.published) return false;
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (selectedBrand !== 'all' && (p.brandId || '') !== selectedBrand) return false;
      if (application !== 'all' && p.application !== application && p.application !== 'both') {
        return false;
      }
      if (q) {
        const match =
          p.reference.toLowerCase().includes(q) ||
          p.name.fr.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.shortDescription.fr.toLowerCase().includes(q) ||
          p.shortDescription.ar.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.priceMad - b.priceMad);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.priceMad - a.priceMad);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name[language].localeCompare(b.name[language]));
    }
    return sortProductsForCatalog(list);
  }, [products, selectedCategory, selectedBrand, application, searchQuery, sortBy, language]);

  const handleReset = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setApplication('all');
    setSortBy('default');
    setSearchQuery('');
    onNavigate('/products');
  };

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#10243A] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#F28C28]">{t.products.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {t.products.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {t.products.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8">
        <div className="px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#0B1F3A]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {language === 'fr' ? 'Paiement à la livraison (COD)' : 'الدفع عند الاستلام'}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4A017]" />
            {language === 'fr' ? 'Livraison rapide partout au Maroc' : 'توصيل سريع لجميع مدن المغرب'}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0B1F3A]" />
            {language === 'fr' ? 'Commande directe sans inscription' : 'طلب مباشر بدون تسجيل'}
          </span>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.products.searchPlaceholder}
                className="w-full ps-10 pe-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
              />
            </div>

            {publishedBrands.length > 0 && (
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] border border-slate-200 rounded-lg"
              >
                <option value="all">
                  {language === 'fr' ? 'Toutes marques' : 'جميع العلامات'}
                </option>
                {publishedBrands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name[language]}
                  </option>
                ))}
              </select>
            )}

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'default' | 'price_asc' | 'price_desc' | 'name')
              }
              className="px-3.5 py-2.5 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] border border-slate-200 rounded-lg"
            >
              <option value="default">{language === 'fr' ? 'Tri par défaut' : 'الترتيب الافتراضي'}</option>
              <option value="price_asc">{language === 'fr' ? 'Prix croissant' : 'السعر: الأقل أولاً'}</option>
              <option value="price_desc">{language === 'fr' ? 'Prix décroissant' : 'السعر: الأعلى أولاً'}</option>
              <option value="name">{language === 'fr' ? 'Nom A–Z' : 'الاسم أ-ي'}</option>
            </select>

            <div className="inline-flex items-center p-1 bg-[#F4F6F8] border border-slate-200 rounded-lg self-start">
              {(
                [
                  { id: 'all', label: t.products.applicationAll },
                  { id: 'industrial', label: t.products.applicationIndustrial },
                  { id: 'residential', label: t.products.applicationResidential },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setApplication(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    application === tab.id
                      ? 'bg-white text-[#10243A] shadow-xs'
                      : 'text-slate-600 hover:text-[#10243A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                onNavigate('/products');
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#10243A] text-white border-[#10243A]'
                  : 'bg-white text-[#10243A] border-slate-200 hover:bg-[#F4F6F8]'
              }`}
            >
              {t.products.allCategories}
            </button>

            {publishedCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  onNavigate(`/products?category=${cat.id}`);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1769AA] text-white border-[#1769AA]'
                    : 'bg-white text-[#10243A] border-slate-200 hover:bg-[#F4F6F8]'
                }`}
              >
                {cat.name[language]}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <p className="tabular-nums font-medium">
              {filteredProducts.length} {t.products.resultsCount}
            </p>
            {(selectedCategory !== 'all' ||
              selectedBrand !== 'all' ||
              application !== 'all' ||
              sortBy !== 'default' ||
              searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1769AA] hover:text-[#10243A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.products.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="h-96 bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#F4F6F8] border border-slate-200 rounded-xl space-y-3">
            <p className="text-lg font-bold text-[#10243A]">{t.products.emptyTitle}</p>
            <p className="text-sm text-slate-600">{t.products.emptySubtitle}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg transition-colors cursor-pointer"
            >
              {t.products.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={(slug) => onNavigate(`/products/${slug}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
