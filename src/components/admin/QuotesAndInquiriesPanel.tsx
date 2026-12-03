import { Eye, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import {
  deleteInquiryRecord,
  deleteQuoteRecord,
  updateInquiryRecordStatus,
  updateQuoteRecord,
} from '../../lib/firestoreService';
import {
  InquiryStatus,
  Language,
  QuoteStatus,
  StoredInquiry,
  StoredQuote,
} from '../../shared/catalogTypes';
import { ConfirmDialog, SaveBanner, StatusBadge } from './AdminSharedUI';

interface QuotesAndInquiriesPanelProps {
  language: Language;
  quotes: StoredQuote[];
  inquiries: StoredInquiry[];
  onRefresh: () => Promise<void>;
}

const QUOTE_STATUSES: QuoteStatus[] = ['new', 'pending', 'contacted', 'completed', 'cancelled'];
const INQUIRY_STATUSES: InquiryStatus[] = ['new', 'in_progress', 'resolved'];

export function QuotesAndInquiriesPanel({
  language,
  quotes,
  inquiries,
  onRefresh,
}: QuotesAndInquiriesPanelProps) {
  const [subTab, setSubTab] = useState<'quotes' | 'inquiries'>('quotes');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedQuote, setSelectedQuote] = useState<StoredQuote | null>(null);
  const [editStatus, setEditStatus] = useState<QuoteStatus>('new');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'quote' | 'inquiry';
    id: string;
    label: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const statusLabel = (s: string) => {
    const map: Record<string, { fr: string; ar: string }> = {
      new: { fr: 'Nouveau', ar: 'جديد' },
      pending: { fr: 'En attente', ar: 'قيد الانتظار' },
      contacted: { fr: 'Contacté', ar: 'تم التواصل' },
      completed: { fr: 'Terminé', ar: 'مكتمل' },
      cancelled: { fr: 'Annulé', ar: 'ملغى' },
      in_progress: { fr: 'En cours', ar: 'قيد المعالجة' },
      resolved: { fr: 'Traité', ar: 'تمت المعالجة' },
    };
    return map[s]?.[language] || s;
  };

  const statusTone = (s: string) => {
    if (s === 'completed' || s === 'resolved') return 'success' as const;
    if (s === 'cancelled') return 'danger' as const;
    if (s === 'new') return 'info' as const;
    return 'warning' as const;
  };

  const filteredQuotes = quotes.filter((q) => {
    if (statusFilter !== 'all' && q.status !== statusFilter) return false;
    if (search.trim()) {
      const term = search.trim().toLowerCase();
      return (
        q.ticketId.toLowerCase().includes(term) ||
        q.fullName.toLowerCase().includes(term) ||
        q.email.toLowerCase().includes(term) ||
        q.phone.toLowerCase().includes(term) ||
        (q.company || '').toLowerCase().includes(term)
      );
    }
    return true;
  });

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter !== 'all' && inq.status !== statusFilter) return false;
    if (search.trim()) {
      const term = search.trim().toLowerCase();
      return (
        inq.ticketId.toLowerCase().includes(term) ||
        inq.fullName.toLowerCase().includes(term) ||
        inq.subject.toLowerCase().includes(term) ||
        inq.email.toLowerCase().includes(term)
      );
    }
    return true;
  });

  const openQuoteModal = (quote: StoredQuote) => {
    setSelectedQuote(quote);
    setEditStatus(quote.status);
    setEditNotes(quote.adminNotes || '');
  };

  const handleSaveQuote = async () => {
    if (!selectedQuote?.id) return;
    setSaving(true);
    try {
      await updateQuoteRecord(selectedQuote.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      await onRefresh();
      setSelectedQuote(null);
      showToast(language === 'fr' ? 'Demande de devis mise à jour.' : 'تم تحديث طلب العرض.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateInquiryStatus = async (id: string, status: InquiryStatus) => {
    await updateInquiryRecordStatus(id, status);
    await onRefresh();
    showToast(language === 'fr' ? 'Statut mis à jour.' : 'تم تحديث الحالة.');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      if (deleteTarget.type === 'quote') {
        await deleteQuoteRecord(deleteTarget.id);
      } else {
        await deleteInquiryRecord(deleteTarget.id);
      }
      setDeleteTarget(null);
      await onRefresh();
      showToast(language === 'fr' ? 'Élément supprimé.' : 'تم الحذف بنجاح.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#10243A]">
            {language === 'fr' ? 'Demandes de Devis & Messages' : 'طلبات عروض الأسعار والرسائل'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'fr'
              ? 'Consultez les produits demandés, coordonnées clients et suivez l’avancement.'
              : 'مراجعة المنتجات المطلوبة وبيانات العملاء وتحديث حالة الطلبات.'}
          </p>
        </div>

        <SaveBanner message={toast} />
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setSubTab('quotes');
              setStatusFilter('all');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              subTab === 'quotes' ? 'bg-[#10243A] text-white' : 'text-slate-600'
            }`}
          >
            {language === 'fr' ? `Demandes de devis (${quotes.length})` : `طلبات العروض (${quotes.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('inquiries');
              setStatusFilter('all');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              subTab === 'inquiries' ? 'bg-[#10243A] text-white' : 'text-slate-600'
            }`}
          >
            {language === 'fr'
              ? `Messages de contact (${inquiries.length})`
              : `رسائل التواصل (${inquiries.length})`}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'fr' ? 'Rechercher client ou ticket...' : 'ابحث عن عميل أو رقم...'}
              className="ps-9 pe-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg"
          >
            <option value="all">{language === 'fr' ? 'Tous statuts' : 'كل الحالات'}</option>
            {(subTab === 'quotes' ? QUOTE_STATUSES : INQUIRY_STATUSES).map((s) => (
              <option key={s} value={s}>
                {statusLabel(s)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {subTab === 'quotes' ? (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start">
              <thead className="bg-[#F4F6F8] border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold text-start">Ticket</th>
                  <th className="py-3 px-4 font-semibold text-start">
                    {language === 'fr' ? 'Client' : 'العميل'}
                  </th>
                  <th className="py-3 px-4 font-semibold text-start">
                    {language === 'fr' ? 'Articles' : 'المنتجات'}
                  </th>
                  <th className="py-3 px-4 font-semibold text-start">
                    {language === 'fr' ? 'Total MAD' : 'المجموع'}
                  </th>
                  <th className="py-3 px-4 font-semibold text-start">
                    {language === 'fr' ? 'Statut' : 'الحالة'}
                  </th>
                  <th className="py-3 px-4 font-semibold text-start">
                    {language === 'fr' ? 'Date' : 'التاريخ'}
                  </th>
                  <th className="py-3 px-4 font-semibold text-end">
                    {language === 'fr' ? 'Actions' : 'إجراءات'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQuotes.map((q) => (
                  <tr key={q.id || q.ticketId} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-tech font-bold text-[#1769AA]">{q.ticketId}</td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-[#10243A]">{q.fullName}</p>
                      <p className="text-[11px] text-slate-500">
                        {q.phone} · {q.email}
                      </p>
                    </td>
                    <td className="py-3 px-4 tabular-nums font-semibold">{q.itemsCount}</td>
                    <td className="py-3 px-4 tabular-nums font-bold" dir="ltr">
                      {q.estimatedTotalMad.toFixed(2)} MAD
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge label={statusLabel(q.status)} tone={statusTone(q.status)} />
                    </td>
                    <td className="py-3 px-4 text-slate-500 tabular-nums">
                      {new Date(q.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-end">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openQuoteModal(q)}
                          className="p-1.5 rounded-lg text-[#1769AA] hover:bg-sky-50 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {q.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({ type: 'quote', id: q.id!, label: q.ticketId })
                            }
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredQuotes.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs text-slate-500">
                      {language === 'fr' ? 'Aucune demande de devis.' : 'لا توجد طلبات عروض أسعار.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredInquiries.map((inq) => (
            <div
              key={inq.id || inq.ticketId}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-tech text-xs font-bold text-[#1769AA]">
                      {inq.ticketId}
                    </span>
                    <StatusBadge label={statusLabel(inq.status)} tone={statusTone(inq.status)} />
                  </div>
                  <h3 className="text-sm font-bold text-[#10243A] mt-1">{inq.subject}</h3>
                  <p className="text-xs text-slate-500">
                    {inq.fullName} · {inq.phone} · {inq.email} ·{' '}
                    {new Date(inq.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {inq.id && (
                    <>
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleUpdateInquiryStatus(inq.id!, e.target.value as InquiryStatus)
                        }
                        className="px-2.5 py-1.5 text-xs font-semibold bg-[#F4F6F8] border border-slate-200 rounded-lg"
                      >
                        {INQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {statusLabel(s)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteTarget({ type: 'inquiry', id: inq.id!, label: inq.ticketId })
                        }
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
              <p className="text-xs text-slate-700 bg-[#F4F6F8] p-3.5 rounded-lg leading-relaxed">
                {inq.message}
              </p>
            </div>
          ))}
          {filteredInquiries.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-xs text-slate-500">
              {language === 'fr' ? 'Aucun message de contact.' : 'لا توجد رسائل تواصل.'}
            </div>
          )}
        </div>
      )}

      {/* Quote Detail Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 bg-[#10243A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-tech text-[#F28C28]">{selectedQuote.ticketId}</p>
                <h3 className="text-base font-bold">{selectedQuote.fullName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F4F6F8] p-4 rounded-xl">
                <div>
                  <p className="text-slate-500">{language === 'fr' ? 'Téléphone' : 'الهاتف'}</p>
                  <p className="font-semibold text-[#10243A]" dir="ltr">
                    {selectedQuote.phone}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Email</p>
                  <p className="font-semibold text-[#10243A] break-all" dir="ltr">
                    {selectedQuote.email}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">{language === 'fr' ? 'Société' : 'الشركة'}</p>
                  <p className="font-semibold text-[#10243A]">
                    {selectedQuote.company || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">{language === 'fr' ? 'Ville' : 'المدينة'}</p>
                  <p className="font-semibold text-[#10243A]">{selectedQuote.city || '—'}</p>
                </div>
              </div>

              {selectedQuote.notes && (
                <div>
                  <p className="font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Message du client' : 'ملاحظات العميل'}
                  </p>
                  <p className="p-3 bg-[#F4F6F8] rounded-lg text-slate-700">
                    {selectedQuote.notes}
                  </p>
                </div>
              )}

              <div>
                <p className="font-semibold text-[#10243A] mb-2">
                  {language === 'fr' ? 'Articles demandés' : 'المنتجات المطلوبة'}
                </p>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-xs text-start">
                    <thead className="bg-[#F4F6F8] text-slate-600">
                      <tr>
                        <th className="py-2 px-3 text-start">Ref</th>
                        <th className="py-2 px-3 text-start">
                          {language === 'fr' ? 'Produit' : 'المنتج'}
                        </th>
                        <th className="py-2 px-3 text-start">
                          {language === 'fr' ? 'Variante' : 'الخيار'}
                        </th>
                        <th className="py-2 px-3 text-start">
                          {language === 'fr' ? 'Qté' : 'الكمية'}
                        </th>
                        <th className="py-2 px-3 text-end">Total MAD</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(selectedQuote.detailedItems || []).map((item, idx) => (
                        <tr key={item.id || idx}>
                          <td className="py-2 px-3 font-tech text-[#1769AA]">{item.reference}</td>
                          <td className="py-2 px-3 font-semibold text-[#10243A]">
                            {language === 'fr' ? item.productNameFr : item.productNameAr}
                          </td>
                          <td className="py-2 px-3 text-slate-600">{item.variant}</td>
                          <td className="py-2 px-3 tabular-nums">{item.quantity}</td>
                          <td className="py-2 px-3 text-end font-bold tabular-nums" dir="ltr">
                            {item.lineTotalMad.toFixed(2)} MAD
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-2 flex justify-end text-sm font-bold text-[#10243A]" dir="ltr">
                  Total: {selectedQuote.estimatedTotalMad.toFixed(2)} MAD
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                <div>
                  <label className="block font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Statut de la demande' : 'حالة الطلب'}
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as QuoteStatus)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white"
                  >
                    {QUOTE_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {statusLabel(s)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#10243A] mb-1">
                    {language === 'fr' ? 'Notes internes admin' : 'ملاحظات داخلية للإدارة'}
                  </label>
                  <input
                    type="text"
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F4F6F8] border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
              >
                {language === 'fr' ? 'Fermer' : 'إغلاق'}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveQuote}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-60"
              >
                {language === 'fr' ? 'Enregistrer le statut' : 'حفظ التحديث'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={language === 'fr' ? 'Supprimer cet enregistrement ?' : 'حذف هذا السجل؟'}
        message={deleteTarget?.label || ''}
        confirmLabel={language === 'fr' ? 'Supprimer' : 'حذف'}
        cancelLabel={language === 'fr' ? 'Annuler' : 'إلغاء'}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
