import {
  Award,
  BookOpen,
  Building2,
  ClipboardList,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  Images,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  Package,
  Phone,
  RefreshCw,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BrandsManagerPanel } from '../components/admin/BrandsManagerPanel';
import { CatalogManagerPanel } from '../components/admin/CatalogManagerPanel';
import { CategoriesManagerPanel } from '../components/admin/CategoriesManagerPanel';
import { DashboardOverviewPanel } from '../components/admin/DashboardOverviewPanel';
import { HomepageManagerPanel } from '../components/admin/HomepageManagerPanel';
import { MediaLibraryPanel } from '../components/admin/MediaLibraryPanel';
import { ProductsManagerPanel } from '../components/admin/ProductsManagerPanel';
import { QuotesAndInquiriesPanel } from '../components/admin/QuotesAndInquiriesPanel';
import {
  AdminUsersPanel,
  CompanyInfoPanel,
  ContactSettingsPanel,
  GeneralSettingsPanel,
  SeoSettingsPanel,
} from '../components/admin/SettingsPanels';
import { WebsiteContentPanel } from '../components/admin/WebsiteContentPanel';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { fetchAdminDashboardData } from '../lib/firestoreService';
import { MediaAssetRecord } from '../shared/catalogTypes';

type AdminSectionKey =
  | 'dashboard'
  | 'products'
  | 'catalog'
  | 'categories'
  | 'brands'
  | 'media'
  | 'quotes'
  | 'homepage'
  | 'content'
  | 'company'
  | 'contact'
  | 'seo'
  | 'users'
  | 'settings';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { language, setLanguage } = useLanguage();
  const { profile, loading: authLoading, logout } = useAuth();
  const { refreshSiteData } = useSiteData();

  const [activeSection, setActiveSection] = useState<AdminSectionKey>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState('');
  const [adminData, setAdminData] = useState<Awaited<
    ReturnType<typeof fetchAdminDashboardData>
  > | null>(null);

  useEffect(() => {
    if (!authLoading && !profile) {
      onNavigate('/admin/login');
    }
  }, [authLoading, profile, onNavigate]);

  const loadDashboard = useCallback(async () => {
    if (!profile) return;
    setDataLoading(true);
    setDataError('');
    try {
      const bundle = await fetchAdminDashboardData();
      setAdminData(bundle);
      await refreshSiteData();
    } catch (err) {
      setDataError((err as Error).message || 'Erreur lors du chargement des données.');
    } finally {
      setDataLoading(false);
    }
  }, [profile, refreshSiteData]);

  useEffect(() => {
    if (profile) {
      void loadDashboard();
    }
  }, [profile, loadDashboard]);

  const handleMediaAdded = (asset: MediaAssetRecord) => {
    setAdminData((prev) =>
      prev ? { ...prev, mediaAssets: [asset, ...prev.mediaAssets] } : prev
    );
  };

  const handleLogout = async () => {
    await logout();
    onNavigate('/admin/login');
  };

  if (authLoading || !profile) {
    return (
      <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-xl px-6 py-5 text-xs font-semibold text-[#10243A] flex items-center gap-3">
          <RefreshCw className="w-4 h-4 animate-spin text-[#1769AA]" />
          <span>
            {language === 'fr'
              ? 'Vérification de la session administrateur...'
              : 'جاري التحقق من جلسة المسؤول...'}
          </span>
        </div>
      </div>
    );
  }

  const menuItems: Array<{
    key: AdminSectionKey;
    fr: string;
    ar: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { key: 'dashboard', fr: 'Dashboard', ar: 'لوحة التحكم', icon: LayoutDashboard },
    {
      key: 'products',
      fr: 'Produits',
      ar: 'المنتجات',
      icon: Package,
      badge: adminData?.products.length,
    },
    { key: 'catalog', fr: 'Catalogue PDF', ar: 'كتالوج PDF', icon: BookOpen },
    {
      key: 'categories',
      fr: 'Catégories',
      ar: 'الفئات',
      icon: FolderTree,
      badge: adminData?.categories.length,
    },
    { key: 'brands', fr: 'Marques', ar: 'العلامات التجارية', icon: Award },
    { key: 'media', fr: 'Images Produits', ar: 'مكتبة الصور', icon: Images },
    {
      key: 'quotes',
      fr: 'Demandes de Devis',
      ar: 'طلبات عروض الأسعار',
      icon: ClipboardList,
      badge: adminData?.quotes.filter((q) => q.status === 'new').length,
    },
    { key: 'homepage', fr: 'Gestion Accueil', ar: 'إدارة الرئيسية', icon: LayoutTemplate },
    { key: 'content', fr: 'Contenu du Site', ar: 'محتوى الموقع', icon: FileText },
    { key: 'company', fr: 'Infos Entreprise', ar: 'معلومات الشركة', icon: Building2 },
    { key: 'contact', fr: 'Paramètres Contact', ar: 'إعدادات التواصل', icon: Phone },
    { key: 'seo', fr: 'Paramètres SEO', ar: 'إعدادات SEO', icon: Globe },
    { key: 'users', fr: 'Utilisateurs Admin', ar: 'المسؤولون', icon: Users },
    { key: 'settings', fr: 'Paramètres Généraux', ar: 'الإعدادات العامة', icon: Settings },
  ];

  const activeItem = menuItems.find((m) => m.key === activeSection) || menuItems[0];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#10243A] text-white w-64">
      <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="bg-white rounded-md px-2 py-1 shrink-0">
            <img
              src={
                adminData?.companySettings.logoUrl ||
                '/assets/ste-sam-rise-logo.jpg'
              }
              alt="STE SAM RISE"
              className="h-6 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold truncate">STE SAM RISE</p>
            <p className="text-[10px] text-[#F28C28] font-semibold">Back Office</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setActiveSection(item.key);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1769AA] text-white font-semibold'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item[language]}</span>
              </span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${
                    active ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Item 14: Logout */}
      <div className="p-3 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/15 hover:text-red-200 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>{language === 'fr' ? 'Déconnexion' : 'تسجيل الخروج'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F8] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">{sidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex bg-[#10243A]/60 backdrop-blur-xs">
          {sidebarContent}
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#10243A] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#1769AA]">STE SAM RISE Admin</p>
              <h1 className="text-sm sm:text-base font-bold text-[#10243A] truncate">
                {activeItem[language]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              title={language === 'fr' ? 'Actualiser' : 'تحديث'}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-[#F4F6F8] cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${dataLoading ? 'animate-spin' : ''}`} />
            </button>

            <div className="inline-flex items-center p-0.5 bg-[#F4F6F8] border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                  language === 'fr' ? 'bg-[#10243A] text-white' : 'text-slate-600'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                  language === 'ar' ? 'bg-[#10243A] text-white' : 'text-slate-600'
                }`}
              >
                AR
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg cursor-pointer"
            >
              <span>{language === 'fr' ? 'Voir le site' : 'معاينة الموقع'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#1769AA]" />
            </button>

            <div className="hidden md:flex flex-col items-end text-[11px] border-s border-slate-200 ps-3">
              <span className="font-bold text-[#10243A]">{profile.fullName}</span>
              <span className="text-slate-500">{profile.role}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {dataError && (
            <div className="mb-6 p-4 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl">
              {dataError}
            </div>
          )}

          {dataLoading && !adminData ? (
            <div className="py-20 text-center text-xs font-semibold text-slate-500">
              {language === 'fr'
                ? 'Chargement de la base de données...'
                : 'جاري تحميل البيانات من السحابة...'}
            </div>
          ) : (
            adminData && (
              <>
                {activeSection === 'dashboard' && (
                  <DashboardOverviewPanel
                    language={language}
                    products={adminData.products}
                    categories={adminData.categories}
                    brands={adminData.brands}
                    quotes={adminData.quotes}
                    inquiries={adminData.inquiries}
                    onNavigateSection={(sec) =>
                      setActiveSection(sec as AdminSectionKey)
                    }
                  />
                )}

                {activeSection === 'products' && (
                  <ProductsManagerPanel
                    language={language}
                    products={adminData.products}
                    categories={adminData.categories}
                    brands={adminData.brands}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'catalog' && (
                  <CatalogManagerPanel
                    language={language}
                    products={adminData.products}
                    categories={adminData.categories}
                    companySettings={adminData.companySettings}
                  />
                )}

                {activeSection === 'categories' && (
                  <CategoriesManagerPanel
                    language={language}
                    categories={adminData.categories}
                    products={adminData.products}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'brands' && (
                  <BrandsManagerPanel
                    language={language}
                    brands={adminData.brands}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'media' && (
                  <MediaLibraryPanel
                    language={language}
                    mediaAssets={adminData.mediaAssets}
                    products={adminData.products}
                    categories={adminData.categories}
                    brands={adminData.brands}
                    homepageSections={adminData.homepageSections}
                    companySettings={adminData.companySettings}
                    seoSettings={adminData.seoSettings}
                    onRefresh={loadDashboard}
                  />
                )}

                {activeSection === 'quotes' && (
                  <QuotesAndInquiriesPanel
                    language={language}
                    quotes={adminData.quotes}
                    inquiries={adminData.inquiries}
                    onRefresh={loadDashboard}
                  />
                )}

                {activeSection === 'homepage' && (
                  <HomepageManagerPanel
                    language={language}
                    sections={adminData.homepageSections}
                    products={adminData.products}
                    categories={adminData.categories}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'content' && (
                  <WebsiteContentPanel
                    language={language}
                    contentRecords={adminData.websiteContent}
                    onRefresh={loadDashboard}
                  />
                )}

                {activeSection === 'company' && (
                  <CompanyInfoPanel
                    language={language}
                    settings={adminData.companySettings}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'contact' && (
                  <ContactSettingsPanel
                    language={language}
                    settings={adminData.companySettings}
                    onRefresh={loadDashboard}
                  />
                )}

                {activeSection === 'seo' && (
                  <SeoSettingsPanel
                    language={language}
                    seoRecords={adminData.seoSettings}
                    mediaAssets={adminData.mediaAssets}
                    onRefresh={loadDashboard}
                    onMediaAdded={handleMediaAdded}
                  />
                )}

                {activeSection === 'users' && (
                  <AdminUsersPanel
                    language={language}
                    currentProfile={profile}
                    profiles={adminData.profiles}
                    invites={adminData.adminInvites}
                    onRefresh={loadDashboard}
                  />
                )}

                {activeSection === 'settings' && (
                  <GeneralSettingsPanel
                    language={language}
                    settings={adminData.companySettings}
                    adminEmail={profile.email}
                    onRefresh={loadDashboard}
                  />
                )}
              </>
            )
          )}
        </main>
      </div>
    </div>
  );
}
