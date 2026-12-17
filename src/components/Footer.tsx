import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';
import { CompanyLogo } from './Header';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { language, t } = useLanguage();
  const { categories, companySettings, loading, getContentBlock } = useSiteData();

  const companyName =
    language === 'fr' ? companySettings.companyNameFr : companySettings.companyNameAr;
  const descriptor =
    language === 'fr' ? companySettings.shortDescriptorFr : companySettings.shortDescriptorAr;
  const fullAddress =
    language === 'fr'
      ? `${companySettings.addressFr}, ${companySettings.cityFr}, ${companySettings.countryFr}`
      : `${companySettings.addressAr}، ${companySettings.cityAr}، ${companySettings.countryAr}`;

  const footerContent = getContentBlock('footer_nav');
  const navLabelFor = (id: string, fallback: string) => {
    const found = footerContent?.items?.find((i) => i.id === id);
    if (!found) return fallback;
    return (language === 'fr' ? found.titleFr : found.titleAr) || fallback;
  };

  const copyrightNote =
    (language === 'fr' ? footerContent?.bodyFr : footerContent?.bodyAr) || t.footer.copyright;
  const footerSubNote =
    (language === 'fr' ? footerContent?.titleFr : footerContent?.titleAr) || t.footer.demoNote;

  const whatsappHref = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappPrefill[language],
    companySettings.whatsapp
  );

  const socialItems = [
    { id: 'linkedin', label: 'LinkedIn', url: companySettings.linkedinUrl },
    { id: 'facebook', label: 'Facebook', url: companySettings.facebookUrl },
    { id: 'instagram', label: 'Instagram', url: companySettings.instagramUrl },
  ];

  const publishedCategories = categories.filter((c) => c.published).slice(0, 8);

  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-white/10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & description */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label={companyName}
              className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
            >
              <CompanyLogo className="h-10 w-auto max-w-[200px]" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed">{descriptor}</p>
            <div className="pt-2">
              <p className="text-xs font-semibold text-[#D4A017] mb-2">
                {t.footer.socialTitle}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-200">
                {socialItems.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center px-3 py-1.5 rounded-lg border border-white/20 hover:border-[#D4A017] hover:text-[#D4A017] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <a
                      key={social.id}
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/contact');
                      }}
                      className="min-h-[36px] inline-flex items-center px-3 py-1.5 rounded-lg border border-white/20 hover:border-[#D4A017] hover:text-[#D4A017] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
                    >
                      {social.label}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-sm font-bold text-[#D4A017] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: navLabelFor('home', t.nav.home), path: '/home' },
                { label: navLabelFor('about', t.nav.about), path: '/about' },
                { label: navLabelFor('products', t.nav.products), path: '/products' },
                { label: navLabelFor('categories', t.nav.categories), path: '/categories' },
                { label: navLabelFor('brands', t.nav.brands), path: '/brands' },
                { label: navLabelFor('contact', t.nav.contact), path: '/contact' },
                { label: t.footer.adminLink, path: '/admin/login' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#D4A017] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product categories */}
          <div>
            <h3 className="text-sm font-bold text-[#D4A017] mb-4">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {loading && publishedCategories.length === 0
                ? [1, 2, 3, 4].map((n) => (
                    <li key={n} className="h-4 w-36 bg-white/10 rounded animate-pulse" />
                  ))
                : publishedCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/products?category=${cat.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products?category=${cat.id}`);
                    }}
                    className="hover:text-[#D4A017] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] rounded"
                  >
                    {cat.name[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact information */}
          <div>
            <h3 className="text-sm font-bold text-[#D4A017] mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span>{fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span className="tabular-nums" dir="ltr">
                  {companySettings.phone}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span className="break-all" dir="ltr">
                  {companySettings.email}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#D4A017] hover:bg-[#be8e12] text-[#0B1F3A] rounded-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.home.ctaWhatsappBtn}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} SAM RISE SARL ({companyName}). {copyrightNote}
          </p>
          <p>
            SAM RISE SARL · N° 37 Quartier Industriel Sidi Ghanem, Marrakech · RC : 174603 · ICE : 003853275000089
          </p>
          <p>{footerSubNote}</p>
        </div>
      </div>
    </footer>
  );
}
