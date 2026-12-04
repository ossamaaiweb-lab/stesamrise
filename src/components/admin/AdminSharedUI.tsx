import {
  AlertTriangle,
  Check,
  Image as ImageIcon,
  Search,
  Upload,
  X,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { uploadOptimizedImage } from '../../lib/mediaUpload';
import { Language, MediaAssetRecord, MediaFolder } from '../../shared/catalogTypes';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10243A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
              danger ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#10243A]">{title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
              {message}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-[#F4F6F8] hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`px-4 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer disabled:opacity-60 ${
              danger
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-[#10243A] hover:bg-[#1769AA]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

interface MediaPickerModalProps {
  open: boolean;
  language: Language;
  mediaAssets: MediaAssetRecord[];
  onSelect: (url: string) => void;
  onClose: () => void;
}

export function MediaPickerModal({
  open,
  language,
  mediaAssets,
  onSelect,
  onClose,
}: MediaPickerModalProps) {
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState<'all' | MediaFolder>('all');

  if (!open) return null;

  const filtered = mediaAssets.filter((m) => {
    if (folder !== 'all' && m.folder !== folder) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        m.fileName.toLowerCase().includes(q) ||
        m.url.toLowerCase().includes(q) ||
        m.folder.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10243A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#10243A]">
            {language === 'fr'
              ? 'Choisir une image depuis la médiathèque'
              : 'اختيار صورة من مكتبة الوسائط'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-[#F4F6F8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                language === 'fr' ? 'Rechercher une image...' : 'بحث عن صورة...'
              }
              className="w-full ps-9 pe-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
            />
          </div>
          <select
            value={folder}
            onChange={(e) => setFolder(e.target.value as 'all' | MediaFolder)}
            className="px-3 py-2 text-xs font-semibold bg-[#F4F6F8] border border-slate-200 rounded-lg"
          >
            <option value="all">{language === 'fr' ? 'Tous les dossiers' : 'كل المجلدات'}</option>
            <option value="products">{language === 'fr' ? 'Produits' : 'المنتجات'}</option>
            <option value="categories">{language === 'fr' ? 'Catégories' : 'الفئات'}</option>
            <option value="brands">{language === 'fr' ? 'Marques' : 'العلامات'}</option>
            <option value="homepage">{language === 'fr' ? 'Accueil' : 'الرئيسية'}</option>
            <option value="general">{language === 'fr' ? 'Général' : 'عام'}</option>
          </select>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filtered.map((asset) => (
              <button
                key={asset.id}
                type="button"
                onClick={() => {
                  onSelect(asset.url);
                  onClose();
                }}
                className="group border border-slate-200 hover:border-[#1769AA] rounded-xl overflow-hidden bg-[#F4F6F8] text-start transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-white overflow-hidden flex items-center justify-center p-1.5">
                  <img
                    src={asset.url}
                    alt={asset.fileName}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2.5 border-t border-slate-100">
                  <p className="text-xs font-semibold text-[#10243A] truncate">
                    {asset.fileName}
                  </p>
                  <p className="text-[11px] text-slate-500">{asset.folder}</p>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full py-12 text-center text-xs text-slate-500">
                {language === 'fr' ? 'Aucune image trouvée.' : 'لم يتم العثور على صور.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ImageUploaderFieldProps {
  label: string;
  value: string;
  folder: MediaFolder;
  language: Language;
  mediaAssets: MediaAssetRecord[];
  onChange: (url: string) => void;
  onMediaAdded?: (asset: MediaAssetRecord) => void;
}

export function ImageUploaderField({
  label,
  value,
  folder,
  language,
  mediaAssets,
  onChange,
  onMediaAdded,
}: ImageUploaderFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    setProgress(5);
    try {
      const result = await uploadOptimizedImage(file, folder, setProgress);
      onChange(result.url);
      onMediaAdded?.(result.assetRecord);
    } catch (err) {
      setError((err as Error).message || 'Upload error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#10243A]">{label}</label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 bg-[#F4F6F8] border border-slate-200 rounded-xl">
        <div className="w-20 h-16 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            <img src={value} alt={label} className="w-full h-full object-contain" />
          ) : (
            <ImageIcon className="w-5 h-5 text-slate-400" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>
                {uploading
                  ? `${progress}%`
                  : language === 'fr'
                  ? 'Téléverser une image'
                  : 'رفع صورة'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#10243A] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>{language === 'fr' ? 'Médiathèque' : 'مكتبة الصور'}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
              >
                {language === 'fr' ? 'Retirer' : 'إزالة'}
              </button>
            )}
          </div>

          {uploading && (
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F28C28] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... ou /assets/..."
            dir="ltr"
            className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
          />

          {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        language={language}
        mediaAssets={mediaAssets}
        onSelect={onChange}
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}

export function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}) {
  const cls =
    tone === 'success'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : tone === 'warning'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : tone === 'danger'
      ? 'bg-red-50 text-red-700 border-red-200'
      : tone === 'info'
      ? 'bg-sky-50 text-[#1769AA] border-sky-200'
      : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold border rounded-md ${cls}`}>
      {label}
    </span>
  );
}

export function SaveBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg">
      <Check className="w-4 h-4 text-emerald-600" />
      <span>{message}</span>
    </div>
  );
}
