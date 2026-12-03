import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { Product, SeoSettingsRecord } from '../shared/catalogTypes';

export type AppRouteKey =
  | 'home'
  | 'about'
  | 'products'
  | 'productDetail'
  | 'categories'
  | 'brands'
  | 'contact'
  | 'admin'
  | 'adminLogin';

interface SeoManagerProps {
  route: AppRouteKey;
  product?: Product;
}

export function SeoManager({ route, product }: SeoManagerProps) {
  const { language, t } = useLanguage();
  const { companySettings, getSeoForPage } = useSiteData();

  useEffect(() => {
    const companyName =
      language === 'fr' ? companySettings.companyNameFr : companySettings.companyNameAr;

    let pageTitle: string = t.seo.home.title;
    let pageDescription: string = t.seo.home.description;
    let ogTitle = pageTitle;
    let ogDescription = pageDescription;
    let ogImage = companySettings.logoUrl;

    if (route === 'admin' || route === 'adminLogin') {
      pageTitle =
        route === 'adminLogin'
          ? `${language === 'fr' ? 'Connexion Admin' : 'دخول الإدارة'} | ${companyName}`
          : `Back Office Admin | ${companyName}`;
      pageDescription =
        language === 'fr'
          ? 'Espace d’administration privé STE SAM RISE.'
          : 'لوحة الإدارة الخاصة بشركة STE SAM RISE.';
      ogTitle = pageTitle;
      ogDescription = pageDescription;
    } else if (route === 'productDetail' && product) {
      pageTitle =
        product.seoTitle?.[language] ||
        `${product.name[language]} (${product.reference}) | ${companyName}`;
      pageDescription =
        product.seoDescription?.[language] || product.shortDescription[language];
      ogTitle = pageTitle;
      ogDescription = pageDescription;
      ogImage = product.image || ogImage;
    } else if (route !== 'productDetail') {
      const seoRecord = getSeoForPage(route as SeoSettingsRecord['pageKey']);
      if (seoRecord) {
        pageTitle = (language === 'fr' ? seoRecord.titleFr : seoRecord.titleAr) || pageTitle;
        pageDescription =
          (language === 'fr' ? seoRecord.descriptionFr : seoRecord.descriptionAr) ||
          pageDescription;
        ogTitle =
          (language === 'fr' ? seoRecord.ogTitleFr : seoRecord.ogTitleAr) || pageTitle;
        ogDescription =
          (language === 'fr' ? seoRecord.ogDescriptionFr : seoRecord.ogDescriptionAr) ||
          pageDescription;
        ogImage = seoRecord.ogImage || ogImage;
      } else {
        const fallbackEntry = t.seo[route as keyof typeof t.seo];
        if (fallbackEntry) {
          pageTitle = fallbackEntry.title;
          pageDescription = fallbackEntry.description;
          ogTitle = pageTitle;
          ogDescription = pageDescription;
        }
      }
    }

    document.title = pageTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el && content) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', pageDescription);
    updateMeta('meta[property="og:title"]', ogTitle);
    updateMeta('meta[property="og:description"]', ogDescription);
    updateMeta('meta[property="og:image"]', ogImage);
    updateMeta('meta[name="twitter:title"]', ogTitle);
    updateMeta('meta[name="twitter:description"]', ogDescription);

    const scriptId = 'ste-sam-gold-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const originUrl = window.location.origin + window.location.pathname;
    const structuredData =
      route === 'productDetail' && product
        ? {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name[language],
            sku: product.reference,
            description: product.detailedDescription[language],
            url: originUrl,
            brand: {
              '@type': 'Organization',
              name: companyName,
            },
            offers: {
              '@type': 'Offer',
              priceCurrency: companySettings.currency || 'MAD',
              price: (
                product.discountPriceMad && product.discountPriceMad > 0
                  ? product.discountPriceMad
                  : product.priceMad
              ).toFixed(2),
            },
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'HardwareStore',
            name: companyName,
            description: pageDescription,
            url: originUrl,
            telephone: companySettings.phone,
            areaServed: 'MA',
            availableLanguage: ['French', 'Arabic'],
          };

    scriptEl.textContent = JSON.stringify(structuredData);
  }, [route, product, language, t, companySettings, getSeoForPage]);

  return null;
}
