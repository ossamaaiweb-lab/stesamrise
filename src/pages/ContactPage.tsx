import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { submitPublicInquiry } from '../lib/firestoreService';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../shared/brandConfig';

export function ContactPage() {
  const { language, t } = useLanguage();
  const { companySettings, getContentBlock } = useSiteData();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const contactCms = getContentBlock('contact_page');
  const pageTitle =
    (language === 'fr' ? contactCms?.titleFr : contactCms?.titleAr) || t.contactPage.title;
  const pageSubtitle =
    (language === 'fr' ? contactCms?.subtitleFr : contactCms?.subtitleAr) ||
    t.contactPage.subtitle;

  const validate = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = t.contactPage.errors.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = t.contactPage.errors.email;
    }
    if (phone.replace(/[^0-9+]/g, '').length < 8) {
      errors.phone = t.contactPage.errors.phone;
    }
    if (subject.trim().length < 2) errors.subject = t.contactPage.errors.subject;
    if (message.trim().length < 10) errors.message = t.contactPage.errors.message;
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitPublicInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim(),
        language,
      });
      setTicketId(res.ticketId);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      setServerError(t.contactPage.errors.server);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappPrefill[language],
    companySettings.whatsapp
  );

  const fullAddress =
    language === 'fr'
      ? `${companySettings.addressFr}, ${companySettings.cityFr}, ${companySettings.countryFr}`
      : `${companySettings.addressAr}، ${companySettings.cityAr}، ${companySettings.countryAr}`;
  const businessHours =
    language === 'fr' ? companySettings.businessHoursFr : companySettings.businessHoursAr;

  return (
    <div className="bg-white">
      <section className="bg-[#10243A] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#F28C28]">{t.contactPage.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {pageSubtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#10243A] mb-6">
              {t.contactPage.formTitle}
            </h2>

            {ticketId ? (
              <div className="p-8 bg-[#F4F6F8] border border-slate-200 rounded-xl text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#1769AA] mx-auto" />
                <h3 className="text-lg font-bold text-[#10243A]">
                  {t.contactPage.successTitle}
                </h3>
                <p className="text-sm text-slate-600">
                  {t.contactPage.successBody}{' '}
                  <span className="font-tech font-semibold text-[#10243A]">{ticketId}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg transition-colors cursor-pointer"
                >
                  {t.contactPage.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {serverError && (
                  <p className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
                    {serverError}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#10243A] mb-1.5"
                  >
                    {t.contactPage.fullName} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#10243A] mb-1.5"
                    >
                      {t.contactPage.email} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#10243A] mb-1.5"
                    >
                      {t.contactPage.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#10243A] mb-1.5"
                  >
                    {t.contactPage.subject} *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#10243A] mb-1.5"
                  >
                    {t.contactPage.message} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {submitting ? t.contactPage.submitting : t.contactPage.submit}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F4F6F8] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-bold text-[#10243A]">{t.contactPage.infoTitle}</h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1769AA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {t.contactPage.phoneLabel}
                    </p>
                    <p className="font-medium text-[#10243A] tabular-nums" dir="ltr">
                      {companySettings.phone}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {t.contactPage.whatsappLabel}
                    </p>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1769AA] hover:underline tabular-nums inline-block"
                      dir="ltr"
                    >
                      +{companySettings.whatsapp}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#1769AA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {t.contactPage.emailLabel}
                    </p>
                    <p className="font-medium text-[#10243A]" dir="ltr">
                      {companySettings.email}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1769AA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {t.contactPage.addressLabel}
                    </p>
                    <p className="font-medium text-[#10243A]">{fullAddress}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1769AA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {t.contactPage.hoursLabel}
                    </p>
                    <p className="font-medium text-[#10243A]">{businessHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <p className="text-xs font-bold text-[#10243A]">{t.contactPage.mapTitle}</p>
                <span className="font-tech text-[11px] text-[#1769AA]">
                  {companySettings.mapLat} · {companySettings.mapLng}
                </span>
              </div>
              <div className="h-52 bg-gradient-to-br from-[#F4F6F8] to-[#E2E8F0] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <MapPin className="w-8 h-8 text-[#1769AA]" />
                <p className="text-xs font-medium text-[#10243A] max-w-xs">{fullAddress}</p>
                {companySettings.googleMapsUrl && (
                  <a
                    href={companySettings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg transition-colors"
                  >
                    <span>
                      {language === 'fr' ? 'Ouvrir dans Google Maps' : 'فتح في خرائط جوجل'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
