import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  Headset,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { ProductImage, TechnicalSchematic } from '../components/ProductMedia';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';
import { ABOUT_WAREHOUSE_IMAGE, HERO_IMAGE } from '../shared/catalogData';
import { HomepageSectionConfig } from '../shared/catalogTypes';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { language, isRtl, t } = useLanguage();
  const { openDrawer } = useQuote();
  const {
    categories,
    products,
    homepageSections,
    companySettings,
    loading,
    getContentBlock,
  } = useSiteData();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const whyIcons = [ShieldCheck, Layers, BadgePercent, Headset];
  const whatsappHref = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappPrefill[language],
    companySettings.whatsapp
  );

  const publishedCategories = categories.filter((c) => c.published);
  const publishedProducts = products.filter((p) => p.published);
  const servicesBlock = getContentBlock('services');

  const orderedSections = [...homepageSections]
    .filter((sec) => sec.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const renderSection = (sec: HomepageSectionConfig) => {
    const eyebrow = (language === 'fr' ? sec.eyebrowFr : sec.eyebrowAr) || '';
    const title = (language === 'fr' ? sec.titleFr : sec.titleAr) || '';
    const subtitle = (language === 'fr' ? sec.subtitleFr : sec.subtitleAr) || '';
    const body = (language === 'fr' ? sec.bodyFr : sec.bodyAr) || '';
    const btn1Label =
      (language === 'fr' ? sec.primaryBtnLabelFr : sec.primaryBtnLabelAr) || '';
    const btn1Link = sec.primaryBtnLink || '/products';
    const btn2Label =
      (language === 'fr' ? sec.secondaryBtnLabelFr : sec.secondaryBtnLabelAr) || '';
    const btn2Link = sec.secondaryBtnLink || '/contact';

    switch (sec.sectionKey) {
      case 'hero':
        return (
          <section key={sec.id} className="relative bg-[#10243A] text-white overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={sec.bgImage || HERO_IMAGE}
                alt={title || t.hero.headline}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                className={`absolute inset-0 ${
                  isRtl
                    ? 'bg-gradient-to-l from-[#10243A]/95 via-[#10243A]/85 to-[#10243A]/45'
                    : 'bg-gradient-to-r from-[#10243A]/95 via-[#10243A]/85 to-[#10243A]/45'
                }`}
              />
            </div>

            <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl space-y-6"
              >
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F28C28]">
                  {eyebrow || t.hero.kicker}
                </p>

                <h1 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.15] tracking-tight text-white text-balance">
                  {title || t.hero.headline}
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {subtitle || t.hero.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(btn1Link)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{btn1Label || t.hero.ctaPrimary}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>

                  {companySettings.enableQuoteCart && (
                    <button
                      type="button"
                      onClick={() =>
                        btn2Link && btn2Link !== '#quote' && btn2Link.startsWith('/')
                          ? onNavigate(btn2Link)
                          : openDrawer()
                      }
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg backdrop-blur-xs transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{btn2Label || t.hero.ctaSecondary}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </div>

            <div className="relative bg-[#10243A]/90 border-t border-white/10">
              <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {t.hero.highlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'categories': {
        const selectedIds = sec.featuredCategoryIds || [];
        const shownCats =
          selectedIds.length > 0
            ? publishedCategories.filter((c) => selectedIds.includes(c.id))
            : publishedCategories.slice(0, 8);
        return (
          <section key={sec.id} className="py-16 lg:py-20 bg-white">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-semibold text-[#1769AA]">
                    {eyebrow || t.home.categoriesEyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] tracking-tight text-balance">
                    {title || t.home.categoriesTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {subtitle || t.home.categoriesSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/categories')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769AA] hover:text-[#10243A] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
                >
                  <span>{t.nav.categories}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading && publishedCategories.length === 0
                  ? [1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        className="h-72 bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse"
                      />
                    ))
                  : shownCats.map((category) => (
                  <div
                    key={category.id}
                    className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300"
                  >
                    <div className="relative aspect-[4/3] bg-[#F4F6F8] overflow-hidden">
                      <ProductImage
                        src={category.image}
                        alt={category.name[language]}
                        schematic={category.schematic}
                        focusClass={category.imageFocus}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 start-3 bg-white/95 border border-slate-200 rounded-md p-1.5 text-[#10243A]">
                        <TechnicalSchematic type={category.schematic} className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-base font-bold text-[#10243A] mb-1.5">
                        {category.name[language]}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                        {category.description[language]}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/products?category=${category.id}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:text-[#F28C28] transition-colors self-start cursor-pointer"
                      >
                        <span>{t.home.discoverMore}</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'why_us': {
        const whyItems =
          servicesBlock?.items && servicesBlock.items.length > 0
            ? servicesBlock.items.map((item) => ({
                title: language === 'fr' ? item.titleFr : item.titleAr,
                description: language === 'fr' ? item.descriptionFr : item.descriptionAr,
              }))
            : t.home.whyItems;
        return (
          <section key={sec.id} className="py-16 lg:py-20 bg-[#F4F6F8] border-y border-slate-200">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10 space-y-2">
                <p className="text-xs font-semibold text-[#1769AA]">
                  {eyebrow || t.home.whyEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] tracking-tight text-balance">
                  {title || t.home.whyTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {whyItems.map((item, idx) => {
                  const Icon = whyIcons[idx % whyIcons.length] || ShieldCheck;
                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] border border-slate-200 flex items-center justify-center text-[#1769AA]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#10243A]">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      }

      case 'featured_products': {
        const selectedProdIds = sec.featuredProductIds || [];
        let featured =
          selectedProdIds.length > 0
            ? publishedProducts.filter((p) => selectedProdIds.includes(p.id))
            : publishedProducts.filter((p) => p.featured);
        if (featured.length === 0) {
          featured = publishedProducts.slice(0, 6);
        }

        return (
          <section key={sec.id} className="py-16 lg:py-20 bg-white">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-semibold text-[#1769AA]">
                    {eyebrow || t.home.featuredEyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] tracking-tight text-balance">
                    {title || t.home.featuredTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769AA] hover:text-[#10243A] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
                >
                  <span>{t.home.viewAllProducts}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>

              {(subtitle || t.home.featuredNotice) && (
                <div className="mb-8 px-4 py-3 bg-[#F4F6F8] border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-600">
                  {subtitle || t.home.featuredNotice}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading && publishedProducts.length === 0
                  ? [1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-96 bg-[#F4F6F8] border border-slate-200 rounded-xl animate-pulse"
                      />
                    ))
                  : featured.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={(slug) => onNavigate(`/products/${slug}`)}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'promo_banner':
        return (
          <section key={sec.id} className="bg-[#10243A] text-white py-10 border-y border-white/10">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                {eyebrow && (
                  <p className="text-xs font-semibold text-[#F28C28]">{eyebrow}</p>
                )}
                <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
                {subtitle && <p className="text-sm text-slate-300">{subtitle}</p>}
              </div>
              {btn1Label && (
                <button
                  type="button"
                  onClick={() => onNavigate(btn1Link)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg transition-colors whitespace-nowrap cursor-pointer shrink-0"
                >
                  <span>{btn1Label}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        );

      case 'about_preview':
        return (
          <section key={sec.id} className="py-16 lg:py-20 bg-[#F4F6F8] border-t border-slate-200">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-white min-h-[280px]">
                  <img
                    src={sec.bgImage || ABOUT_WAREHOUSE_IMAGE}
                    alt={title || t.home.aboutTitle}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-8 lg:p-10 flex flex-col justify-center space-y-5">
                  <p className="text-xs font-semibold text-[#1769AA]">
                    {eyebrow || t.home.aboutEyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] leading-tight text-balance">
                    {title || t.home.aboutTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {body || t.home.aboutBody}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(btn1Link || '/about')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>{btn1Label || t.home.aboutCta}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'cta_banner':
        return (
          <section key={sec.id} className="bg-[#1769AA] text-white py-14 lg:py-16">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-balance">
                  {title || t.home.ctaBannerTitle}
                </h2>
                <p className="text-sm sm:text-base text-white/85">
                  {subtitle || t.home.ctaBannerSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(btn1Link || '/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{btn1Label || t.home.ctaContactBtn}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#10243A] bg-white hover:bg-[#F4F6F8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#1769AA]" />
                  <span>{btn2Label || t.home.ctaWhatsappBtn}</span>
                </a>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return <div>{orderedSections.map((sec) => renderSection(sec))}</div>;
}
