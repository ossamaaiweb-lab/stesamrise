import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, Upload, X } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { saveProductRecord } from '../../lib/firestoreService';
import {
  downloadProductExcelTemplate,
  ParsedExcelProductRow,
  parseProductsExcelFile,
  ProductDraft,
} from '../../lib/productExcelImport';
import { Category, Language, PartnerBrand } from '../../shared/catalogTypes';

interface ProductExcelImportModalProps {
  open: boolean;
  language: Language;
  categories: Category[];
  brands: PartnerBrand[];
  onClose: () => void;
  onImported: (count: number) => Promise<void>;
  onFillForm: (draft: ProductDraft) => void;
}

export function ProductExcelImportModal({
  open,
  language,
  categories,
  brands,
  onClose,
  onImported,
  onFillForm,
}: ProductExcelImportModalProps) {
  const [rows, setRows] = useState<ParsedExcelProductRow[]>([]);
  const [fileName, setFileName] = useState('');
  const [parseError, setParseError] = useState('');
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState({ done: 0, total: 0 });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const isFr = language === 'fr';
  const validRows = rows.filter((r) => r.errors.length === 0);
  const invalidRows = rows.filter((r) => r.errors.length > 0);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setParseError('');
    setFileName(file.name);
    try {
      const parsed = await parseProductsExcelFile(file, categories, brands);
      if (parsed.length === 0) {
        setParseError(
          isFr
            ? 'Aucune ligne de produit trouvée dans ce fichier.'
            : 'لم يتم العثور على أي سطور منتجات في هذا الملف.'
        );
      }
      setRows(parsed);
    } catch (err) {
      setRows([]);
      setParseError(
        (err as Error).message ||
          (isFr ? 'Impossible de lire ce fichier Excel.' : 'تعذر قراءة ملف Excel هذا.')
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleImportAll = async () => {
    if (validRows.length === 0 || importing) return;
    setImporting(true);
    setParseError('');
    setImportProgress({ done: 0, total: validRows.length });
    let importedCount = 0;

    try {
      for (const item of validRows) {
        await saveProductRecord(item.draft, item.draft.galleryImages || []);
        importedCount += 1;
        setImportProgress({ done: importedCount, total: validRows.length });
      }
      await onImported(importedCount);
      setRows([]);
      setFileName('');
      onClose();
    } catch (err) {
      setParseError(
        (err as Error).message ||
          (isFr
            ? `Erreur lors de l'import (${importedCount}/${validRows.length} importés).`
            : `حدث خطأ أثناء الاستيراد (${importedCount}/${validRows.length}).`)
      );
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#10243A]">
                {isFr ? 'Importer des produits depuis Excel' : 'استيراد المنتجات من ملف Excel'}
              </h3>
              <p className="text-[11px] text-slate-500">
                {isFr
                  ? 'Formats acceptés : .xlsx, .xls, .csv — import direct ou remplissage du formulaire'
                  : 'الصيغ المدعومة: .xlsx, .xls, .csv — استيراد مباشر أو تعبئة النموذج'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={importing}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-600">
              <p className="font-semibold text-[#10243A]">
                {isFr ? '1. Modèle Excel recommandé' : '1. نموذج Excel جاهز'}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isFr
                  ? 'Colonnes : reference, nameFr, nameAr, categoryId, brandId, priceMad, stockQuantity, shortDescriptionFr...'
                  : 'الأعمدة: reference, nameFr, nameAr, categoryId, brandId, priceMad, stockQuantity...'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadProductExcelTemplate(categories, brands)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#10243A] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer shrink-0"
            >
              <Download className="w-4 h-4 text-[#1769AA]" />
              <span>{isFr ? 'Télécharger modèle .xlsx' : 'تحميل نموذج .xlsx'}</span>
            </button>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
              className="w-full py-7 px-4 border-2 border-dashed border-slate-300 hover:border-[#1769AA] hover:bg-[#1769AA]/5 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Upload className="w-6 h-6 text-[#1769AA]" />
              <span className="text-xs font-semibold text-[#10243A]">
                {fileName
                  ? `${isFr ? 'Fichier sélectionné :' : 'الملف المختار:'} ${fileName}`
                  : isFr
                  ? 'Cliquez pour choisir un fichier Excel (.xlsx, .xls, .csv)'
                  : 'اضغط لاختيار ملف Excel (.xlsx, .xls, .csv)'}
              </span>
            </button>
          </div>

          {parseError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{parseError}</span>
            </div>
          )}

          {rows.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {validRows.length} {isFr ? 'prêt(s)' : 'جاهز'}
                  </span>
                  {invalidRows.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {invalidRows.length} {isFr ? 'avec erreur' : 'بها أخطاء'}
                    </span>
                  )}
                </div>
                {importing && (
                  <span className="text-xs font-semibold text-[#1769AA]">
                    {isFr ? 'Importation...' : 'جاري الاستيراد...'} {importProgress.done}/{importProgress.total}
                  </span>
                )}
              </div>

              <div className="border border-slate-200 rounded-xl overflow-x-auto max-h-64">
                <table className="w-full text-start text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 text-start">#</th>
                      <th className="px-3 py-2 text-start">SKU</th>
                      <th className="px-3 py-2 text-start">{isFr ? 'Nom (FR)' : 'الاسم'}</th>
                      <th className="px-3 py-2 text-start">{isFr ? 'Catégorie' : 'الفئة'}</th>
                      <th className="px-3 py-2 text-start">{isFr ? 'Prix MAD' : 'السعر'}</th>
                      <th className="px-3 py-2 text-start">{isFr ? 'Stock' : 'المخزون'}</th>
                      <th className="px-3 py-2 text-start">{isFr ? 'Action / État' : 'الحالة'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {rows.map((r) => {
                      const hasErr = r.errors.length > 0;
                      return (
                        <tr key={r.rowNumber} className={hasErr ? 'bg-red-50/40' : 'bg-white'}>
                          <td className="px-3 py-2 text-slate-400">{r.rowNumber}</td>
                          <td className="px-3 py-2 font-mono font-semibold text-[#10243A]">
                            {r.draft.reference || '—'}
                          </td>
                          <td className="px-3 py-2 text-[#10243A] max-w-[200px] truncate">
                            {r.draft.name.fr || '—'}
                          </td>
                          <td className="px-3 py-2 text-slate-500">{r.draft.categoryId}</td>
                          <td className="px-3 py-2 font-semibold">{r.draft.priceMad}</td>
                          <td className="px-3 py-2">{r.draft.stockQuantity}</td>
                          <td className="px-3 py-2">
                            {hasErr ? (
                              <span className="text-[11px] text-red-600 font-medium">
                                {r.errors.join(', ')}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  onFillForm(r.draft);
                                  onClose();
                                }}
                                className="text-[11px] font-semibold text-[#1769AA] hover:underline cursor-pointer"
                              >
                                {isFr ? 'Remplir formulaire' : 'تعبئة النموذج'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={importing}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200/70 rounded-lg cursor-pointer"
          >
            {isFr ? 'Fermer' : 'إغلاق'}
          </button>
          <button
            type="button"
            onClick={handleImportAll}
            disabled={validRows.length === 0 || importing}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-lg cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>
              {isFr
                ? `Importer (${validRows.length})`
                : `استيراد الكل (${validRows.length})`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
