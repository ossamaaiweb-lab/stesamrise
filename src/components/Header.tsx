import { Menu, MessageCircle, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';

export type NavPath =
  | '/'
  | '/home'
  | '/about'
  | '/products'
  | '/categories'
  | '/brands'
  | '/contact';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function BrandLogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="w-7 h-7 shrink-0"
      aria-hidden="true"
    >
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        fill="#10243A"
      />
      <path
        d="M17.5 8L11.5 17H16L14.5 24L20.5 15H16L17.5 8Z"
        fill="#F28C28"
      />
    </svg>
  );
}

export function CompanyLogo({ className = 'h-10 sm:h-11 w-auto' }: { className?: string }) {
  const { language } = useLanguage();
  const { companySettings } = useSiteData();
  const [imgError, setImgError] = useState(false);

  const companyName =
    language === 'fr' ? companySettings.companyNameFr : companySettings.companyNameAr;
  const logoUrl = companySettings.logoUrl || BRAND_CONFIG.logoUrl;

  if (imgError || !logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 text-[#10243A] whitespace-nowrap shrink-0">
        <BrandLogoMark />
        <span className="text-base sm:text-lg font-bold tracking-tight">
          {companyName}
        </span>
      </span>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={companyName}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} object-contain mix-blend-multiply select-none`}
    />
  );
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const { totalCount, openDrawer } = useQuote();
  const { companySettings, getContentBlock } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = getContentBlock('footer_nav');
  const navLabelFor = (id: string, fallback: string) => {
    const found = navContent?.items?.find((i) => i.id === id);
    if (!found) return fallback;
    return (language === 'fr' ? found.titleFr : found.titleAr) || fallback;
  };

  const navItems: Array<{ label: string; path: NavPath; match: (p: string) => boolean }> = [
    { label: navLabelFor('home', t.nav.home), path: '/home', match: (p) => p === '/home' },
    { label: navLabelFor('about', t.nav.about), path: '/about', match: (p) => p === '/about' },
    {
      label: navLabelFor('products', t.nav.products),
      path: '/products',
      match: (p) => p === '/' || p === '/products' || p.startsWith('/products/'),
    },
    {
      label: navLabelFor('categories', t.nav.categories),
      path: '/categories',
      match: (p) => p === '/categories',
    },
    { label: navLabelFor('brands', t.nav.brands), path: '/brands', match: (p) => p === '/brands' },
    { label: navLabelFor('contact', t.nav.contact), path: '/contact', match: (p) => p === '/contact' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const companyName =
    language === 'fr' ? companySettings.companyNameFr : companySettings.companyNameAr;
  const whatsappHref = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappPrefill[language],
    companySettings.whatsapp
  );

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E2E6EC]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label={companyName}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] rounded-md"
        >
          <CompanyLogo className="h-9 sm:h-11 w-auto max-w-[175px] sm:max-w-[210px]" />
        </a>

        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334155]"
          aria-label="Navigation principale"
        >
          {navItems.map((item) => {
            const active = item.match(currentPath);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] rounded ${
                  active ? 'text-[#0B1F3A] font-semibold' : ''
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D4A017] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center p-0.5 bg-[#F4F6F8] border border-slate-200 rounded-lg shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'fr'
                  ? 'bg-[#10243A] text-white'
                  : 'text-[#10243A]/70 hover:text-[#10243A]'
              }`}
              aria-pressed={language === 'fr'}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'ar'
                  ? 'bg-[#10243A] text-white'
                  : 'text-[#10243A]/70 hover:text-[#10243A]'
              }`}
              aria-pressed={language === 'ar'}
            >
              AR
            </button>
          </div>

          {companySettings.enableQuoteCart && (
            <button
              type="button"
              onClick={openDrawer}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132f54] rounded-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              aria-label={`${t.nav.quoteList} (${totalCount})`}
            >
              <ShoppingCart className="w-4 h-4 text-[#D4A017]" />
              <span className="hidden sm:inline">
                {t.nav.quoteList} ({totalCount})
              </span>
              <span className="sm:hidden tabular-nums">{totalCount}</span>
            </button>
          )}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0B1F3A] bg-[#D4A017] hover:bg-[#be8e12] rounded-[11px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.nav.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[11px] border border-[#E2E6EC] text-[#0B1F3A] hover:bg-[#F5F6F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-[1600px] mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const active = item.match(currentPath);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#F4F6F8] text-[#1769AA] font-semibold'
                      : 'text-[#10243A] hover:bg-[#F4F6F8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 flex items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1769AA] rounded-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
