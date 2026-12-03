import { ArrowDown, ArrowUp, ChevronDown, ChevronUp, Eye, EyeOff, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { saveHomepageSection } from '../../lib/firestoreService';
import {
  Category,
  HomepageSectionConfig,
  Language,
  MediaAssetRecord,
  Product,
} from '../../shared/catalogTypes';
import { ImageUploaderField, SaveBanner } from './AdminSharedUI';

interface HomepageManagerPanelProps {
  language: Language;
  sections: HomepageSectionConfig[];
  products: Product[];
  categories: Category[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}

export function HomepageManagerPanel({
  language,
  sections,
  products,
  categories,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: HomepageManagerPanelProps) {
  const [localSections, setLocalSections] = useState<HomepageSectionConfig[]>(sections);
  const [expandedId, setExpandedId] = useState<string>(sections[0]?.id || 'hero');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setLocalSections([...sections].sort((a, b) => a.displayOrder - b.displayOrder));
  }, [sections]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const sectionTitle = (sec: HomepageSectionConfig) => {
    const names: Record<HomepageSectionConfig['sectionKey'], { fr: string; ar: string }> = {
      hero: { fr: 'Bannière Hero Principale', ar: 'البانر الرئيسي (Hero)' },
      categories: { fr: 'Catégories en vedette', ar: 'الفئات المميزة' },
      why_us: { fr: 'Pourquoi nous choisir', ar: 'لماذا تختاروننا' },
      featured_products: { fr: 'Produits phares', ar: 'المنتجات المختارة' },
      promo_banner: { fr: 'Bannière Promotionnelle', ar: 'شريط العروض الترويجية' },
      about_preview: { fr: 'Aperçu À propos', ar: 'لمحة عن الشركة' },
      cta_banner: { fr: 'Bannière Appel à l’action', ar: 'شريط الدعوة للتواصل' },
    };
    return names[sec.sectionKey]?.[language] || sec.sectionKey;
  };

  const updateLocal = (id: string, patch: Partial<HomepageSectionConfig>) => {
    setLocalSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleSaveSection = async (sec: HomepageSectionConfig) => {
    setSavingId(sec.id);
    try {
      await saveHomepageSection(sec);
      await onRefresh();
      showToast(language === 'fr' ? 'Section enregistrée.' : 'تم حفظ القسم.');
    } finally {
      setSavingId(null);
    }
  };

  const handleMove = async (idx: number, delta: -1 | 1) => {
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= localSections.length) return;
    const reordered = [...localSections];
    [reordered[idx], reordered[targetIdx]] = [reordered[targetIdx], reordered[idx]];
    const updated = reordered.map((sec, i) => ({ ...sec, displayOrder: i + 1 }));
    setLocalSections(updated);
    await Promise.all(updated.map((s) => saveHomepageSection(s)));
    await onRefresh();
    showToast(language === 'fr' ? 'Ordre des sections mis à jour.' : 'تم تحديث ترتيب الأقسام.');
  };

  const handleToggleVisible = async (sec: HomepageSectionConfig) => {
    const next = { ...sec, visible: !sec.visible };
    updateLocal(sec.id, { visible: next.visible });
    await saveHomepageSection(next);
    await onRefresh();
    showToast(language === 'fr' ? 'Visibilité mise à jour.' : 'تم تحديث الظهور.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Gestion de la Page d’Accueil' : 'إدارة الصفحة الرئيسية'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Modifiez les textes FR/AR, images, boutons, visibilité et ordre des sections.'
              : 'تعديل النصوص والصور والأزرار وترتيب وظهور أقسام الصفحة الرئيسية.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <div className="space-y-4">
        {localSections.map((sec, idx) => {
          const isExpanded = expandedId === sec.id;
          return (
            <div
              key={sec.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-[#F4F6F8]/70 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="font-tech text-xs font-bold px-2 py-0.5 bg-[#10243A] text-white rounded">
                    #{sec.displayOrder}
                  </span>
                  <h3 className="text-sm font-bold text-[#10243A]">{sectionTitle(sec)}</h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === localSections.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleVisible(sec)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      sec.visible
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}
                  >
                    {sec.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>
                      {sec.visible
                        ? language === 'fr'
                          ? 'Visible'
                          : 'ظاهر'
                        : language === 'fr'
                        ? 'Masqué'
                        : 'مخفي'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : sec.id)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-[#10243A] cursor-pointer"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="p-5 space-y-4">
                  {(sec.sectionKey === 'hero' ||
                    sec.sectionKey === 'about_preview' ||
                    sec.sectionKey === 'promo_banner') && (
                    <ImageUploaderField
                      label={language === 'fr' ? 'Image de section' : 'صورة القسم'}
                      value={sec.bgImage || ''}
                      folder="homepage"
                      language={language}
                      mediaAssets={mediaAssets}
                      onChange={(url) => updateLocal(sec.id, { bgImage: url })}
                      onMediaAdded={onMediaAdded}
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Sur-titre / Eyebrow (FR)' : 'العنوان العلوي (FR)'}
                      </label>
                      <input
                        type="text"
                        value={sec.eyebrowFr || ''}
                        onChange={(e) => updateLocal(sec.id, { eyebrowFr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Sur-titre / Eyebrow (AR)' : 'العنوان العلوي (AR)'}
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={sec.eyebrowAr || ''}
                        onChange={(e) => updateLocal(sec.id, { eyebrowAr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Titre principal (FR)' : 'العنوان الرئيسي (FR)'}
                      </label>
                      <input
                        type="text"
                        value={sec.titleFr}
                        onChange={(e) => updateLocal(sec.id, { titleFr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Titre principal (AR)' : 'العنوان الرئيسي (AR)'}
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={sec.titleAr}
                        onChange={(e) => updateLocal(sec.id, { titleAr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Sous-titre (FR)' : 'النص الفرعي (FR)'}
                      </label>
                      <textarea
                        rows={2}
                        value={sec.subtitleFr || ''}
                        onChange={(e) => updateLocal(sec.id, { subtitleFr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#10243A] mb-1">
                        {language === 'fr' ? 'Sous-titre (AR)' : 'النص الفرعي (AR)'}
                      </label>
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={sec.subtitleAr || ''}
                        onChange={(e) => updateLocal(sec.id, { subtitleAr: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  {sec.sectionKey === 'about_preview' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#10243A] mb-1">
                          {language === 'fr' ? 'Texte détaillé (FR)' : 'النص التفصيلي (FR)'}
                        </label>
                        <textarea
                          rows={3}
                          value={sec.bodyFr || ''}
                          onChange={(e) => updateLocal(sec.id, { bodyFr: e.target.value })}
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#10243A] mb-1">
                          {language === 'fr' ? 'Texte détaillé (AR)' : 'النص التفصيلي (AR)'}
                        </label>
                        <textarea
                          rows={3}
                          dir="rtl"
                          value={sec.bodyAr || ''}
                          onChange={(e) => updateLocal(sec.id, { bodyAr: e.target.value })}
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  {(sec.sectionKey === 'hero' ||
                    sec.sectionKey === 'promo_banner' ||
                    sec.sectionKey === 'about_preview' ||
                    sec.sectionKey === 'cta_banner') && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F4F6F8] p-3.5 rounded-xl">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                          Bouton 1 (FR)
                        </label>
                        <input
                          type="text"
                          value={sec.primaryBtnLabelFr || ''}
                          onChange={(e) =>
                            updateLocal(sec.id, { primaryBtnLabelFr: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                          Bouton 1 (AR)
                        </label>
                        <input
                          type="text"
                          dir="rtl"
                          value={sec.primaryBtnLabelAr || ''}
                          onChange={(e) =>
                            updateLocal(sec.id, { primaryBtnLabelAr: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                          Lien Bouton 1
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={sec.primaryBtnLink || ''}
                          onChange={(e) => updateLocal(sec.id, { primaryBtnLink: e.target.value })}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                        />
                      </div>

                      {(sec.sectionKey === 'hero' || sec.sectionKey === 'cta_banner') && (
                        <>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                              Bouton 2 (FR)
                            </label>
                            <input
                              type="text"
                              value={sec.secondaryBtnLabelFr || ''}
                              onChange={(e) =>
                                updateLocal(sec.id, { secondaryBtnLabelFr: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                              Bouton 2 (AR)
                            </label>
                            <input
                              type="text"
                              dir="rtl"
                              value={sec.secondaryBtnLabelAr || ''}
                              onChange={(e) =>
                                updateLocal(sec.id, { secondaryBtnLabelAr: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#10243A] mb-1">
                              Lien Bouton 2
                            </label>
                            <input
                              type="text"
                              dir="ltr"
                              value={sec.secondaryBtnLink || ''}
                              onChange={(e) =>
                                updateLocal(sec.id, { secondaryBtnLink: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {sec.sectionKey === 'featured_products' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-[#10243A]">
                        {language === 'fr'
                          ? 'Produits sélectionnés pour la page d’accueil'
                          : 'المنتجات المختارة للعرض في الرئيسية'}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto p-3 bg-[#F4F6F8] rounded-xl border border-slate-200">
                        {products.map((p) => {
                          const checked = (sec.featuredProductIds || []).includes(p.id);
                          return (
                            <label
                              key={p.id}
                              className="inline-flex items-center gap-2 text-xs text-[#10243A] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const curr = sec.featuredProductIds || [];
                                  const next = e.target.checked
                                    ? [...curr, p.id]
                                    : curr.filter((x) => x !== p.id);
                                  updateLocal(sec.id, { featuredProductIds: next });
                                }}
                              />
                              <span className="truncate">{p.name[language]}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {sec.sectionKey === 'categories' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-[#10243A]">
                        {language === 'fr'
                          ? 'Catégories sélectionnées (laisser vide pour tout afficher)'
                          : 'الفئات المختارة (اتركه فارغاً لعرض الكل)'}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto p-3 bg-[#F4F6F8] rounded-xl border border-slate-200">
                        {categories.map((c) => {
                          const checked = (sec.featuredCategoryIds || []).includes(c.id);
                          return (
                            <label
                              key={c.id}
                              className="inline-flex items-center gap-2 text-xs text-[#10243A] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const curr = sec.featuredCategoryIds || [];
                                  const next = e.target.checked
                                    ? [...curr, c.id]
                                    : curr.filter((x) => x !== c.id);
                                  updateLocal(sec.id, { featuredCategoryIds: next });
                                }}
                              />
                              <span className="truncate">{c.name[language]}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      disabled={savingId === sec.id}
                      onClick={() => handleSaveSection(sec)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{language === 'fr' ? 'Enregistrer la section' : 'حفظ القسم'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
