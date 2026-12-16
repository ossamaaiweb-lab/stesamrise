import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';
import { trackMetaContact } from '../lib/metaPixel';

export function FloatingWhatsApp() {
  const { language, isRtl, t } = useLanguage();
  const { companySettings } = useSiteData();
  const href = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappPrefill[language],
    companySettings.whatsapp
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackMetaContact('floating_whatsapp')}
      aria-label={t.nav.whatsapp}
      className={`fixed bottom-20 lg:bottom-5 z-30 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F5F6F8] text-[#0B1F3A] shadow-lg border border-[#E2E6EC] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] ${
        isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
      }`}
    >
      <MessageCircle className="w-5 h-5 text-[#D4A017]" />
      <span className="text-xs font-bold hidden sm:inline whitespace-nowrap">
        {t.nav.whatsapp}
      </span>
    </a>
  );
}
