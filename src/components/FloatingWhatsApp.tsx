import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';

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
      aria-label={t.nav.whatsapp}
      className={`fixed bottom-4 z-30 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#10243A] hover:bg-[#1769AA] text-white shadow-lg border border-white/15 transition-transform duration-200 hover:-translate-y-0.5 ${
        isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
      }`}
    >
      <MessageCircle className="w-5 h-5 text-[#F28C28]" />
      <span className="text-xs font-semibold hidden sm:inline whitespace-nowrap">
        {t.nav.whatsapp}
      </span>
    </a>
  );
}
