import { Edit3, Eye, EyeOff, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';
import {
  deleteBrandRecord,
  saveBrandRecord,
  syncBrandsFromFirestore,
} from '../../lib/firestoreService';
import { Language, MediaAssetRecord, PartnerBrand } from '../../shared/catalogTypes';
import { ConfirmDialog, ImageUploaderField, SaveBanner } from './AdminSharedUI';

interface BrandsManagerPanelProps {
  language: Language;
  brands: PartnerBrand[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}

export function BrandsManagerPanel({
  language,
  brands,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: BrandsManagerPanelProps) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<
    (Omit<PartnerBrand, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) | null
  >(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PartnerBrand | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [syncingFs, setSyncingFs] = useState(false);

  const handleSyncFirestore = async () => {
    setSyncingFs(true);
    try {
      const count = await syncBrandsFromFirestore();
      await onRefresh();
      showToast(
        language === 'fr'
          ? `${count} marques restaurées depuis Firestore.`
          : `تمت استعادة ${count} علامات من Firestore.`
      );
    } catch (err) {
      showToast((err as Error).message || 'Erreur Firestore');
    } finally {
      setSyncingFs(false);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const filtered = brands.filter((b) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      b.code.toLowerCase().includes(q) ||
      b.name.fr.toLowerCase().includes(q) ||
      b.name.ar.toLowerCase().includes(q)
    );
  });

  const openNew = () => {
    setEditing({
      code: '',
      name: { fr: '', ar: '' },
      sector: 'electrical',
      description: { fr: '', ar: '' },
      logoUrl: '',
      statusLabel: { fr: 'Partenaire officiel', ar: 'شريك رسمي' },
      displayOrder: brands.length + 1,
      published: true,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.fr.trim() || !editing.code.trim()) return;
    setSaving(true);
    try {
      await saveBrandRecord(editing);
      await onRefresh();
      setEditing(null);
      showToast(language === 'fr' ? 'Marque enregistrée.' : 'تم حفظ العلامة التجارية.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (brand: PartnerBrand) => {
    await saveBrandRecord({ ...brand, published: !brand.published });
    await onRefresh();
    showToast(language === 'fr' ? 'Visibilité mise à jour.' : 'تم تحديث الحالة.');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteBrandRecord(deleteTarget.id);
      setDeleteTarget(null);
      await onRefresh();
      showToast(language === 'fr' ? 'Marque supprimée.' : 'تم حذف العلامة.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Gestion des Marques' : 'إدارة العلامات التجارية'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Ajoutez vos marques partenaires, leurs logos et descriptions bilingues.'
              : 'إضافة العلامات التجارية الشريكة والشعارات والأوصاف باللغتين.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SaveBanner message={toast} />
          <button
            type="button"
            onClick={handleSyncFirestore}
            disabled={syncingFs}
            className="inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#10243A] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${syncingFs ? 'animate-spin' : ''}`} />
            <span>{language === 'fr' ? 'Restaurer Firestore' : 'استعادة Firestore'}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'fr' ? 'Nouvelle marque' : 'إضافة علامة'}</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === 'fr' ? 'Rechercher une marque...' : 'ابحث عن علامة...'}
            className="w-full ps-9 pe-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((brand) => (
          <div
            key={brand.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="h-20 bg-[#F4F6F8] border border-slate-200 rounded-lg flex items-center justify-center p-2 overflow-hidden">
                {brand.logoUrl ? (
                  <img
                    src={brand.logoUrl}
                    alt={brand.name[language]}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="font-tech text-xs font-bold text-[#1769AA]">{brand.code}</span>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#10243A]">{brand.name[language]}</h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 rounded text-slate-600">
                    {brand.sector}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {brand.description[language]}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleTogglePublished(brand)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                  brand.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {brand.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>
                  {brand.published
                    ? language === 'fr'
                      ? 'Publiée'
                      : 'منشورة'
                    : language === 'fr'
                    ? 'Masquée'
                    : 'مخفية'}
                </span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setEditing(brand)}
                  className="p-1.5 rounded-lg text-[#1769AA] hover:bg-sky-50 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(brand)}
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-[#10243A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editing.id
                  ? language === 'fr'
                    ? 'Modifier la marque'
                    : 'تعديل العلامة'
                  : language === 'fr'
                  ? 'Nouvelle marque'
                  : 'علامة جديدة'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Code Marque *' : 'رمز العلامة *'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={editing.code}
                    onChange={(e) => setEditing({ ...editing, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 text-xs font-tech border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Secteur' : 'القطاع'}
                  </label>
                  <select
                    value={editing.sector}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        sector: e.target.value as PartnerBrand['sector'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="fasteners">{language === 'fr' ? 'Fixations & Boulonnerie' : 'البراغي والتثبيت'}</option>
                    <option value="electrical">{language === 'fr' ? 'Matériel Électrique' : 'المعدات الكهربائية'}</option>
                    <option value="lighting">{language === 'fr' ? 'Éclairage & LED' : 'الإضاءة و LED'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Nom (FR) *' : 'الاسم (FR) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name.fr}
                    onChange={(e) =>
                      setEditing({ ...editing, name: { ...editing.name, fr: e.target.value } })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Nom (AR)' : 'الاسم (AR)'}
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editing.name.ar}
                    onChange={(e) =>
                      setEditing({ ...editing, name: { ...editing.name, ar: e.target.value } })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description (FR)' : 'الوصف (FR)'}
                  </label>
                  <textarea
                    rows={2}
                    value={editing.description.fr}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        description: { ...editing.description, fr: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Description (AR)' : 'الوصف (AR)'}
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={editing.description.ar}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        description: { ...editing.description, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <ImageUploaderField
                label={language === 'fr' ? 'Logo de la marque' : 'شعار العلامة التجارية'}
                value={editing.logoUrl || ''}
                folder="brands"
                language={language}
                mediaAssets={mediaAssets}
                onChange={(url) => setEditing({ ...editing, logoUrl: url })}
                onMediaAdded={onMediaAdded}
              />

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#10243A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>
                  {language === 'fr' ? 'Marque publiée' : 'نشر العلامة التجارية'}
                </span>
              </label>
            </div>

            <div className="px-6 py-4 bg-[#F4F6F8] border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
              >
                {language === 'fr' ? 'Annuler' : 'إلغاء'}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-60"
              >
                {language === 'fr' ? 'Enregistrer' : 'حفظ'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={language === 'fr' ? 'Supprimer cette marque ?' : 'حذف العلامة؟'}
        message={deleteTarget?.name[language] || ''}
        confirmLabel={language === 'fr' ? 'Supprimer' : 'حذف'}
        cancelLabel={language === 'fr' ? 'Annuler' : 'إلغاء'}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
