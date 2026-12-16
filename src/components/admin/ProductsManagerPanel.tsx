import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Copy,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Search,
  Share2,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import {
  deleteProductRecord,
  duplicateProductRecord,
  quickPatchProduct,
  saveProductRecord,
  slugifyText,
  syncProductsFromFirestore,
} from '../../lib/firestoreService';
import { uploadOptimizedImage } from '../../lib/mediaUpload';
import { ProductDraft } from '../../lib/productExcelImport';
import { sortProductsForCatalog } from '../../shared/productOrdering';
import {
  AvailabilityStatus,
  Category,
  Language,
  MediaAssetRecord,
  PartnerBrand,
  Product,
  ProductSpec,
  SchematicType,
} from '../../shared/catalogTypes';
import { ConfirmDialog, MediaPickerModal, SaveBanner, StatusBadge } from './AdminSharedUI';
import { ProductExcelImportModal } from './ProductExcelImportModal';
import { ProductSocialShareModal } from './ProductSocialShareModal';

interface ProductsManagerPanelProps {
  language: Language;
  products: Product[];
  categories: Category[];
  brands: PartnerBrand[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}

const SCHEMATIC_OPTIONS: SchematicType[] = [
  'pendant',
  'wallLamp',
  'deskLamp',
  'bolt',
  'screw',
  'nut',
  'washer',
  'anchor',
  'bracket',
  'enclosure',
  'cable',
  'switch',
  'socket',
  'breaker',
  'led',
];

function createEmptyProductDraft(defaultCatId: string): Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string } {
  return {
    slug: '',
    reference: '',
    categoryId: defaultCatId,
    brandId: '',
    featured: false,
    published: true,
    isDemo: false,
    application: 'both',
    name: { fr: '', ar: '' },
    shortDescription: { fr: '', ar: '' },
    detailedDescription: { fr: '', ar: '' },
    image: '',
    galleryImages: [],
    imageFocus: 'object-center',
    schematic: 'led',
    priceMad: 100,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 25,
    availabilityStatus: 'in_stock',
    variants: ['Standard'],
    specs: [{ label: { fr: 'Norme', ar: 'المعيار' }, value: { fr: 'CE / Qualité Pro', ar: 'CE / جودة عالية' } }],
    relatedIds: [],
    seoTitle: { fr: '', ar: '' },
    seoDescription: { fr: '', ar: '' },
  };
}

