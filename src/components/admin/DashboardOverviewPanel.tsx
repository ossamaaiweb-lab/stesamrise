import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  FolderTree,
  Mail,
  Package,
  PackageX,
} from 'lucide-react';
import {
  Language,
  PartnerBrand,
  Product,
  StoredInquiry,
  StoredQuote,
  Category,
} from '../../shared/catalogTypes';
import { StatusBadge } from './AdminSharedUI';

interface DashboardOverviewPanelProps {
  language: Language;
  products: Product[];
  categories: Category[];
  brands: PartnerBrand[];
  quotes: StoredQuote[];
  inquiries: StoredInquiry[];
  onNavigateSection: (section: string) => void;
}

export function DashboardOverviewPanel({
  language,
  products,
  categories,
  brands,
  quotes,
  inquiries,
  onNavigateSection,
}: DashboardOverviewPanelProps) {
  const publishedProducts = products.filter((p) => p.published);
  const outOfStockProducts = products.filter(
    (p) => p.availabilityStatus === 'out_of_stock' || p.stockQuantity <= 0
  );
  const newQuotes = quotes.filter((q) => q.status === 'new' || q.status === 'pending');

  const copy =
    language === 'fr'
      ? {
          title: 'Vue d’ensemble',
          subtitle: 'Statistiques en direct de la base de données STE SAM RISE',
          totalProducts: 'Total produits',
          totalCategories: 'Total catégories',
          totalBrands: 'Total marques',
          totalQuotes: 'Demandes de devis',
          publishedProducts: 'Produits publiés',
          outOfStock: 'Produits en rupture',
          recentQuotes: 'Dernières demandes de devis',
          viewAllQuotes: 'Voir tous les devis',
          noQuotes: 'Aucune demande de devis enregistrée pour le moment.',
          stockAlerts: 'Alertes de stock (rupture ou stock faible)',
          noAlerts: 'Tous les produits ont un stock satisfaisant.',
          recentInquiries: 'Derniers messages de contact',
          customer: 'Client',
          items: 'Articles',
          total: 'Total estimé',
          status: 'Statut',
          date: 'Date',
        }
      : {
          title: 'نظرة عامة على النظام',
          subtitle: 'إحصائيات فورية من قاعدة بيانات STE SAM RISE',
          totalProducts: 'إجمالي المنتجات',
          totalCategories: 'إجمالي الفئات',
          totalBrands: 'إجمالي العلامات',
          totalQuotes: 'طلبات عروض الأسعار',
          publishedProducts: 'المنتجات المنشورة',
          outOfStock: 'منتجات نفد مخزونها',
          recentQuotes: 'أحدث طلبات عروض الأسعار',
          viewAllQuotes: 'عرض كل الطلبات',
          noQuotes: 'لا توجد طلبات عروض أسعار مسجلة حتى الآن.',
          stockAlerts: 'تنبيهات المخزون (نفاد أو مخزون منخفض)',
          noAlerts: 'جميع المنتجات متوفرة بمخزون جيد.',
          recentInquiries: 'أحدث رسائل التواصل',
          customer: 'العميل',
          items: 'المنتجات',
          total: 'المجموع التقديري',
          status: 'الحالة',
          date: 'التاريخ',
        };

  const kpis = [
    {
      label: copy.totalProducts,
      value: products.length,
      icon: Package,
      accent: 'text-[#1769AA] bg-sky-50',
      target: 'products',
    },
    {
      label: copy.totalCategories,
      value: categories.length,
      icon: FolderTree,
      accent: 'text-[#10243A] bg-slate-100',
      target: 'categories',
    },
    {
      label: copy.totalBrands,
      value: brands.length,
      icon: Award,
      accent: 'text-[#F28C28] bg-amber-50',
      target: 'brands',
    },
    {
      label: copy.totalQuotes,
      value: quotes.length,
      icon: ClipboardList,
      accent: 'text-[#1769AA] bg-sky-50',
      target: 'quotes',
      badge: newQuotes.length > 0 ? `${newQuotes.length}` : undefined,
    },
    {
      label: copy.publishedProducts,
      value: publishedProducts.length,
      icon: CheckCircle2,
      accent: 'text-emerald-700 bg-emerald-50',
      target: 'products',
    },
    {
      label: copy.outOfStock,
      value: outOfStockProducts.length,
      icon: PackageX,
      accent: outOfStockProducts.length > 0 ? 'text-red-600 bg-red-50' : 'text-slate-600 bg-slate-100',
      target: 'products',
    },
  ];

  const stockAlerts = products
    .filter((p) => p.availabilityStatus === 'out_of_stock' || p.availabilityStatus === 'low_stock' || p.stockQuantity <= 5)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#10243A]">{copy.title}</h2>
        <p className="text-xs text-slate-500 mt-0.5">{copy.subtitle}</p>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onNavigateSection(kpi.target)}
              className="bg-white border border-slate-200 hover:border-[#1769AA] rounded-xl p-5 text-start transition-all cursor-pointer flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <p className="text-2xl font-bold text-[#10243A] tabular-nums">{kpi.value}</p>
                  {kpi.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#F28C28] text-white rounded">
                      +{kpi.badge}
                    </span>
                  )}
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${kpi.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Recent Quotes */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#10243A]">{copy.recentQuotes}</h3>
            <button
              type="button"
              onClick={() => onNavigateSection('quotes')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA] hover:text-[#10243A] cursor-pointer"
            >
              <span>{copy.viewAllQuotes}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {quotes.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">{copy.noQuotes}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead className="bg-[#F4F6F8] text-slate-600">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold text-start">#</th>
                    <th className="py-2.5 px-4 font-semibold text-start">{copy.customer}</th>
                    <th className="py-2.5 px-4 font-semibold text-start">{copy.items}</th>
                    <th className="py-2.5 px-4 font-semibold text-start">{copy.total}</th>
                    <th className="py-2.5 px-4 font-semibold text-start">{copy.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotes.slice(0, 5).map((q) => (
                    <tr key={q.id || q.ticketId} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-tech font-semibold text-[#1769AA]">
                        {q.ticketId}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#10243A]">{q.fullName}</p>
                        <p className="text-[11px] text-slate-500">{q.phone}</p>
                      </td>
                      <td className="py-3 px-4 tabular-nums">{q.itemsCount}</td>
                      <td className="py-3 px-4 font-semibold tabular-nums" dir="ltr">
                        {q.estimatedTotalMad.toFixed(2)} MAD
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          label={q.status}
                          tone={
                            q.status === 'completed'
                              ? 'success'
                              : q.status === 'cancelled'
                              ? 'danger'
                              : q.status === 'new'
                              ? 'info'
                              : 'warning'
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right column: Stock alerts & Inquiries */}
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#F28C28]" />
              <h3 className="text-sm font-bold text-[#10243A]">{copy.stockAlerts}</h3>
            </div>
            {stockAlerts.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">{copy.noAlerts}</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {stockAlerts.map((p) => (
                  <li key={p.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#10243A] truncate">
                        {p.name[language]}
                      </p>
                      <p className="text-[11px] font-tech text-slate-500">{p.reference}</p>
                    </div>
                    <StatusBadge
                      label={`${p.stockQuantity}`}
                      tone={p.stockQuantity <= 0 ? 'danger' : 'warning'}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1769AA]" />
                <h3 className="text-sm font-bold text-[#10243A]">{copy.recentInquiries}</h3>
              </div>
              <span className="text-xs font-bold text-[#1769AA] tabular-nums">
                {inquiries.length}
              </span>
            </div>
            {inquiries.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">—</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {inquiries.slice(0, 4).map((inq) => (
                  <li key={inq.id || inq.ticketId} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#10243A] truncate">
                        {inq.subject}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {inq.fullName} · {inq.email}
                      </p>
                    </div>
                    <StatusBadge
                      label={inq.status}
                      tone={inq.status === 'resolved' ? 'success' : inq.status === 'new' ? 'info' : 'warning'}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
