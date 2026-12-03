import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { saveWebsiteContentRecord } from '../../lib/firestoreService';
import { Language, WebsiteContentItem, WebsiteContentRecord } from '../../shared/catalogTypes';
import { SaveBanner } from './AdminSharedUI';

interface WebsiteContentPanelProps {
  language: Language;
  contentRecords: WebsiteContentRecord[];
  onRefresh: () => Promise<void>;
}

const CONTENT_TABS: Array<{
  key: WebsiteContentRecord['contentKey'];
  fr: string;
  ar: string;
}> = [
  { key: 'about_us', fr: 'À propos / Mission & Vision', ar: 'من نحن / الرسالة والرؤية' },
  { key: 'company_values', fr: 'Valeurs de l’entreprise', ar: 'قيم الشركة' },
  { key: 'services', fr: 'Services & Engagements', ar: 'الخدمات والالتزامات' },
  { key: 'contact_page', fr: 'Textes Page Contact', ar: 'نصوص صفحة اتصل بنا' },
  { key: 'footer_nav', fr: 'Navigation & Pied de page', ar: 'القائمة والتذييل' },
];

export function WebsiteContentPanel({
  language,
  contentRecords,
  onRefresh,
}: WebsiteContentPanelProps) {
  const [activeKey, setActiveKey] = useState<WebsiteContentRecord['contentKey']>('about_us');
  const [draft, setDraft] = useState<WebsiteContentRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const match = contentRecords.find((r) => r.contentKey === activeKey);
    setDraft(
      match
        ? { ...match, items: match.items ? [...match.items] : [] }
        : { id: activeKey, contentKey: activeKey, items: [] }
    );
  }, [activeKey, contentRecords]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      await saveWebsiteContentRecord(draft);
      await onRefresh();
      showToast(language === 'fr' ? 'Contenu CMS enregistré.' : 'تم حفظ محتوى الموقع.');
    } finally {
      setSaving(false);
    }
  };

  const addItem = () => {
    if (!draft) return;
    const nextItem: WebsiteContentItem = {
      id: `item-${Date.now()}`,
      titleFr: '',
      titleAr: '',
      descriptionFr: '',
      descriptionAr: '',
    };
    setDraft({ ...draft, items: [...(draft.items || []), nextItem] });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Gestion du Contenu du Site (CMS)' : 'إدارة محتوى الموقع'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Éditez tous les textes publics en français et en arabe.'
              : 'تعديل كافة النصوص والصفحات باللغتين الفرنسية والعربية.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <div className="flex flex-wrap gap-2">
        {CONTENT_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveKey(tab.key)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
              activeKey === tab.key
                ? 'bg-[#10243A] text-white border-[#10243A]'
                : 'bg-white text-[#10243A] border-slate-200 hover:bg-[#F4F6F8]'
            }`}
          >
            {tab[language]}
          </button>
        ))}
      </div>

      {draft && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                {language === 'fr' ? 'Titre (FR)' : 'العنوان (FR)'}
              </label>
              <input
                type="text"
                value={draft.titleFr || ''}
                onChange={(e) => setDraft({ ...draft, titleFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                {language === 'fr' ? 'Titre (AR)' : 'العنوان (AR)'}
              </label>
              <input
                type="text"
                dir="rtl"
                value={draft.titleAr || ''}
                onChange={(e) => setDraft({ ...draft, titleAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                {language === 'fr' ? 'Sous-titre (FR)' : 'النص الفرعي (FR)'}
              </label>
              <textarea
                rows={2}
                value={draft.subtitleFr || ''}
                onChange={(e) => setDraft({ ...draft, subtitleFr: e.target.value })}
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
                value={draft.subtitleAr || ''}
                onChange={(e) => setDraft({ ...draft, subtitleAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                {language === 'fr' ? 'Contenu / Corps (FR)' : 'المحتوى (FR)'}
              </label>
              <textarea
                rows={3}
                value={draft.bodyFr || ''}
                onChange={(e) => setDraft({ ...draft, bodyFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                {language === 'fr' ? 'Contenu / Corps (AR)' : 'المحتوى (AR)'}
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={draft.bodyAr || ''}
                onChange={(e) => setDraft({ ...draft, bodyAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          {activeKey === 'about_us' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div>
                <label className="block text-xs font-semibold text-[#10243A] mb-1">
                  Mission (FR)
                </label>
                <input
                  type="text"
                  value={draft.missionTitleFr || ''}
                  onChange={(e) => setDraft({ ...draft, missionTitleFr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg mb-2"
                />
                <textarea
                  rows={3}
                  value={draft.missionBodyFr || ''}
                  onChange={(e) => setDraft({ ...draft, missionBodyFr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10243A] mb-1">
                  Mission (AR)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={draft.missionTitleAr || ''}
                  onChange={(e) => setDraft({ ...draft, missionTitleAr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg mb-2"
                />
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.missionBodyAr || ''}
                  onChange={(e) => setDraft({ ...draft, missionBodyAr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#10243A] mb-1">
                  Vision (FR)
                </label>
                <input
                  type="text"
                  value={draft.visionTitleFr || ''}
                  onChange={(e) => setDraft({ ...draft, visionTitleFr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg mb-2"
                />
                <textarea
                  rows={3}
                  value={draft.visionBodyFr || ''}
                  onChange={(e) => setDraft({ ...draft, visionBodyFr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#10243A] mb-1">
                  Vision (AR)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={draft.visionTitleAr || ''}
                  onChange={(e) => setDraft({ ...draft, visionTitleAr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg mb-2"
                />
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.visionBodyAr || ''}
                  onChange={(e) => setDraft({ ...draft, visionBodyAr: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          )}

          {(activeKey === 'company_values' ||
            activeKey === 'services' ||
            activeKey === 'footer_nav') && (
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-[#10243A]">
                  {activeKey === 'footer_nav'
                    ? language === 'fr'
                      ? 'Libellés de navigation'
                      : 'عناصر القائمة'
                    : language === 'fr'
                    ? 'Éléments de la section'
                    : 'عناصر القسم'}
                </h4>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1769AA] bg-sky-50 rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{language === 'fr' ? 'Ajouter' : 'إضافة'}</span>
                </button>
              </div>

              {(draft.items || []).map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-[#F4F6F8] border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 relative"
                >
                  <input
                    type="text"
                    placeholder="Titre / Label (FR)"
                    value={item.titleFr}
                    onChange={(e) => {
                      const next = [...(draft.items || [])];
                      next[idx] = { ...item, titleFr: e.target.value };
                      setDraft({ ...draft, items: next });
                    }}
                    className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    placeholder="العنوان (AR)"
                    value={item.titleAr}
                    onChange={(e) => {
                      const next = [...(draft.items || [])];
                      next[idx] = { ...item, titleAr: e.target.value };
                      setDraft({ ...draft, items: next });
                    }}
                    className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder={activeKey === 'footer_nav' ? 'Chemin (/products)' : 'Description (FR)'}
                    value={item.descriptionFr}
                    onChange={(e) => {
                      const next = [...(draft.items || [])];
                      next[idx] = { ...item, descriptionFr: e.target.value };
                      setDraft({ ...draft, items: next });
                    }}
                    className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      dir={activeKey === 'footer_nav' ? 'ltr' : 'rtl'}
                      placeholder={activeKey === 'footer_nav' ? 'Path (/products)' : 'الوصف (AR)'}
                      value={item.descriptionAr}
                      onChange={(e) => {
                        const next = [...(draft.items || [])];
                        next[idx] = { ...item, descriptionAr: e.target.value };
                        setDraft({ ...draft, items: next });
                      }}
                      className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          items: (draft.items || []).filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-red-600 bg-white border border-slate-200 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end pt-3 border-t border-slate-200">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{language === 'fr' ? 'Enregistrer les modifications' : 'حفظ التغييرات'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
