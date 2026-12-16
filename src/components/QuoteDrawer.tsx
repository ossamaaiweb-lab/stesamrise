import { CheckCircle2, MessageCircle, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useQuote } from '../context/QuoteContext';
import { useSiteData } from '../context/SiteDataContext';
import { submitPublicQuoteRequest } from '../lib/apiService';
import { trackMetaContact, trackMetaInitiateCheckout, trackMetaLead } from '../lib/metaPixel';
import { resolveProductPriceDisplay } from '../lib/priceDisplay';
import {
  openWhatsApp,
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

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<WhatsAppOrder | null>(null);
  const trackedCheckoutRef = useRef(false);

  const currency = companySettings.currency || t.products.currency;

  const resolveLiveProduct = (item: (typeof items)[number]) =>
    products.find((p) => p.id === item.productId) ||
    products.find((p) => p.reference === item.reference);

  const resolveLiveUnitPrice = (item: (typeof items)[number]): number => {
    const match = resolveLiveProduct(item);
    if (match) {
      return resolveProductPriceDisplay(match).activePrice;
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

  useEffect(() => {
    if (isDrawerOpen && items.length > 0 && !trackedCheckoutRef.current) {
      trackedCheckoutRef.current = true;
      trackMetaInitiateCheckout(estimatedTotal, items.length);
    }
    if (!isDrawerOpen) {
      trackedCheckoutRef.current = false;
      setConfirmedOrder(null);
    }
  }, [isDrawerOpen, items.length, estimatedTotal]);

  if (!isDrawerOpen) return null;

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg(t.contactPage.errors.fullName);
      return;
    }
    if (phone.replace(/\s+/g, '').length < 8) {
      setErrorMsg(
        language === 'fr'
          ? 'Veuillez saisir un numéro de téléphone valide.'
          : 'يرجى إدخال رقم هاتف صحيح.'
      );
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg(t.contactPage.errors.city);
      return;
    }

    const orderPayload: WhatsAppOrder = {
      customerName: fullName.trim(),
      phone: phone.trim(),
      address: city.trim(),
      items: items.map((item) => ({
        sku: item.reference,
        name: item.name[language],
        dimensions: item.variant,
        quantity: item.quantity,
        unitPrice: resolveLiveUnitPrice(item),
      })),
    };

    const contentIds = items.map((i) => i.reference || i.productId);
    setSubmitting(true);
    try {
      await submitPublicQuoteRequest(
        {
          fullName: fullName.trim(),
          email: '',
          phone: phone.trim(),
          city: city.trim(),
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
    } catch {
      // Non-fatal: still confirm and allow WhatsApp follow-up
    } finally {
      setSubmitting(false);
    }

    trackMetaLead(estimatedTotal, contentIds);
    setConfirmedOrder(orderPayload);
    clearItems();
  };

  return (
    <div
      className="fixed inset-0 z-50 w-screen max-w-[100vw] h-dvh flex justify-end bg-[#10243A]/50 backdrop-blur-xs overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.quoteDrawer.title}
    >
      <div
        className={`w-full max-w-[100vw] sm:max-w-lg bg-white h-full shadow-2xl flex flex-col overflow-x-hidden ${
          isRtl ? 'mr-auto' : 'ml-auto'
        }`}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold text-[#10243A] truncate">
            {t.quoteDrawer.title}
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#10243A] hover:bg-[#F4F6F8] cursor-pointer"
            aria-label={t.quoteDrawer.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 space-y-5">
          {confirmedOrder ? (
            <div className="py-8 space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-extrabold text-[#10243A]">
                {language === 'fr' ? 'Commande enregistrée !' : 'تم تسجيل طلبك بنجاح!'}
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                {language === 'fr'
                  ? 'Merci ! Notre équipe va vous appeler très prochainement pour confirmer la livraison (paiement à la livraison).'
                  : 'شكراً لك! سيتواصل معك فريقنا قريباً لتأكيد التوصيل (الدفع عند الاستلام).'}
              </p>
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackMetaContact('drawer_confirm_whatsapp');
                    openWhatsApp(confirmedOrder, companySettings.whatsapp);
                  }}
                  className="w-full py-3.5 px-4 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>
                    {language === 'fr'
                      ? 'Envoyer aussi sur WhatsApp'
                      : 'إرسال الطلب أيضاً عبر واتساب'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    closeDrawer();
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-slate-600 hover:text-[#10243A] cursor-pointer"
                >
                  {language === 'fr' ? 'Continuer mes achats' : 'متابعة التسوق'}
                </button>
              </div>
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
                  const thumbUrl = liveMatch?.image || item.image;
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
                      className="p-3 bg-[#F4F6F8] border border-slate-200 rounded-xl flex items-start gap-3"
                    >
                      {thumbUrl && (
                        <img
                          src={thumbUrl}
                          alt={cleanItemName}
                          className="w-14 h-14 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-tech text-xs font-medium text-[#1769AA] truncate min-w-0">
                            {item.reference}
                          </p>
                          <p className="text-xs font-bold text-[#10243A] tabular-nums shrink-0" dir="ltr">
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
                        className="p-1.5 shrink-0 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        aria-label={t.quoteDrawer.remove}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="px-4 py-3 bg-[#10243A] text-white rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold block">{t.quoteDrawer.estimatedTotal}</span>
                  <span className="text-[10px] text-slate-300">
                    {language === 'fr' ? 'Prix TTC (TVA 20% incluse)' : 'السعر شامل الضريبة (TTC)'}
                  </span>
                </div>
                <span className="text-base font-bold tabular-nums" dir="ltr">
                  {estimatedTotal.toFixed(2).replace('.', ',')} {currency}
                </span>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-3 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>
                    {language === 'fr'
                      ? 'Paiement à la livraison · Livraison partout au Maroc'
                      : 'الدفع عند الاستلام · التوصيل لجميع مدن المغرب'}
                  </span>
                </div>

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
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={t.quoteDrawer.fullName}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={
                      language === 'fr' ? 'Téléphone (06 / 07...) *' : 'رقم الهاتف (06 / 07...) *'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={
                    language === 'fr'
                      ? 'Ville et adresse de livraison *'
                      : 'المدينة وعنوان التوصيل *'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-extrabold text-[#0B1F3A] bg-[#D4A017] hover:bg-[#be8e12] rounded-xl inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer text-center disabled:opacity-60"
                >
                  <span className="leading-snug">
                    {submitting
                      ? language === 'fr'
                        ? 'Confirmation en cours...'
                        : 'جاري تسجيل الطلب...'
                      : language === 'fr'
                      ? `Confirmer la commande — ${estimatedTotal.toFixed(0)} ${currency}`
                      : `تأكيد الطلب الآن — ${estimatedTotal.toFixed(0)} ${currency}`}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

