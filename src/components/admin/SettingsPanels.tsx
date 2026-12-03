import { RefreshCw, Save, ShieldCheck, Trash2, UserPlus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  deleteAdminInviteRecord,
  ensureInitialFirestoreSeed,
  saveAdminInvite,
  saveCompanySettingsRecord,
  saveSeoSettingsRecord,
  updateAdminProfileRole,
} from '../../lib/firestoreService';
import {
  AdminInviteRecord,
  AdminProfileRecord,
  AdminRole,
  CompanySettingsRecord,
  Language,
  MediaAssetRecord,
  SeoSettingsRecord,
} from '../../shared/catalogTypes';
import { ConfirmDialog, ImageUploaderField, SaveBanner, StatusBadge } from './AdminSharedUI';

// --- 1. Company Information Panel ---
export function CompanyInfoPanel({
  language,
  settings,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: {
  language: Language;
  settings: CompanySettingsRecord;
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}) {
  const [form, setForm] = useState<CompanySettingsRecord>(settings);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveCompanySettingsRecord(form);
      await onRefresh();
      setToast(language === 'fr' ? 'Informations société enregistrées.' : 'تم حفظ بيانات الشركة.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Informations de l’Entreprise' : 'معلومات الشركة'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Nom commercial, logo officiel et description affichés dans l’en-tête et le pied de page.'
              : 'الاسم التجاري والشعار والوصف المعروض في رأس وتذييل الموقع.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Nom de l’entreprise (FR)' : 'اسم الشركة (FR)'}
            </label>
            <input
              type="text"
              required
              value={form.companyNameFr}
              onChange={(e) => setForm({ ...form, companyNameFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Nom de l’entreprise (AR)' : 'اسم الشركة (AR)'}
            </label>
            <input
              type="text"
              dir="rtl"
              required
              value={form.companyNameAr}
              onChange={(e) => setForm({ ...form, companyNameAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <ImageUploaderField
          label={language === 'fr' ? 'Logo de l’entreprise' : 'شعار الشركة'}
          value={form.logoUrl}
          folder="general"
          language={language}
          mediaAssets={mediaAssets}
          onChange={(url) => setForm({ ...form, logoUrl: url })}
          onMediaAdded={onMediaAdded}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Description courte (FR)' : 'الوصف المختصر (FR)'}
            </label>
            <textarea
              rows={3}
              value={form.shortDescriptorFr}
              onChange={(e) => setForm({ ...form, shortDescriptorFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Description courte (AR)' : 'الوصف المختصر (AR)'}
            </label>
            <textarea
              rows={3}
              dir="rtl"
              value={form.shortDescriptorAr}
              onChange={(e) => setForm({ ...form, shortDescriptorAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'fr' ? 'Enregistrer' : 'حفظ'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

// --- 2. Contact Settings Panel ---
export function ContactSettingsPanel({
  language,
  settings,
  onRefresh,
}: {
  language: Language;
  settings: CompanySettingsRecord;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState<CompanySettingsRecord>(settings);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveCompanySettingsRecord(form);
      await onRefresh();
      setToast(language === 'fr' ? 'Coordonnées mises à jour.' : 'تم تحديث بيانات الاتصال.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Paramètres de Contact' : 'إعدادات التواصل'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Téléphone, WhatsApp, adresse, Google Maps, horaires et réseaux sociaux.'
              : 'الهاتف، واتساب، العنوان، خرائط جوجل، ساعات العمل وروابط التواصل.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Téléphone' : 'الهاتف'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Numéro WhatsApp (sans +)' : 'رقم واتساب (بدون +)'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">Email</label>
            <input
              type="email"
              dir="ltr"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Adresse (FR)' : 'العنوان (FR)'}
            </label>
            <input
              type="text"
              value={form.addressFr}
              onChange={(e) => setForm({ ...form, addressFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Adresse (AR)' : 'العنوان (AR)'}
            </label>
            <input
              type="text"
              dir="rtl"
              value={form.addressAr}
              onChange={(e) => setForm({ ...form, addressAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Ville (FR)' : 'المدينة (FR)'}
            </label>
            <input
              type="text"
              value={form.cityFr}
              onChange={(e) => setForm({ ...form, cityFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Ville (AR)' : 'المدينة (AR)'}
            </label>
            <input
              type="text"
              dir="rtl"
              value={form.cityAr}
              onChange={(e) => setForm({ ...form, cityAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Pays (FR)' : 'البلد (FR)'}
            </label>
            <input
              type="text"
              value={form.countryFr}
              onChange={(e) => setForm({ ...form, countryFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Pays (AR)' : 'البلد (AR)'}
            </label>
            <input
              type="text"
              dir="rtl"
              value={form.countryAr}
              onChange={(e) => setForm({ ...form, countryAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Horaires d’ouverture (FR)' : 'أوقات العمل (FR)'}
            </label>
            <input
              type="text"
              value={form.businessHoursFr}
              onChange={(e) => setForm({ ...form, businessHoursFr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Horaires d’ouverture (AR)' : 'أوقات العمل (AR)'}
            </label>
            <input
              type="text"
              dir="rtl"
              value={form.businessHoursAr}
              onChange={(e) => setForm({ ...form, businessHoursAr: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              Google Maps URL
            </label>
            <input
              type="url"
              dir="ltr"
              value={form.googleMapsUrl}
              onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">Lat</label>
              <input
                type="text"
                dir="ltr"
                value={form.mapLat}
                onChange={(e) => setForm({ ...form, mapLat: e.target.value })}
                className="w-full px-2.5 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">Lng</label>
              <input
                type="text"
                dir="ltr"
                value={form.mapLng}
                onChange={(e) => setForm({ ...form, mapLng: e.target.value })}
                className="w-full px-2.5 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">Facebook URL</label>
            <input
              type="url"
              dir="ltr"
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">Instagram URL</label>
            <input
              type="url"
              dir="ltr"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">LinkedIn URL</label>
            <input
              type="url"
              dir="ltr"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'fr' ? 'Enregistrer' : 'حفظ'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

// --- 3. SEO Settings Panel ---
const SEO_PAGES: Array<SeoSettingsRecord['pageKey']> = [
  'home',
  'about',
  'products',
  'categories',
  'brands',
  'contact',
];

export function SeoSettingsPanel({
  language,
  seoRecords,
  mediaAssets,
  onRefresh,
  onMediaAdded,
}: {
  language: Language;
  seoRecords: SeoSettingsRecord[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onMediaAdded: (asset: MediaAssetRecord) => void;
}) {
  const [pageKey, setPageKey] = useState<SeoSettingsRecord['pageKey']>('home');
  const [form, setForm] = useState<SeoSettingsRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const match = seoRecords.find((s) => s.pageKey === pageKey);
    setForm(
      match || {
        id: pageKey,
        pageKey,
        titleFr: '',
        titleAr: '',
        descriptionFr: '',
        descriptionAr: '',
        ogTitleFr: '',
        ogTitleAr: '',
        ogDescriptionFr: '',
        ogDescriptionAr: '',
        ogImage: '',
      }
    );
  }, [pageKey, seoRecords]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      await saveSeoSettingsRecord(form);
      await onRefresh();
      setToast(language === 'fr' ? 'Métadonnées SEO enregistrées.' : 'تم حفظ إعدادات SEO.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Gestion SEO & Open Graph' : 'إعدادات السيو (SEO)'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Personnalisez les titres, méta-descriptions et images de partage par page.'
              : 'تخصيص العناوين والأوصاف وصور المشاركة لكل صفحة باللغتين.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <div className="flex flex-wrap gap-2">
        {SEO_PAGES.map((pk) => (
          <button
            key={pk}
            type="button"
            onClick={() => setPageKey(pk)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer uppercase ${
              pageKey === pk
                ? 'bg-[#10243A] text-white border-[#10243A]'
                : 'bg-white text-[#10243A] border-slate-200 hover:bg-[#F4F6F8]'
            }`}
          >
            {pk}
          </button>
        ))}
      </div>

      {form && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                Meta Title (FR)
              </label>
              <input
                type="text"
                value={form.titleFr}
                onChange={(e) => setForm({ ...form, titleFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                Meta Title (AR)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.titleAr}
                onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                Meta Description (FR)
              </label>
              <textarea
                rows={2}
                value={form.descriptionFr}
                onChange={(e) => setForm({ ...form, descriptionFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                Meta Description (AR)
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={form.descriptionAr}
                onChange={(e) => setForm({ ...form, descriptionAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                OG Title (FR)
              </label>
              <input
                type="text"
                value={form.ogTitleFr}
                onChange={(e) => setForm({ ...form, ogTitleFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                OG Title (AR)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.ogTitleAr}
                onChange={(e) => setForm({ ...form, ogTitleAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                OG Description (FR)
              </label>
              <input
                type="text"
                value={form.ogDescriptionFr}
                onChange={(e) => setForm({ ...form, ogDescriptionFr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">
                OG Description (AR)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.ogDescriptionAr}
                onChange={(e) => setForm({ ...form, ogDescriptionAr: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <ImageUploaderField
            label={language === 'fr' ? 'Image de partage social (OG Image)' : 'صورة المشاركة الاجتماعية'}
            value={form.ogImage}
            folder="general"
            language={language}
            mediaAssets={mediaAssets}
            onChange={(url) => setForm({ ...form, ogImage: url })}
            onMediaAdded={onMediaAdded}
          />

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{language === 'fr' ? 'Enregistrer' : 'حفظ'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// --- 4. Admin Users Panel ---
export function AdminUsersPanel({
  language,
  currentProfile,
  profiles,
  invites,
  onRefresh,
}: {
  language: Language;
  currentProfile: AdminProfileRecord;
  profiles: AdminProfileRecord[];
  invites: AdminInviteRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<AdminRole>('admin');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteInvite, setDeleteInvite] = useState<AdminInviteRecord | null>(null);

  const isSuperAdmin = currentProfile.role === 'super_admin';

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || !inviteEmail.trim()) return;
    setSubmitting(true);
    try {
      await saveAdminInvite({
        email: inviteEmail,
        fullName: inviteName || inviteEmail.split('@')[0],
        role: inviteRole,
        active: true,
        invitedBy: currentProfile.email,
      });
      setInviteEmail('');
      setInviteName('');
      await onRefresh();
      setToast(language === 'fr' ? 'Administrateur autorisé.' : 'تمت إضافة المسؤول بنجاح.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Utilisateurs Administrateurs' : 'حسابات المسؤولين'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'L’inscription publique est désactivée. Seuls les comptes autorisés ici peuvent se connecter.'
              : 'التسجيل العام معطّل. فقط الحسابات المصرح لها هنا يمكنها دخول لوحة الإدارة.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      {isSuperAdmin && (
        <form
          onSubmit={handleInvite}
          className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Email administrateur *' : 'البريد الإلكتروني *'}
            </label>
            <input
              type="email"
              required
              dir="ltr"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="admin@stesamgold.ma"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Nom complet' : 'الاسم الكامل'}
            </label>
            <input
              type="text"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Rôle' : 'الصلاحية'}
            </label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as AdminRole)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
            >
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{language === 'fr' ? 'Autoriser' : 'منح الصلاحية'}</span>
          </button>
        </form>
      )}

      {/* Active Profiles */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2 bg-[#F4F6F8]">
          <ShieldCheck className="w-4 h-4 text-[#1769AA]" />
          <h3 className="text-xs font-bold text-[#10243A]">
            {language === 'fr' ? 'Comptes actifs' : 'الحسابات المفعّلة'}
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {profiles.map((p) => (
            <div key={p.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-bold text-[#10243A]">{p.fullName}</p>
                <p className="text-slate-500" dir="ltr">
                  {p.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge label={p.role} tone={p.role === 'super_admin' ? 'info' : 'neutral'} />
                <StatusBadge
                  label={p.active ? (language === 'fr' ? 'Actif' : 'مفعل') : 'Inactif'}
                  tone={p.active ? 'success' : 'danger'}
                />
                {isSuperAdmin && p.uid !== currentProfile.uid && (
                  <button
                    type="button"
                    onClick={async () => {
                      await updateAdminProfileRole(p.uid, { role: p.role, active: !p.active });
                      await onRefresh();
                    }}
                    className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                  >
                    {p.active
                      ? language === 'fr'
                        ? 'Désactiver'
                        : 'تعطيل'
                      : language === 'fr'
                      ? 'Activer'
                      : 'تفعيل'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invited Emails */}
      {invites.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 bg-[#F4F6F8]">
            <h3 className="text-xs font-bold text-[#10243A]">
              {language === 'fr' ? 'Invitations & Accès autorisés' : 'الدعوات المصرح لها'}
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {invites.map((inv) => (
              <div key={inv.id} className="px-5 py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-[#10243A]">{inv.fullName}</p>
                  <p className="text-slate-500" dir="ltr">
                    {inv.email} · {inv.role}
                  </p>
                </div>
                {isSuperAdmin && (
                  <button
                    type="button"
                    onClick={() => setDeleteInvite(inv)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteInvite)}
        title={language === 'fr' ? 'Révoquer cette invitation ?' : 'إلغاء صلاحية هذا البريد؟'}
        message={deleteInvite?.email || ''}
        confirmLabel={language === 'fr' ? 'Révoquer' : 'إلغاء الصلاحية'}
        cancelLabel={language === 'fr' ? 'Annuler' : 'تراجع'}
        onConfirm={async () => {
          if (!deleteInvite) return;
          await deleteAdminInviteRecord(deleteInvite.email);
          setDeleteInvite(null);
          await onRefresh();
        }}
        onCancel={() => setDeleteInvite(null)}
      />
    </div>
  );
}

// --- 5. General Settings Panel ---
export function GeneralSettingsPanel({
  language,
  settings,
  adminEmail,
  onRefresh,
}: {
  language: Language;
  settings: CompanySettingsRecord;
  adminEmail: string;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState<CompanySettingsRecord>(settings);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveCompanySettingsRecord(form);
      await onRefresh();
      setToast(language === 'fr' ? 'Paramètres généraux enregistrés.' : 'تم حفظ الإعدادات العامة.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleReseed = async () => {
    setSeeding(true);
    try {
      await ensureInitialFirestoreSeed(adminEmail, true);
      await onRefresh();
      setToast(language === 'fr' ? 'Catalogue initial synchronisé.' : 'تمت مزامنة البيانات الأساسية.');
      setTimeout(() => setToast(null), 2500);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Paramètres Généraux' : 'الإعدادات العامة'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Devise, langue par défaut, affichage des prix et panier de devis.'
              : 'العملة، اللغة الافتراضية، إظهار الأسعار وتفعيل سلة عروض الأسعار.'}
          </p>
        </div>
        <SaveBanner message={toast} />
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Devise d’affichage' : 'العملة'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value.toUpperCase() })}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">
              {language === 'fr' ? 'Langue par défaut du site' : 'اللغة الافتراضية للموقع'}
            </label>
            <select
              value={form.defaultLanguage}
              onChange={(e) =>
                setForm({ ...form, defaultLanguage: e.target.value as Language })
              }
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
            >
              <option value="fr">Français (LTR)</option>
              <option value="ar">العربية (RTL)</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-2.5 text-xs font-semibold text-[#10243A] cursor-pointer">
            <input
              type="checkbox"
              checked={form.showPrices}
              onChange={(e) => setForm({ ...form, showPrices: e.target.checked })}
            />
            <span>
              {language === 'fr'
                ? 'Afficher les prix en MAD sur les cartes produits'
                : 'إظهار الأسعار بالدرهم المغربي على بطاقات المنتجات'}
            </span>
          </label>

          <label className="flex items-center gap-2.5 text-xs font-semibold text-[#10243A] cursor-pointer">
            <input
              type="checkbox"
              checked={form.enableQuoteCart}
              onChange={(e) => setForm({ ...form, enableQuoteCart: e.target.checked })}
            />
            <span>
              {language === 'fr'
                ? 'Activer la liste et le formulaire de demande de devis'
                : 'تفعيل قائمة ونموذج طلب عرض السعر'}
            </span>
          </label>

          <label className="flex items-center gap-2.5 text-xs font-semibold text-[#10243A] cursor-pointer">
            <input
              type="checkbox"
              checked={form.maintenanceMode}
              onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })}
            />
            <span>
              {language === 'fr'
                ? 'Afficher une bannière de maintenance sur le site public'
                : 'عرض شريط تنبيه الصيانة على الموقع العام'}
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            disabled={seeding}
            onClick={handleReseed}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${seeding ? 'animate-spin' : ''}`} />
            <span>
              {language === 'fr'
                ? 'Réinitialiser le catalogue de base'
                : 'إعادة مزامنة البيانات الافتراضية'}
            </span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'fr' ? 'Enregistrer' : 'حفظ'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