export function ProductsManagerPanel({
  language,
  products,
  categories,
  brands,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: ProductsManagerPanelProps) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareTarget, setShareTarget] = useState<Product | null>(null);
  const [filterBrand, setFilterBrand] = useState('all');
  const [filterPublished, setFilterPublished] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'display_order' | 'price_asc' | 'price_desc' | 'stock_asc' | 'name'>('display_order');

  const [editingDraft, setEditingDraft] = useState<
    (Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) | null
  >(null);
  const [variantsText, setVariantsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [excelModalOpen, setExcelModalOpen] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const copy =
    language === 'fr'
      ? {
          title: 'Gestion des Produits',
          subtitle: 'Ajoutez, modifiez, publiez et gérez le stock et les images de vos produits.',
          addBtn: 'Nouveau produit',
          searchPlaceholder: 'Rechercher par nom FR/AR ou référence SKU...',
          allCats: 'Toutes catégories',
          allBrands: 'Toutes marques',
          allStatuses: 'Tous statuts',
          publishedOnly: 'Publiés',
          draftOnly: 'Masqués',
          sortNewest: 'Plus récents',
          sortPriceAsc: 'Prix croissant',
          sortPriceDesc: 'Prix décroissant',
          sortStockAsc: 'Stock croissant',
          sortName: 'Nom A–Z',
          colProduct: 'Produit',
          colCategory: 'Catégorie / Marque',
          colPrice: 'Prix (MAD)',
          colOldPrice: 'Ancien prix (MAD)',
          colStock: 'Stock',
          colState: 'Visibilité',
          colActions: 'Actions',
          savedMsg: 'Produit enregistré et synchronisé.',
          deletedMsg: 'Produit supprimé.',
          duplicatedMsg: 'Produit dupliqué (en brouillon).',
          modalNew: 'Ajouter un produit',
          modalEdit: 'Modifier le produit',
          saveBtn: 'Enregistrer le produit',
          cancelBtn: 'Annuler',
          deleteConfirmTitle: 'Supprimer ce produit ?',
          deleteConfirmBody: 'Cette action supprimera définitivement le produit et ses images associées de la base de données.',
          deleteConfirmBtn: 'Supprimer',
        }
      : {
          title: 'إدارة المنتجات',
          subtitle: 'إضافة وتعديل ونشر المنتجات وإدارة المخزون والصور المتعددة.',
          addBtn: 'إضافة منتج جديد',
          searchPlaceholder: 'ابحث بالاسم الفرنسي/العربي أو الرمز المرجعي...',
          allCats: 'جميع الفئات',
          allBrands: 'جميع العلامات',
          allStatuses: 'كل الحالات',
          publishedOnly: 'منشور',
          draftOnly: 'مخفي',
          sortNewest: 'الأحدث أولاً',
          sortPriceAsc: 'السعر: من الأقل',
          sortPriceDesc: 'السعر: من الأعلى',
          sortStockAsc: 'المخزون: الأقل أولاً',
          sortName: 'الاسم أ-ي',
          colProduct: 'المنتج',
          colCategory: 'الفئة / العلامة',
          colPrice: 'السعر (MAD)',
          colOldPrice: 'السعر القديم (MAD)',
          colStock: 'المخزون',
          colState: 'الحالة',
          colActions: 'إجراءات',
          savedMsg: 'تم حفظ المنتج ومزامنته مع الموقع.',
          deletedMsg: 'تم حذف المنتج.',
          duplicatedMsg: 'تم نسخ المنتج كمسودة.',
          modalNew: 'إضافة منتج جديد',
          modalEdit: 'تعديل بيانات المنتج',
          saveBtn: 'حفظ المنتج',
          cancelBtn: 'إلغاء',
          deleteConfirmTitle: 'تأكيد حذف المنتج',
          deleteConfirmBody: 'سيؤدي هذا الإجراء إلى حذف المنتج نهائياً من قاعدة البيانات.',
          deleteConfirmBtn: 'حذف نهائي',
        };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const [syncingFs, setSyncingFs] = useState(false);

  const handleSyncFirestore = async () => {
    setSyncingFs(true);
    try {
      const count = await syncProductsFromFirestore();
      await onRefresh();
      showToast(
        language === 'fr'
          ? `${count} produits restaurés depuis Firestore.`
          : `تمت استعادة ${count} منتجاً من Firestore.`
      );
    } catch (err) {
      showToast((err as Error).message || 'Erreur Firestore');
    } finally {
      setSyncingFs(false);
    }
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (filterCat !== 'all' && p.categoryId !== filterCat) return false;
      if (filterBrand !== 'all' && (p.brandId || '') !== filterBrand) return false;
      if (filterPublished === 'published' && !p.published) return false;
      if (filterPublished === 'draft' && p.published) return false;
      if (q) {
        return (
          p.reference.toLowerCase().includes(q) ||
          p.name.fr.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'display_order') {
      return sortProductsForCatalog(list);
    }
    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.priceMad - b.priceMad;
      if (sortBy === 'price_desc') return b.priceMad - a.priceMad;
      if (sortBy === 'stock_asc') return a.stockQuantity - b.stockQuantity;
      if (sortBy === 'name') return a.name[language].localeCompare(b.name[language]);
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }, [products, search, filterCat, filterBrand, filterPublished, sortBy, language]);

  const openNewModal = () => {
    const draft = createEmptyProductDraft(categories[0]?.id || 'suspensions-modernes');
    setEditingDraft(draft);
    setVariantsText(draft.variants.join(', '));
    setFormError('');
  };

  const openEditModal = (product: Product) => {
    const gallery =
      product.galleryImages && product.galleryImages.length > 0
        ? [...product.galleryImages]
        : product.image
        ? [product.image]
        : [];
    setEditingDraft({
      ...product,
      galleryImages: gallery,
      seoTitle: product.seoTitle || { fr: '', ar: '' },
      seoDescription: product.seoDescription || { fr: '', ar: '' },
    });
    setVariantsText(product.variants.join(', '));
    setFormError('');
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !editingDraft) return;
    setUploadingGallery(true);
    setFormError('');
    try {
      const nextUrls = [...(editingDraft.galleryImages || [])];
      for (const file of files) {
        const res = await uploadOptimizedImage(file, 'products', setUploadProgress);
        if (!nextUrls.includes(res.url)) {
          nextUrls.push(res.url);
        }
        onMediaAdded(res.assetRecord);
      }
      setEditingDraft((prev) =>
        prev
          ? {
              ...prev,
              galleryImages: nextUrls,
              image: prev.image || nextUrls[0] || '',
            }
          : prev
      );
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  };

  const moveGalleryImage = (idx: number, delta: -1 | 1) => {
    if (!editingDraft) return;
    const list = [...(editingDraft.galleryImages || [])];
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
    setEditingDraft({ ...editingDraft, galleryImages: list });
  };

  const removeGalleryImage = (idx: number) => {
    if (!editingDraft) return;
    const list = [...(editingDraft.galleryImages || [])];
    const [removed] = list.splice(idx, 1);
    const nextMain =
      editingDraft.image === removed ? list[0] || '' : editingDraft.image;
    setEditingDraft({
      ...editingDraft,
      galleryImages: list,
      image: nextMain,
    });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft) return;
    if (!editingDraft.name.fr.trim() || !editingDraft.reference.trim()) {
      setFormError(
        language === 'fr'
          ? 'Le nom en français et la référence SKU sont obligatoires.'
          : 'الاسم بالفرنسية والمرجع SKU مطلوبان.'
      );
      return;
    }
    if (!Number.isFinite(editingDraft.priceMad) || editingDraft.priceMad <= 0) {
      setFormError(
        language === 'fr'
          ? 'Le prix en MAD doit être supérieur à 0.'
          : 'يجب أن يكون السعر بالدرهم أكبر من 0.'
      );
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      const parsedVariants = variantsText
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);
      const gallery = editingDraft.galleryImages || [];
      await saveProductRecord(
        {
          ...editingDraft,
          slug:
            editingDraft.slug.trim() ||
            slugifyText(`${editingDraft.name.fr}-${editingDraft.reference}`),
          variants: parsedVariants.length > 0 ? parsedVariants : ['Standard'],
          image: editingDraft.image || gallery[0] || '',
        },
        gallery
      );
      await onRefresh();
      setEditingDraft(null);
      showToast(copy.savedMsg);
    } catch (err) {
      setFormError((err as Error).message || 'Error saving product');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggle = async (
    product: Product,
    patch: Parameters<typeof quickPatchProduct>[1]
  ) => {
    await quickPatchProduct(product.id, patch);
    await onRefresh();
    showToast(copy.savedMsg);
  };

  const moveProduct = async (product: Product, direction: -1 | 1) => {
    const target = filteredProducts[filteredProducts.findIndex((item) => item.id === product.id) + direction];
    if (!target) return;
    const fromOrder = product.displayOrder ?? filteredProducts.findIndex((item) => item.id === product.id);
    const toOrder = target.displayOrder ?? filteredProducts.findIndex((item) => item.id === target.id);
    await Promise.all([
      quickPatchProduct(product.id, { displayOrder: toOrder }),
      quickPatchProduct(target.id, { displayOrder: fromOrder }),
    ]);
    await onRefresh();
  };

  const handleDuplicate = async (product: Product) => {
    await duplicateProductRecord(product);
    await onRefresh();
    showToast(copy.duplicatedMsg);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProductRecord(deleteTarget.id);
      setDeleteTarget(null);
      await onRefresh();
      showToast(copy.deletedMsg);
    } finally {
      setDeleting(false);
    }
  };

  const availabilityLabel = (status: AvailabilityStatus) => {
    if (status === 'in_stock') return language === 'fr' ? 'En stock' : 'متوفر';
    if (status === 'low_stock') return language === 'fr' ? 'Stock faible' : 'مخزون منخفض';
    if (status === 'out_of_stock') return language === 'fr' ? 'Rupture' : 'نفد المخزون';
    return language === 'fr' ? 'Sur commande' : 'عند الطلب';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">{copy.title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SaveBanner message={toast} />
          <button
            type="button"
            onClick={() => setExcelModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#10243A] bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg cursor-pointer shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
            <span>{language === 'fr' ? 'Importer Excel' : 'استيراد Excel'}</span>
          </button>
          <button
            type="button"
            onClick={handleSyncFirestore}
            disabled={syncingFs}
            className="inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#10243A] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${syncingFs ? 'animate-spin' : ''}`} />
            <span>{language === 'fr' ? 'Restaurer Firestore' : 'استعادة Firestore'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShareTarget(null);
              setShareModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#1877F2] bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg cursor-pointer shrink-0"
          >
            <Share2 className="w-4 h-4" />
            <span>{language === 'fr' ? 'Facebook / Instagram' : 'فيسبوك / إنستغرام'}</span>
          </button>
          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{copy.addBtn}</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full ps-9 pe-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
          />
        </div>

        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="px-3 py-2 text-xs font-medium bg-[#F4F6F8] border border-slate-200 rounded-lg"
        >
          <option value="all">{copy.allCats}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name[language]}
            </option>
          ))}
        </select>

        <select
          value={filterBrand}
          onChange={(e) => setFilterBrand(e.target.value)}
          className="px-3 py-2 text-xs font-medium bg-[#F4F6F8] border border-slate-200 rounded-lg"
        >
          <option value="all">{copy.allBrands}</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name[language]}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <select
            value={filterPublished}
            onChange={(e) =>
              setFilterPublished(e.target.value as 'all' | 'published' | 'draft')
            }
            className="flex-1 px-2.5 py-2 text-xs font-medium bg-[#F4F6F8] border border-slate-200 rounded-lg"
          >
            <option value="all">{copy.allStatuses}</option>
            <option value="published">{copy.publishedOnly}</option>
            <option value="draft">{copy.draftOnly}</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as
                  | 'newest'
                  | 'price_asc'
                  | 'price_desc'
                  | 'stock_asc'
                  | 'name'
              )
            }
            className="flex-1 px-2.5 py-2 text-xs font-medium bg-[#F4F6F8] border border-slate-200 rounded-lg"
          >
            <option value="newest">{copy.sortNewest}</option>
            <option value="display_order">{language === 'fr' ? 'Ordre du site' : 'ترتيب الموقع'}</option>
            <option value="price_asc">{copy.sortPriceAsc}</option>
            <option value="price_desc">{copy.sortPriceDesc}</option>
            <option value="stock_asc">{copy.sortStockAsc}</option>
            <option value="name">{copy.sortName}</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead className="bg-[#F4F6F8] border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold text-start">{copy.colProduct}</th>
                <th className="py-3 px-4 font-semibold text-start">{copy.colCategory}</th>
                <th className="py-3 px-4 font-semibold text-start">{copy.colPrice}</th>
                <th className="py-3 px-4 font-semibold text-start">{copy.colOldPrice}</th>
                <th className="py-3 px-4 font-semibold text-start">{copy.colStock}</th>
                <th className="py-3 px-4 font-semibold text-start">{copy.colState}</th>
                <th className="py-3 px-4 font-semibold text-end">{copy.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p, productIndex) => {
                const cat = categories.find((c) => c.id === p.categoryId);
                const brand = brands.find((b) => b.id === p.brandId);
                return (
                  <tr key={p.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name[language]}
                          className="w-12 h-10 rounded-lg object-cover border border-slate-200 bg-[#F4F6F8] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-[#10243A] truncate max-w-[230px]">
                            {p.name[language]}
                          </p>
                          <p className="font-tech text-[11px] text-[#1769AA]">{p.reference}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <p className="font-medium text-[#10243A]">
                        {cat?.name[language] || p.categoryId}
                      </p>
                      {brand && (
                        <p className="text-[11px] text-slate-500">{brand.name[language]}</p>
                      )}
                    </td>

                    <td className="py-3 px-4 tabular-nums" dir="ltr">
                      <input
                        key={`${p.id}-price-${p.priceMad}`}
                        type="number"
                        step="0.01"
                        min="0.01"
                        defaultValue={p.priceMad}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.currentTarget.blur();
                          }
                        }}
                        onBlur={(e) => {
                          const parsed = Number(e.target.value.trim());
                          if (!Number.isFinite(parsed) || parsed <= 0) {
                            e.target.value = String(p.priceMad);
                            return;
                          }
                          if (parsed !== p.priceMad) {
                            void handleQuickToggle(p, { priceMad: parsed });
                          }
                        }}
                        className="w-24 px-2.5 py-1 text-xs font-bold text-[#10243A] bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#1769AA]"
                        aria-label={copy.colPrice}
                      />
                    </td>

                    <td className="py-3 px-4 tabular-nums" dir="ltr">
                      <input
                        key={`${p.id}-old-${p.discountPriceMad ?? ''}`}
                        type="number"
                        step="0.01"
                        min="0"
                        defaultValue={p.discountPriceMad && p.discountPriceMad > 0 ? p.discountPriceMad : ''}
                        placeholder="—"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.currentTarget.blur();
                          }
                        }}
                        onBlur={(e) => {
                          const raw = e.target.value.trim();
                          const parsed = raw ? Number(raw) : null;
                          const nextVal =
                            parsed !== null && Number.isFinite(parsed) && parsed > 0
                              ? parsed
                              : null;
                          const prevVal =
                            typeof p.discountPriceMad === 'number' && p.discountPriceMad > 0
                              ? p.discountPriceMad
                              : null;
                          if (nextVal !== prevVal) {
                            void handleQuickToggle(p, { discountPriceMad: nextVal });
                          }
                        }}
                        className="w-24 px-2.5 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#1769AA]"
                        aria-label={copy.colOldPrice}
                      />
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold tabular-nums">{p.stockQuantity}</span>
                        <StatusBadge
                          label={availabilityLabel(p.availabilityStatus)}
                          tone={
                            p.availabilityStatus === 'in_stock'
                              ? 'success'
                              : p.availabilityStatus === 'low_stock'
                              ? 'warning'
                              : p.availabilityStatus === 'out_of_stock'
                              ? 'danger'
                              : 'info'
                          }
                        />
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleQuickToggle(p, { published: !p.published })}
                          title={p.published ? 'Publié' : 'Masqué'}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                            p.published
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {p.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          <span>
                            {p.published
                              ? language === 'fr'
                                ? 'Publié'
                                : 'منشور'
                              : language === 'fr'
                              ? 'Masqué'
                              : 'مخفي'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickToggle(p, { featured: !p.featured })}
                          title="Featured"
                          className={`p-1.5 rounded-md cursor-pointer ${
                            p.featured
                              ? 'bg-amber-50 text-[#F28C28]'
                              : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${p.featured ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          disabled={productIndex === 0}
                          onClick={() => void moveProduct(p, -1)}
                          title={language === 'fr' ? 'Monter dans le catalogue' : 'تقديم في ترتيب المنتجات'}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        ><ArrowUp className="w-4 h-4" /></button>
                        <button
                          type="button"
                          disabled={productIndex === filteredProducts.length - 1}
                          onClick={() => void moveProduct(p, 1)}
                          title={language === 'fr' ? 'Descendre dans le catalogue' : 'تأخير في ترتيب المنتجات'}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        ><ArrowDown className="w-4 h-4" /></button>
                        <button
                          type="button"
                          onClick={() => {
                            setShareTarget(p);
                            setShareModalOpen(true);
                          }}
                          title={language === 'fr' ? 'Partager / Publier' : 'مشاركة / نشر'}
                          className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          title={language === 'fr' ? 'Modifier' : 'تعديل'}
                          className="p-1.5 rounded-lg text-[#1769AA] hover:bg-sky-50 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(p)}
                          title={language === 'fr' ? 'Dupliquer' : 'نسخ'}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          title={language === 'fr' ? 'Supprimer' : 'حذف'}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs text-slate-500">
                    {language === 'fr' ? 'Aucun produit trouvé.' : 'لم يتم العثور على منتجات.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {editingDraft && (
        <div className="fixed inset-0 z-50 bg-[#10243A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-[#10243A] text-white">
              <h3 className="text-base font-bold">
                {editingDraft.id ? copy.modalEdit : copy.modalNew}
              </h3>
              <button
                type="button"
                onClick={() => setEditingDraft(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {formError && (
                <div className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {formError}
                </div>
              )}

              {/* Identity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Nom du produit (Français) *' : 'اسم المنتج (بالفرنسية) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingDraft.name.fr}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        name: { ...editingDraft.name, fr: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Nom du produit (Arabe)' : 'اسم المنتج (بالعربية)'}
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editingDraft.name.ar}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        name: { ...editingDraft.name, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Référence / SKU *' : 'المرجع / SKU *'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={editingDraft.reference}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, reference: e.target.value.toUpperCase() })
                    }
                    className="w-full px-3 py-2 text-xs font-tech border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    Slug URL
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editingDraft.slug}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, slug: e.target.value })
                    }
                    placeholder="auto-généré si vide"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {/* Classification & Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Catégorie' : 'الفئة'}
                  </label>
                  <select
                    value={editingDraft.categoryId}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, categoryId: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Marque' : 'العلامة التجارية'}
                  </label>
                  <select
                    value={editingDraft.brandId || ''}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, brandId: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="">{language === 'fr' ? 'Aucune / Standard' : 'بدون علامة'}</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Usage / Application' : 'الاستخدام'}
                  </label>
                  <select
                    value={editingDraft.application}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        application: e.target.value as Product['application'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="both">{language === 'fr' ? 'Industriel & Domestique' : 'صناعي ومنزلي'}</option>
                    <option value="industrial">{language === 'fr' ? 'Industriel & Chantier' : 'صناعي'}</option>
                    <option value="residential">{language === 'fr' ? 'Domestique & Bâtiment' : 'منزلي'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Prix (MAD)' : 'السعر (MAD)'}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    dir="ltr"
                    value={editingDraft.priceMad}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        priceMad: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Ancien prix / Barré (optionnel)' : 'السعر القديم المشطب (اختياري)'}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    dir="ltr"
                    value={editingDraft.discountPriceMad ?? ''}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        discountPriceMad: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Quantité en stock' : 'الكمية بالمخزون'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    dir="ltr"
                    value={editingDraft.stockQuantity}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        stockQuantity: Math.max(0, parseInt(e.target.value, 10) || 0),
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Statut de stock' : 'حالة التوفر'}
                  </label>
                  <select
                    value={editingDraft.availabilityStatus}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        availabilityStatus: e.target.value as AvailabilityStatus,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="in_stock">{language === 'fr' ? 'En stock' : 'متوفر'}</option>
                    <option value="low_stock">{language === 'fr' ? 'Stock faible' : 'مخزون منخفض'}</option>
                    <option value="out_of_stock">{language === 'fr' ? 'Rupture de stock' : 'نفد المخزون'}</option>
                    <option value="on_order">{language === 'fr' ? 'Sur commande' : 'عند الطلب'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Unité (FR)' : 'الوحدة (FR)'}
                  </label>
                  <input
                    type="text"
                    value={editingDraft.priceUnit.fr}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        priceUnit: { ...editingDraft.priceUnit, fr: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Unité (AR)' : 'الوحدة (AR)'}
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editingDraft.priceUnit.ar}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        priceUnit: { ...editingDraft.priceUnit, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Icône technique' : 'الرمز التقني'}
                  </label>
                  <select
                    value={editingDraft.schematic}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        schematic: e.target.value as SchematicType,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {SCHEMATIC_OPTIONS.map((sc) => (
                      <option key={sc} value={sc}>
                        {sc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Multi-Image Gallery */}
              <div className="p-4 bg-[#F4F6F8] border border-slate-200 rounded-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#10243A]">
                      {language === 'fr'
                        ? 'Galerie d’images du produit (Image principale & secondaires)'
                        : 'معرض صور المنتج (الصورة الرئيسية والصور الإضافية)'}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {language === 'fr'
                        ? 'Téléversez plusieurs photos, réordonnez-les ou définissez l’image principale.'
                        : 'ارفع عدة صور، أعد ترتيبها أو حدد الصورة الرئيسية.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={galleryInputRef}
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/svg+xml"
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingGallery}
                      onClick={() => galleryInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploadingGallery
                          ? `${uploadProgress}%`
                          : language === 'fr'
                          ? 'Ajouter des photos'
                          : 'إضافة صور'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#10243A] bg-white border border-slate-200 rounded-lg cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[#F28C28]" />
                      <span>{language === 'fr' ? 'Médiathèque' : 'مكتبة الصور'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(editingDraft.galleryImages || []).map((url, idx) => {
                    const isMain = editingDraft.image === url || (!editingDraft.image && idx === 0);
                    return (
                      <div
                        key={`${url}-${idx}`}
                        className={`bg-white border rounded-xl overflow-hidden flex flex-col ${
                          isMain ? 'border-[#F28C28] ring-2 ring-[#F28C28]/25' : 'border-slate-200'
                        }`}
                      >
                        <div className="aspect-[4/3] bg-slate-50 relative">
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          {isMain && (
                            <span className="absolute top-1.5 start-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-[#F28C28] text-white rounded">
                              {language === 'fr' ? 'Principale' : 'رئيسية'}
                            </span>
                          )}
                        </div>
                        <div className="p-1.5 flex items-center justify-between gap-1 bg-white border-t border-slate-100">
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveGalleryImage(idx, -1)}
                              className="p-1 text-slate-500 hover:text-[#10243A] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowLeft className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === (editingDraft.galleryImages?.length || 1) - 1}
                              onClick={() => moveGalleryImage(idx, 1)}
                              className="p-1 text-slate-500 hover:text-[#10243A] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          {!isMain && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingDraft({ ...editingDraft, image: url })
                              }
                              className="text-[10px] font-semibold text-[#1769AA] hover:underline cursor-pointer"
                            >
                              {language === 'fr' ? 'Définir' : 'تعيين'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeGalleryImage(idx)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description courte (FR)' : 'وصف مختصر (FR)'}
                  </label>
                  <textarea
                    rows={2}
                    value={editingDraft.shortDescription.fr}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        shortDescription: { ...editingDraft.shortDescription, fr: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description courte (AR)' : 'وصف مختصر (AR)'}
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={editingDraft.shortDescription.ar}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        shortDescription: { ...editingDraft.shortDescription, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description détaillée (FR)' : 'وصف مفصل (FR)'}
                  </label>
                  <textarea
                    rows={3}
                    value={editingDraft.detailedDescription.fr}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        detailedDescription: {
                          ...editingDraft.detailedDescription,
                          fr: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description détaillée (AR)' : 'وصف مفصل (AR)'}
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={editingDraft.detailedDescription.ar}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        detailedDescription: {
                          ...editingDraft.detailedDescription,
                          ar: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {/* Variants & Specifications */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr'
                      ? 'Variantes / Dimensions (séparées par des virgules)'
                      : 'الخيارات / الأبعاد (مفصولة بفاصلة)'}
                  </label>
                  <input
                    type="text"
                    value={variantsText}
                    onChange={(e) => setVariantsText(e.target.value)}
                    placeholder="3000K Noir Mat, 4000K Laiton Brossé"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#10243A]">
                      {language === 'fr' ? 'Spécifications techniques' : 'المواصفات التقنية'}
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingDraft({
                          ...editingDraft,
                          specs: [
                            ...editingDraft.specs,
                            { label: { fr: '', ar: '' }, value: { fr: '', ar: '' } },
                          ],
                        })
                      }
                      className="text-xs font-semibold text-[#1769AA] hover:underline cursor-pointer"
                    >
                      + {language === 'fr' ? 'Ajouter une ligne' : 'إضافة سطر'}
                    </button>
                  </div>

                  {editingDraft.specs.map((spec: ProductSpec, idx: number) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Label FR"
                        value={spec.label.fr}
                        onChange={(e) => {
                          const next = [...editingDraft.specs];
                          next[idx] = { ...spec, label: { ...spec.label, fr: e.target.value } };
                          setEditingDraft({ ...editingDraft, specs: next });
                        }}
                        className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        dir="rtl"
                        placeholder="التسمية AR"
                        value={spec.label.ar}
                        onChange={(e) => {
                          const next = [...editingDraft.specs];
                          next[idx] = { ...spec, label: { ...spec.label, ar: e.target.value } };
                          setEditingDraft({ ...editingDraft, specs: next });
                        }}
                        className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Valeur FR"
                        value={spec.value.fr}
                        onChange={(e) => {
                          const next = [...editingDraft.specs];
                          next[idx] = { ...spec, value: { ...spec.value, fr: e.target.value } };
                          setEditingDraft({ ...editingDraft, specs: next });
                        }}
                        className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        dir="rtl"
                        placeholder="القيمة AR"
                        value={spec.value.ar}
                        onChange={(e) => {
                          const next = [...editingDraft.specs];
                          next[idx] = { ...spec, value: { ...spec.value, ar: e.target.value } };
                          setEditingDraft({ ...editingDraft, specs: next });
                        }}
                        className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = editingDraft.specs.filter((_, i) => i !== idx);
                          setEditingDraft({ ...editingDraft, specs: next });
                        }}
                        className="px-2 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 mx-auto" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* SEO & Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    SEO Title (FR)
                  </label>
                  <input
                    type="text"
                    value={editingDraft.seoTitle?.fr || ''}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        seoTitle: {
                          fr: e.target.value,
                          ar: editingDraft.seoTitle?.ar || '',
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    SEO Title (AR)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editingDraft.seoTitle?.ar || ''}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        seoTitle: {
                          fr: editingDraft.seoTitle?.fr || '',
                          ar: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    SEO Description (FR)
                  </label>
                  <input
                    type="text"
                    value={editingDraft.seoDescription?.fr || ''}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        seoDescription: {
                          fr: e.target.value,
                          ar: editingDraft.seoDescription?.ar || '',
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    SEO Description (AR)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editingDraft.seoDescription?.ar || ''}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        seoDescription: {
                          fr: editingDraft.seoDescription?.fr || '',
                          ar: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#10243A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingDraft.published}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, published: e.target.checked })
                    }
                    className="rounded border-slate-300"
                  />
                  <span>
                    {language === 'fr'
                      ? 'Produit publié sur le site public'
                      : 'نشر المنتج على الموقع العام'}
                  </span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#10243A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingDraft.featured}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, featured: e.target.checked })
                    }
                    className="rounded border-slate-300"
                  />
                  <span>
                    {language === 'fr'
                      ? 'Mettre en avant (Produit phare)'
                      : 'منتج مميز في الصفحة الرئيسية'}
                  </span>
                </label>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-[#F4F6F8] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingDraft(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
              >
                {copy.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-60"
              >
                {copy.saveBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        language={language}
        mediaAssets={mediaAssets}
        onSelect={(url) => {
          if (!editingDraft) return;
          const next = [...(editingDraft.galleryImages || [])];
          if (!next.includes(url)) next.push(url);
          setEditingDraft({
            ...editingDraft,
            galleryImages: next,
            image: editingDraft.image || url,
          });
        }}
        onClose={() => setPickerOpen(false)}
      />

      <ProductExcelImportModal
        open={excelModalOpen}
        language={language}
        categories={categories}
        brands={brands}
        onClose={() => setExcelModalOpen(false)}
        onImported={async (count) => {
          await onRefresh();
          showToast(
            language === 'fr'
              ? `${count} produit(s) importé(s) depuis Excel.`
              : `تم استيراد ${count} منتج من ملف Excel بنجاح.`
          );
        }}
        onFillForm={(draft: ProductDraft) => {
          setEditingDraft(draft);
          setVariantsText(draft.variants.join(', '));
          setFormError('');
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={copy.deleteConfirmTitle}
        message={`${deleteTarget?.name[language] || ''}\n\n${copy.deleteConfirmBody}`}
        confirmLabel={copy.deleteConfirmBtn}
        cancelLabel={copy.cancelBtn}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ProductSocialShareModal
        open={shareModalOpen}
        language={language}
        product={shareTarget}
        onClose={() => {
          setShareModalOpen(false);
          setShareTarget(null);
        }}
      />
    </div>
  );
}
