import { BilingualText } from './catalogTypes';

/**
 * Centralized editable company configuration.
 * Replace placeholder values below with your official company name, logo URL,
 * phone numbers, WhatsApp number, physical address, and social media URLs.
 */
export const BRAND_CONFIG = {
  logoUrl: '/assets/aistudio/Navy_Gold_Industrial_Power_Logo_a51d80a0.png',
  companyName: {
    fr: 'STE SAM GOLD',
    ar: 'شركة STE SAM GOLD',
  } satisfies BilingualText,
  shortDescriptor: {
    fr: 'Distribution industrielle de boulonnerie, visserie, quincaillerie et matériel électrique au Maroc.',
    ar: 'توزيع احترافي للبراغي ومستلزمات التثبيت والخردوات والمعدات الكهربائية في المغرب.',
  } satisfies BilingualText,
  /**
   * Configurable WhatsApp phone number in international format without '+' or spaces.
   */
  whatsappNumber: '212661855918',
  whatsappDisplayPlaceholder: {
    fr: '+212 6 61 85 59 18',
    ar: '+212 6 61 85 59 18',
  } satisfies BilingualText,
  phoneDisplayPlaceholder: {
    fr: '+212 6 61 85 59 18',
    ar: '+212 6 61 85 59 18',
  } satisfies BilingualText,
  emailPlaceholder: 'contact@stesamgold.example',
  addressPlaceholder: {
    fr: 'Zone Industrielle (Adresse complète à renseigner), Casablanca, Maroc',
    ar: 'المنطقة الصناعية (العنوان الكامل قيد التحديث)، الدار البيضاء، المغرب',
  } satisfies BilingualText,
  openingHours: {
    fr: 'Lundi – Vendredi : 08h30 – 18h00 · Samedi : 08h30 – 13h00',
    ar: 'الإثنين – الجمعة: 08:30 – 18:00 · السبت: 08:30 – 13:00',
  } satisfies BilingualText,
  mapCoordinatesPlaceholder: {
    latLabel: '33.5731° N',
    lngLabel: '7.5898° W',
    note: {
      fr: 'Emplacement indicatif — intégrez votre lien Google Maps exact dès confirmation.',
      ar: 'موقع إرشادي — يمكن ربط إحداثيات خرائط غوغل الدقيقة فور التأكيد.',
    } satisfies BilingualText,
  },
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', href: '#contact-social-linkedin' },
    { id: 'facebook', label: 'Facebook', href: '#contact-social-facebook' },
    { id: 'instagram', label: 'Instagram', href: '#contact-social-instagram' },
  ],
  whatsappPrefill: {
    fr: 'Bonjour, je souhaite obtenir des informations sur vos produits.',
    ar: 'السلام عليكم، أود الحصول على معلومات حول منتجاتكم.',
  } satisfies BilingualText,
};

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const source = phoneNumber || BRAND_CONFIG.whatsappNumber;
  const sanitizedDigits = source.replace(/[^0-9]/g, '') || '212661855918';
  return `https://wa.me/${sanitizedDigits}?text=${encodeURIComponent(message)}`;
}
