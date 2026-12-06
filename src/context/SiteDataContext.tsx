import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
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
        setCompanySettings(bundle.companySettings);
        setIsLiveSynced(true);
      }
      if (bundle.categories.length > 0) {
        setCategories(bundle.categories);
      }
      if (bundle.brands.length > 0) {
        setBrands(bundle.brands);
      }
      if (bundle.products.length > 0) {
        setProducts(bundle.products);
      }
      if (bundle.homepageSections.length > 0) {
        setHomepageSections(bundle.homepageSections);
      }
      if (bundle.websiteContent.length > 0) {
        setWebsiteContent(bundle.websiteContent);
      }
      if (bundle.seoSettings.length > 0) {
        setSeoSettings(bundle.seoSettings);
      }
    },
    []
  );

  const refreshSiteData = useCallback(async () => {
    try {
      const bundle = await fetchPublicSiteBundle();
      applyBundle(bundle);
    } catch {
      // Retain deterministic initial seed catalog if offline
    } finally {
      setLoading(false);
    }
  }, [applyBundle]);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  const getContentBlock = useCallback(
    (key: WebsiteContentRecord['contentKey']) =>
      websiteContent.find((item) => item.contentKey === key),
    [websiteContent]
  );

  const getHomepageSection = useCallback(
    (key: HomepageSectionConfig['sectionKey']) =>
      homepageSections.find((item) => item.sectionKey === key),
    [homepageSections]
  );

  const getSeoForPage = useCallback(
    (key: SeoSettingsRecord['pageKey']) =>
      seoSettings.find((item) => item.pageKey === key),
    [seoSettings]
  );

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
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
