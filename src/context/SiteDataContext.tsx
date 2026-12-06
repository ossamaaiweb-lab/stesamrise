import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { fetchPublicSiteBundle } from '../lib/firestoreService';
import {
  Category,
  CompanySettingsRecord,
  HomepageSectionConfig,
  PartnerBrand,
  Product,
  SeoSettingsRecord,
  WebsiteContentRecord,
} from '../shared/catalogTypes';
import {
  SEED_BRANDS,
  SEED_CATEGORIES,
  SEED_COMPANY_SETTINGS,
  SEED_HOMEPAGE_SECTIONS,
  SEED_PRODUCTS,
  SEED_SEO_SETTINGS,
  SEED_WEBSITE_CONTENT,
} from '../shared/seedData';

interface SiteDataContextValue {
  categories: Category[];
  brands: PartnerBrand[];
  products: Product[];
  homepageSections: HomepageSectionConfig[];
  websiteContent: WebsiteContentRecord[];
  companySettings: CompanySettingsRecord;
  seoSettings: SeoSettingsRecord[];
  loading: boolean;
  isLiveSynced: boolean;
  refreshSiteData: () => Promise<void>;
  getContentBlock: (key: WebsiteContentRecord['contentKey']) => WebsiteContentRecord | undefined;
  getHomepageSection: (key: HomepageSectionConfig['sectionKey']) => HomepageSectionConfig | undefined;
  getSeoForPage: (key: SeoSettingsRecord['pageKey']) => SeoSettingsRecord | undefined;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [brands, setBrands] = useState<PartnerBrand[]>(SEED_BRANDS);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [homepageSections, setHomepageSections] =
    useState<HomepageSectionConfig[]>(SEED_HOMEPAGE_SECTIONS);
  const [websiteContent, setWebsiteContent] =
    useState<WebsiteContentRecord[]>(SEED_WEBSITE_CONTENT);
  const [companySettings, setCompanySettings] =
    useState<CompanySettingsRecord>(SEED_COMPANY_SETTINGS);
  const [seoSettings, setSeoSettings] = useState<SeoSettingsRecord[]>(SEED_SEO_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  const applyBundle = useCallback(
    (bundle: Awaited<ReturnType<typeof fetchPublicSiteBundle>>) => {
      if (bundle.companySettings) {
        const cs = { ...bundle.companySettings };
        if (cs.phone === '+212 6 11 09 43 79' || cs.phone === '+212611094379') {
          cs.phone = '+212 6 61 85 59 18';
        }
        if (cs.whatsapp === '212611094379') {
          cs.whatsapp = '212661855918';
        }
        if (!cs.logoUrl || cs.logoUrl.includes('Navy_Gold_Industrial_Power_Logo')) {
          cs.logoUrl = SEED_COMPANY_SETTINGS.logoUrl;
        }
        if (!cs.companyNameFr || cs.companyNameFr.includes('SAM GOLD')) {
          cs.companyNameFr = cs.companyNameFr
            ? cs.companyNameFr.replace(/STE SAM GOLD/gi, 'STE SAM RISE').replace(/SAM GOLD/gi, 'SAM RISE')
            : SEED_COMPANY_SETTINGS.companyNameFr;
        }
        if (!cs.companyNameAr || cs.companyNameAr.includes('SAM GOLD')) {
          cs.companyNameAr = cs.companyNameAr
            ? cs.companyNameAr.replace(/STE SAM GOLD/gi, 'STE SAM RISE').replace(/SAM GOLD/gi, 'SAM RISE')
            : SEED_COMPANY_SETTINGS.companyNameAr;
        }
        if (!cs.addressFr || cs.addressFr.includes('Casablanca')) {
          cs.addressFr = SEED_COMPANY_SETTINGS.addressFr;
        }
        if (!cs.addressAr || cs.addressAr.includes('الدار البيضاء')) {
          cs.addressAr = SEED_COMPANY_SETTINGS.addressAr;
        }
        if (!cs.cityFr || cs.cityFr.includes('Casablanca')) {
          cs.cityFr = SEED_COMPANY_SETTINGS.cityFr;
        }
        if (!cs.cityAr || cs.cityAr.includes('الدار البيضاء')) {
          cs.cityAr = SEED_COMPANY_SETTINGS.cityAr;
        }
        setCompanySettings(cs);
        setIsLiveSynced(true);
      }
      if (bundle.categories.length > 0 || bundle.companySettings) {
        setCategories(bundle.categories);
      }
      if (bundle.brands.length > 0 || bundle.companySettings) {
        setBrands(bundle.brands);
      }
      if (bundle.products.length > 0 || bundle.companySettings) {
        setProducts(bundle.products);
      }
      if (bundle.homepageSections.length > 0) {
        setHomepageSections(bundle.homepageSections);
      }
      if (bundle.websiteContent.length > 0) {
        setWebsiteContent(
          bundle.websiteContent.map((item) => ({
            ...item,
            titleFr: item.titleFr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            titleAr: item.titleAr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            bodyFr: item.bodyFr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            bodyAr: item.bodyAr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
          }))
        );
      }
      if (bundle.seoSettings.length > 0) {
        setSeoSettings(
          bundle.seoSettings.map((item) => ({
            ...item,
            titleFr: item.titleFr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            titleAr: item.titleAr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            ogTitleFr: item.ogTitleFr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
            ogTitleAr: item.ogTitleAr?.replace(/STE SAM GOLD/gi, 'STE SAM RISE'),
          }))
        );
      }
    },
    []
  );

  const refreshSiteData = useCallback(async () => {
    try {
      const bundle = await fetchPublicSiteBundle();
      applyBundle(bundle);
    } catch {
      // Retain deterministic initial catalog if offline/unseeded
    } finally {
      setLoading(false);
    }
  }, [applyBundle]);

  useEffect(() => {
    void refreshSiteData();

    // Real-time listeners for instant public frontend synchronization
    const unsubSettings = onSnapshot(
      doc(db, 'company_settings', 'main'),
      () => {
        void refreshSiteData();
      },
      () => {
        // Ignore transient listener errors when unseeded
      }
    );

    const unsubProducts = onSnapshot(
      query(collection(db, 'products'), where('published', '==', true)),
      () => {
        void refreshSiteData();
      },
      () => {
        // Ignore transient listener errors
      }
    );

    const unsubCategories = onSnapshot(
      query(collection(db, 'categories'), where('published', '==', true)),
      () => {
        void refreshSiteData();
      },
      () => {
        // Ignore transient listener errors
      }
    );

    const unsubHome = onSnapshot(
      collection(db, 'homepage_sections'),
      () => {
        void refreshSiteData();
      },
      () => {
        // Ignore transient listener errors
      }
    );

    return () => {
      unsubSettings();
      unsubProducts();
      unsubCategories();
      unsubHome();
    };
  }, [refreshSiteData]);

  const getContentBlock = (key: WebsiteContentRecord['contentKey']) =>
    websiteContent.find((w) => w.contentKey === key) ||
    SEED_WEBSITE_CONTENT.find((w) => w.contentKey === key);

  const getHomepageSection = (key: HomepageSectionConfig['sectionKey']) =>
    homepageSections.find((s) => s.sectionKey === key) ||
    SEED_HOMEPAGE_SECTIONS.find((s) => s.sectionKey === key);

  const getSeoForPage = (key: SeoSettingsRecord['pageKey']) =>
    seoSettings.find((s) => s.pageKey === key) ||
    SEED_SEO_SETTINGS.find((s) => s.pageKey === key);

  return (
    <SiteDataContext.Provider
      value={{
        categories,
        brands,
        products,
        homepageSections,
        websiteContent,
        companySettings,
        seoSettings,
        loading,
        isLiveSynced,
        refreshSiteData,
        getContentBlock,
        getHomepageSection,
        getSeoForPage,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
}
