import { Copy, Eye, Search, Trash2, Upload, X } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { deleteMediaAssetRecord } from '../../lib/firestoreService';
import { deleteUploadedFileIfLocal, uploadOptimizedImage } from '../../lib/mediaUpload';
import {
  Category,
  CompanySettingsRecord,
  HomepageSectionConfig,
  Language,
  MediaAssetRecord,
  MediaFolder,
  PartnerBrand,
  Product,
  SeoSettingsRecord,
} from '../../shared/catalogTypes';
import { ConfirmDialog, SaveBanner, StatusBadge } from './AdminSharedUI';

interface MediaLibraryPanelProps {
  language: Language;
  mediaAssets: MediaAssetRecord[];
  products: Product[];
  categories: Category[];
  brands: PartnerBrand[];
  homepageSections: HomepageSectionConfig[];
  companySettings: CompanySettingsRecord;
  seoSettings: SeoSettingsRecord[];
  onRefresh: () => Promise<void>;
}

export function MediaLibraryPanel({
  language,
  mediaAssets,
  products,
  categories,
  brands,
  homepageSections,
  companySettings,
  seoSettings,
  onRefresh,
}: MediaLibraryPanelProps) {
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState<'all' | MediaFolder>('all');
  const [uploadFolder, setUploadFolder] = useState<MediaFolder>('products');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [previewAsset, setPreviewAsset] = useState<MediaAssetRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    asset: MediaAssetRecord;
    usages: string[];
  } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  // Scan where each image URL is currently referenced
  const usageMap = useMemo(() => {
    const map = new Map<string, string[]>();
    const addUsage = (url: string | undefined, label: string) => {
      if (!url) return;
      const list = map.get(url) || [];
      if (!list.includes(label)) list.push(label);
      map.set(url, list);
    };

    products.forEach((p) => {
      addUsage(p.image, `Produit: ${p.reference}`);
      (p.galleryImages || []).forEach((g) => addUsage(g, `Produit: ${p.reference}`));
    });
    categories.forEach((c) => addUsage(c.image, `Catégorie: ${c.name[language]}`));
    brands.forEach((b) => addUsage(b.logoUrl, `Marque: ${b.code}`));
    homepageSections.forEach((s) => addUsage(s.bgImage, `Accueil: ${s.sectionKey}`));
    addUsage(companySettings.logoUrl, 'Logo Entreprise');
    seoSettings.forEach((seo) => addUsage(seo.ogImage, `SEO: ${seo.pageKey}`));
    return map;
  }, [products, categories, brands, homepageSections, companySettings, seoSettings, language]);

  const filtered = mediaAssets.filter((m) => {
    if (folder !== 'all' && m.folder !== folder) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return m.fileName.toLowerCase().includes(q) || m.url.toLowerCase().includes(q);
    }
    return true;
  });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setError('');
    setUploading(true);
    try {
      for (const file of files) {
        await uploadOptimizedImage(file, uploadFolder, setProgress);
      }
      await onRefresh();
      showToast(language === 'fr' ? 'Images téléversées.' : 'تم رفع الصور بنجاح.');
    } catch (err) {
      setError((err as Error).message || 'Upload error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const requestDelete = (asset: MediaAssetRecord) => {
    const usages = usageMap.get(asset.url) || [];
    setDeleteTarget({ asset, usages });
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteUploadedFileIfLocal(deleteTarget.asset.storagePath);
      await deleteMediaAssetRecord(deleteTarget.asset.id);
      setDeleteTarget(null);
      await onRefresh();
      showToast(language === 'fr' ? 'Image supprimée.' : 'تم حذف الصورة.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Médiathèque & Images Produits' : 'مكتبة الصور والوسائط'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Téléversez, organisez et vérifiez l’utilisation des images avant suppression.'
              : 'رفع وتنظيم الصور والتحقق من ارتباطها بالمنتجات قبل الحذف.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SaveBanner message={toast} />
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value as MediaFolder)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg"
          >
            <option value="products">{language === 'fr' ? 'Dossier: Produits' : 'مجلد: المنتجات'}</option>
            <option value="categories">{language === 'fr' ? 'Dossier: Catégories' : 'مجلد: الفئات'}</option>
            <option value="brands">{language === 'fr' ? 'Dossier: Marques' : 'مجلد: العلامات'}</option>
            <option value="homepage">{language === 'fr' ? 'Dossier: Accueil' : 'مجلد: الرئيسية'}</option>
            <option value="general">{language === 'fr' ? 'Dossier: Général' : 'مجلد: عام'}</option>
          </select>

          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>
              {uploading
                ? `${progress}%`
                : language === 'fr'
                ? 'Téléverser'
                : 'رفع صور'}
            </span>
          </button>
        </div>
      </div>

      {uploading && (
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-[#F28C28] transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}

      {error && (
        <div className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Search & Folder filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === 'fr' ? 'Rechercher par nom de fichier...' : 'ابحث باسم الملف...'}
            className="w-full ps-9 pe-3 py-2 text-xs border border-slate-200 rounded-lg"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'products', 'categories', 'brands', 'homepage', 'general'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                folder === f
                  ? 'bg-[#10243A] text-white'
                  : 'bg-[#F4F6F8] text-slate-700 hover:bg-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
        {filtered.map((asset) => {
          const usages = usageMap.get(asset.url) || [];
          return (
            <div
              key={asset.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#F4F6F8] relative group">
                <img
                  src={asset.url}
                  alt={asset.fileName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#10243A]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewAsset(asset)}
                    className="p-2 bg-white text-[#10243A] rounded-lg cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(asset.url);
                      showToast(language === 'fr' ? 'URL copiée.' : 'تم نسخ الرابط.');
                    }}
                    className="p-2 bg-white text-[#1769AA] rounded-lg cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => requestDelete(asset)}
                    className="p-2 bg-red-600 text-white rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-3 space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#10243A] truncate">
                    {asset.fileName}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {asset.folder} · {Math.max(1, Math.round(asset.sizeBytes / 1024))} Ko
                  </p>
                </div>

                <div>
                  <StatusBadge
                    label={
                      usages.length > 0
                        ? `${language === 'fr' ? 'Utilisée' : 'مستخدمة'} (${usages.length})`
                        : language === 'fr'
                        ? 'Non utilisée'
                        : 'غير مستخدمة'
                    }
                    tone={usages.length > 0 ? 'info' : 'neutral'}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 z-50 bg-[#10243A]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <p className="text-sm font-bold text-[#10243A] truncate">{previewAsset.fileName}</p>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 bg-[#F4F6F8] flex items-center justify-center max-h-[60vh]">
              <img
                src={previewAsset.url}
                alt={previewAsset.fileName}
                className="max-h-[50vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="p-4 text-xs space-y-1">
              <p className="font-tech text-slate-600 break-all" dir="ltr">
                {previewAsset.url}
              </p>
              {(usageMap.get(previewAsset.url) || []).length > 0 && (
                <p className="text-[#1769AA] font-medium">
                  {language === 'fr' ? 'Référencée dans : ' : 'مستخدمة في: '}
                  {(usageMap.get(previewAsset.url) || []).join(' · ')}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={
          deleteTarget && deleteTarget.usages.length > 0
            ? language === 'fr'
              ? 'Attention : image actuellement utilisée'
              : 'تنبيه: هذه الصورة مستخدمة حالياً'
            : language === 'fr'
            ? 'Supprimer cette image ?'
            : 'حذف هذه الصورة؟'
        }
        message={
          deleteTarget
            ? deleteTarget.usages.length > 0
              ? `${
                  language === 'fr'
                    ? 'Cette image est utilisée par :'
                    : 'هذه الصورة مستخدمة في:'
                }\n• ${deleteTarget.usages.join('\n• ')}\n\n${
                  language === 'fr'
                    ? 'Confirmez-vous quand même la suppression ?'
                    : 'هل تؤكد الحذف على أي حال؟'
                }`
              : deleteTarget.asset.fileName
            : ''
        }
        confirmLabel={language === 'fr' ? 'Supprimer' : 'حذف'}
        cancelLabel={language === 'fr' ? 'Annuler' : 'إلغاء'}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
