import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

export function BrandsPage() {
  const { language, t } = useLanguage();
  const { brands, loading } = useSiteData();
  const [sector, setSector] = useState<'all' | 'fasteners' | 'electrical' | 'lighting'>('all');

  const visibleBrands = brands.filter(
    (b) => b.published && (sector === 'all' || b.sector === sector)
  );

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#10243A] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#F28C28]">{t.brandsPage.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {t.brandsPage.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {t.brandsPage.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="px-4 py-3 bg-[#F4F6F8] border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-700">
          {t.brandsPage.placeholderNotice}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: t.brandsPage.allSectors },
              { id: 'fasteners', label: t.brandsPage.fastenersSector },
              { id: 'electrical', label: t.brandsPage.electricalSector },
              { id: 'lighting', label: t.brandsPage.lightingSector },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSector(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                sector === tab.id
                  ? 'bg-[#10243A] text-white border-[#10243A]'
                  : 'bg-white text-[#10243A] border-slate-200 hover:bg-[#F4F6F8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && brands.length === 0
            ? [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-48 bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse"
                />
              ))
            : visibleBrands.map((brand) => (
            <div
              key={brand.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="h-24 bg-[#F4F6F8] border border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center px-4 text-center overflow-hidden">
                  {brand.logoUrl ? (
                    <img
                      src={brand.logoUrl}
                      alt={brand.name[language]}
                      className="max-h-16 w-auto object-contain"
                    />
                  ) : (
                    <>
                      <span className="font-tech text-xs font-semibold text-[#1769AA]">
                        {brand.code}
                      </span>
                      <span className="text-xs text-slate-500 mt-1">
                        {brand.statusLabel[language]}
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-base font-bold text-[#10243A]">
                    {brand.name[language]}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {brand.description[language]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
