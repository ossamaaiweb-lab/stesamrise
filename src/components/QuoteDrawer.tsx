import { CheckCircle2, ChevronDown, ChevronUp, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { submitPublicQuoteRequest } from '../lib/firestoreService';
import {
  buildWhatsAppOrderUrl,
  stripExempleLabel,
  WhatsAppOrder,
} from '../shared/whatsappOrder';

interface QuoteDrawerProps {
  onNavigate: (path: string) => void;
}

export function QuoteDrawer({ onNavigate }: QuoteDrawerProps) {
  const { language, isRtl, t } = useLanguage();
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, clearItems } = useQuote();
  const { products, companySettings } = useSiteData();

  const [showRequestForm, setShowRequestForm] = useState(false);
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  if (!isDrawerOpen) return null;

  const currency = companySettings.currency || t.products.currency;

  const resolveLiveProduct = (item: (typeof items)[number]) =>
    products.find((p) => p.id === item.productId) ||
    products.find((p) => p.reference === item.reference);

  const resolveLiveUnitPrice = (item: (typeof items)[number]): number => {
    const match = resolveLiveProduct(item);
    if (match) {
      const hasDiscount =
        typeof match.discountPriceMad === 'number' &&
        match.discountPriceMad > 0 &&
        match.discountPriceMad < match.priceMad;
      return hasDiscount ? match.discountPriceMad! : match.priceMad;
    }
    const fallback = Number(item.priceMad);
    return Number.isFinite(fallback) && fallback > 0 ? fallback : 0;
  };

  const estimatedTotal = Number(
    items
      .reduce((sum, item) => {
        const unit = resolveLiveUnitPrice(item);
        return unit > 0 ? sum + Math.round(unit * item.quantity * 100) / 100 : sum;
      }, 0)
      .toFixed(2)
  );

  const directOrderPayload: WhatsAppOrder = {
    items: items.map((item) => ({
      sku: item.reference,
      name: item.name[language],
      dimensions: item.variant,
      quantity: item.quantity,
      unitPrice: resolveLiveUnitPrice(item),
    })),
  };

  const directWhatsappUrl = buildWhatsAppOrderUrl(directOrderPayload, companySettings.whatsapp);

  const validateCustomerFields = (): boolean => {
    if (fullName.trim().length < 2) {
      setErrorMsg(t.contactPage.errors.fullName);
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg(t.contactPage.errors.email);
      return false;
    }
    if (phone.replace(/[^0-9+]/g, '').length < 8) {
      setErrorMsg(t.contactPage.errors.phone);
      return false;
    }
    if (city.trim().length < 2) {
      setErrorMsg(t.contactPage.errors.city);
      return false;
    }
    return true;
  };

  const handleSubmitWithoutWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!validateCustomerFields()) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitPublicQuoteRequest(
        {
          fullName: fullName.trim(),
          company: company.trim() || undefined,
          email: email.trim(),
          phone: phone.trim(),
          city: city.trim(),
          notes: notes.trim() || undefined,
          language,
          items: items.map((item) => ({
            productId: item.productId,
            reference: item.reference,
            productNameFr: item.name.fr,
            productNameAr: item.name.ar,
            variant: item.variant,
            quantity: item.quantity,
            unitPriceMad: resolveLiveUnitPrice(item),
          })),
        },
        products
      );

      setTicketId(result.ticketId);
      setShowRequestForm(false);
      clearItems();
    } catch {
      setErrorMsg(t.contactPage.errors.server);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#10243A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.quoteDrawer.title}
    >
      <div
        className={`w-full max-w-lg bg-white h-full shadow-2xl flex flex-col ${
          isRtl ? 'mr-auto' : 'ml-auto'
        }`}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#10243A]">{t.quoteDrawer.title}</h2>
          <button
            type="button"
            onClick={() => {
              setTicketId(null);
              closeDrawer();
            }}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#10243A] hover:bg-[#F4F6F8] cursor-pointer"
            aria-label={t.quoteDrawer.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {ticketId ? (
            <div className="bg-[#F4F6F8] border border-slate-200 rounded-xl p-6 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#1769AA] mx-auto" />
              <h3 className="text-lg font-bold text-[#10243A]">
                {t.quoteDrawer.successTitle}
              </h3>
              <p className="text-sm text-slate-600">
                {t.quoteDrawer.successSubtitle}{' '}
                <span className="font-tech font-semibold text-[#10243A]">{ticketId}</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setTicketId(null);
                  closeDrawer();
                }}
                className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#10243A] rounded-lg hover:bg-[#1769AA] transition-colors cursor-pointer"
              >
                {t.quoteDrawer.close}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-base font-semibold text-[#10243A]">{t.quoteDrawer.empty}</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                {t.quoteDrawer.emptyHint}
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onNavigate('/products');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1769AA] rounded-lg hover:bg-[#10243A] transition-colors cursor-pointer"
              >
                {t.quoteDrawer.browseCatalog}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => {
                  const liveMatch = resolveLiveProduct(item);
                  const unitPrice = resolveLiveUnitPrice(item);
                  const cleanItemName = stripExempleLabel(item.name[language]);
                  const cleanVariant = stripExempleLabel(item.variant);
                  const exceedsStock =
                    Boolean(liveMatch) &&
                    liveMatch!.availabilityStatus !== 'on_order' &&
                    liveMatch!.stockQuantity >= 0 &&
                    item.quantity > liveMatch!.stockQuantity;
                  return (
                    <div
                      key={`${item.productId}-${item.variant}`}
                      className="p-3.5 bg-[#F4F6F8] border border-slate-200 rounded-xl flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-tech text-xs font-medium text-[#1769AA]">
                            {item.reference}
                          </p>
                          <p className="text-xs font-bold text-[#10243A] tabular-nums" dir="ltr">
                            {unitPrice > 0
                              ? `${(unitPrice * item.quantity).toFixed(2).replace('.', ',')} ${currency}`
                              : language === 'fr'
                              ? 'Sur devis'
                              : 'حسب الطلب'}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-[#10243A] truncate">
                          {cleanItemName}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {cleanVariant ? `${t.quoteDrawer.variantLabel} ${cleanVariant} · ` : ''}
                          <span dir="ltr" className="tabular-nums">
                            {unitPrice > 0
                              ? `${unitPrice.toFixed(2).replace('.', ',')} ${currency}`
                              : language === 'fr'
                              ? 'Prix : sur devis'
                              : 'السعر: حسب الطلب'}
                          </span>
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <span className="text-xs text-slate-500">{t.quoteDrawer.qtyLabel}:</span>
                          <div className="inline-flex items-center bg-white border border-slate-200 rounded-md">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variant, item.quantity - 1)
                              }
                              className="p-1.5 text-slate-600 hover:text-[#10243A] cursor-pointer"
                              aria-label="-"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              max={10000}
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(
                                  item.productId,
                                  item.variant,
                                  parseInt(e.target.value, 10) || 1
                                )
                              }
                              className="w-12 text-center text-xs font-semibold tabular-nums text-[#10243A] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variant, item.quantity + 1)
                              }
                              className="p-1.5 text-slate-600 hover:text-[#10243A] cursor-pointer"
                              aria-label="+"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {exceedsStock && (
                            <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                              {language === 'fr'
                                ? `Stock: ${liveMatch!.stockQuantity}`
                                : `المتوفر: ${liveMatch!.stockQuantity}`}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.variant)}
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        aria-label={t.quoteDrawer.remove}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="px-4 py-3 bg-[#10243A] text-white rounded-xl flex items-center justify-between">
                <span className="text-xs font-semibold">{t.quoteDrawer.estimatedTotal}</span>
                <span className="text-base font-bold tabular-nums" dir="ltr">
                  {estimatedTotal.toFixed(2).replace('.', ',')} {currency}
                </span>
              </div>

              {/* Primary CTA FIRST: Instant WhatsApp order with zero fields */}
              <div className="space-y-3 pt-1">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t.quoteDrawer.sendViaWhatsapp}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setShowRequestForm((prev) => !prev);
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-[#10243A] bg-[#F4F6F8] hover:bg-slate-200/80 border border-slate-200 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>
                    {language === 'fr'
                      ? 'Envoyer la demande sans WhatsApp'
                      : 'إرسال الطلب عبر الموقع (بدون واتساب)'}
                  </span>
                  {showRequestForm ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {showRequestForm && (
                <form
                  onSubmit={handleSubmitWithoutWhatsApp}
                  className="space-y-3 pt-4 border-t border-slate-200"
                >
                  <h3 className="text-sm font-bold text-[#10243A]">
                    {t.quoteDrawer.formHeading}
                  </h3>

                  {errorMsg && (
                    <p className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.quoteDrawer.fullName}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.quoteDrawer.company}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.quoteDrawer.email}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.quoteDrawer.phone}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t.quoteDrawer.city}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />

                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.quoteDrawer.notes}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {submitting ? t.quoteDrawer.submitting : t.quoteDrawer.submitQuote}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

