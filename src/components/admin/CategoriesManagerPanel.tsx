import { Edit3, Eye, EyeOff, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';
import {
  deleteCategoryRecord,
  saveCategoryRecord,
  slugifyText,
  syncCategoriesFromFirestore,
} from '../../lib/firestoreService';
import {
  Category,
  Language,
  MediaAssetRecord,
  Product,
  SchematicType,
} from '../../shared/catalogTypes';
import { ConfirmDialog, ImageUploaderField, SaveBanner } from './AdminSharedUI';

interface CategoriesManagerPanelProps {
  language: Language;
  categories: Category[];
  products: Product[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}

const SCHEMATIC_TYPES: SchematicType[] = [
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

const ICON_OPTIONS = [
  'lamp-ceiling',
  'sun',
  'lamp-desk',
  'wrench',
  'hammer',
  'hexagon',
  'circle-dot',
  'anchor',
  'package',
  'cpu',
  'cable',
  'toggle-right',
  'shield-alert',
  'lightbulb',
  'layers',
];

export function CategoriesManagerPanel({
  language,
  categories,
  products,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: CategoriesManagerPanelProps) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<
    (Omit<Category, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) | null
  >(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [syncingFs, setSyncingFs] = useState(false);

  const handleSyncFirestore = async () => {
    setSyncingFs(true);
    try {
      const count = await syncCategoriesFromFirestore();
      await onRefresh();
      showToast(
        language === 'fr'
          ? `${count} catégories restaurées depuis Firestore.`
          : `تمت استعادة ${count} فئات من Firestore.`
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

  const filtered = categories.filter((c) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      c.name.fr.toLowerCase().includes(q) ||
      c.name.ar.toLowerCase().includes(q) ||
      c.slug.toLowerCase().includes(q)
    );
  });

  const openNew = () => {
    setEditing({
      slug: '',
      name: { fr: '', ar: '' },
      description: { fr: '', ar: '' },
      image: '',
      imageFocus: 'object-center',
      icon: 'layers',
      schematic: 'led',
      displayOrder: categories.length + 1,
      published: true,
      subcategories: [],
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.fr.trim()) return;
    setSaving(true);
    try {
      await saveCategoryRecord({
        ...editing,
        slug: editing.slug.trim() || slugifyText(editing.name.fr),
      });
      await onRefresh();
      setEditing(null);
      showToast(language === 'fr' ? 'Catégorie enregistrée.' : 'تم حفظ الفئة.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (cat: Category) => {
    await saveCategoryRecord({ ...cat, published: !cat.published });
    await onRefresh();
    showToast(language === 'fr' ? 'Statut mis à jour.' : 'تم تحديث الحالة.');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteCategoryRecord(deleteTarget.id);
      setDeleteTarget(null);
      await onRefresh();
      showToast(language === 'fr' ? 'Catégorie supprimée.' : 'تم حذف الفئة.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Gestion des Catégories' : 'إدارة الفئات'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Organisez vos gammes, ordres d’affichage, images et sous-familles.'
              : 'تنظيم الفئات وترتيب العرض والصور والأقسام الفرعية.'}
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
            <span>{language === 'fr' ? 'Restaurer depuis Firestore' : 'استعادة من Firestore'}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'fr' ? 'Nouvelle catégorie' : 'إضافة فئة'}</span>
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
            placeholder={language === 'fr' ? 'Rechercher une catégorie...' : 'ابحث عن فئة...'}
            className="w-full ps-9 pe-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead className="bg-[#F4F6F8] border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold text-start">#</th>
                <th className="py-3 px-4 font-semibold text-start">
                  {language === 'fr' ? 'Catégorie' : 'الفئة'}
                </th>
                <th className="py-3 px-4 font-semibold text-start">
                  {language === 'fr' ? 'Produits' : 'المنتجات'}
                </th>
                <th className="py-3 px-4 font-semibold text-start">
                  {language === 'fr' ? 'Visibilité' : 'الظهور'}
                </th>
                <th className="py-3 px-4 font-semibold text-end">
                  {language === 'fr' ? 'Actions' : 'إجراءات'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((cat) => {
                const count = products.filter((p) => p.categoryId === cat.id).length;
                return (
                  <tr key={cat.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-tech font-semibold text-[#1769AA]">
                      {cat.displayOrder}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={cat.image}
                          alt={cat.name[language]}
                          className="w-12 h-9 rounded-lg object-cover border border-slate-200 bg-[#F4F6F8]"
                        />
                        <div>
                          <p className="font-bold text-[#10243A]">{cat.name[language]}</p>
                          <p className="text-[11px] text-slate-500 font-tech">{cat.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 tabular-nums font-semibold">{count}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(cat)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                          cat.published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {cat.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>
                          {cat.published
                            ? language === 'fr'
                              ? 'Publiée'
                              : 'منشورة'
                            : language === 'fr'
                            ? 'Masquée'
                            : 'مخفية'}
                        </span>
                      </button>
                    </td>
                    <td className="py-3 px-4 text-end">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setEditing(cat)}
                          className="p-1.5 rounded-lg text-[#1769AA] hover:bg-sky-50 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(cat)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-[#10243A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {editing.id
                  ? language === 'fr'
                    ? 'Modifier la catégorie'
                    : 'تعديل الفئة'
                  : language === 'fr'
                  ? 'Nouvelle catégorie'
                  : 'فئة جديدة'}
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
                    {language === 'fr' ? 'Nom (Français) *' : 'الاسم (FR) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name.fr}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        name: { ...editing.name, fr: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Nom (Arabe)' : 'الاسم (AR)'}
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={editing.name.ar}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        name: { ...editing.name, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    Slug URL
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Ordre d’affichage' : 'ترتيب العرض'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing.displayOrder}
                    onChange={(e) =>
                      setEditing({ ...editing, displayOrder: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Icône' : 'الأيقونة'}
                  </label>
                  <select
                    value={editing.icon}
                    onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {ICON_OPTIONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Schéma technique' : 'الرمز التقني'}
                  </label>
                  <select
                    value={editing.schematic}
                    onChange={(e) =>
                      setEditing({ ...editing, schematic: e.target.value as SchematicType })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {SCHEMATIC_TYPES.map((sc) => (
                      <option key={sc} value={sc}>
                        {sc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                label={language === 'fr' ? 'Image de la catégorie' : 'صورة الفئة'}
                value={editing.image}
                folder="categories"
                language={language}
                mediaAssets={mediaAssets}
                onChange={(url) => setEditing({ ...editing, image: url })}
                onMediaAdded={onMediaAdded}
              />

              {/* Subcategories */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#10243A]">
                    {language === 'fr' ? 'Sous-catégories' : 'الفئات الفرعية'}
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        subcategories: [...editing.subcategories, { fr: '', ar: '' }],
                      })
                    }
                    className="text-xs font-semibold text-[#1769AA] hover:underline cursor-pointer"
                  >
                    + {language === 'fr' ? 'Ajouter' : 'إضافة'}
                  </button>
                </div>
                {editing.subcategories.map((sub, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="FR"
                      value={sub.fr}
                      onChange={(e) => {
                        const next = [...editing.subcategories];
                        next[idx] = { ...sub, fr: e.target.value };
                        setEditing({ ...editing, subcategories: next });
                      }}
                      className="sm:col-span-2 px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      dir="rtl"
                      placeholder="AR"
                      value={sub.ar}
                      onChange={(e) => {
                        const next = [...editing.subcategories];
                        next[idx] = { ...sub, ar: e.target.value };
                        setEditing({ ...editing, subcategories: next });
                      }}
                      className="sm:col-span-2 px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          subcategories: editing.subcategories.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 mx-auto" />
                    </button>
                  </div>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#10243A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>
                  {language === 'fr'
                    ? 'Catégorie publiée sur le site public'
                    : 'نشر الفئة على الموقع العام'}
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
        title={language === 'fr' ? 'Supprimer cette catégorie ?' : 'حذف الفئة؟'}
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
