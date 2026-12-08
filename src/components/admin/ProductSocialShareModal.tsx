import {
  Check,
  Copy,
  ExternalLink,
  Facebook,
  Instagram,
  Link2,
  MessageCircle,
  Send,
  Settings2,
  Unplug,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  connectSocialAccounts,
  disconnectSocialAccounts,
  fetchSocialConnectionStatus,
  publishProductToSocial,
  SocialConnectionStatus,
} from '../../lib/apiService';
import { Language, Product } from '../../shared/catalogTypes';

interface ProductSocialShareModalProps {
  open: boolean;
  language: Language;
  product: Product | null;
  onClose: () => void;
}

export function ProductSocialShareModal({
  open,
  language,
  product,
  onClose,
}: ProductSocialShareModalProps) {
  const [status, setStatus] = useState<SocialConnectionStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [tokenInput, setTokenInput] = useState('');
  const [pageIdInput, setPageIdInput] = useState('');
  const [igIdInput, setIgIdInput] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [connectError, setConnectError] = useState('');

  const [caption, setCaption] = useState('');
  const [publishFb, setPublishFb] = useState(true);
  const [publishIg, setPublishIg] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState('');
  const [publishError, setPublishError] = useState('');
  const [copied, setCopied] = useState(false);

  const siteOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const productUrl = product ? `${siteOrigin}/products/${product.slug}` : siteOrigin;

  useEffect(() => {
    if (!open) return;
    setPublishMessage('');
    setPublishError('');
    setConnectError('');
    if (product) {
      const priceLine =
        product.discountPriceMad && product.discountPriceMad > 0 && product.discountPriceMad < product.priceMad
          ? `${product.discountPriceMad} MAD (Promo)`
          : `${product.priceMad} MAD`;
      const defaultCaption =
        language === 'fr'
          ? `${product.name.fr}\nRéf: ${product.reference} | Prix: ${priceLine}\n${product.shortDescription.fr}\n\nCommandez sur notre site :\n${productUrl}`
          : `${product.name.ar}\nالمرجع: ${product.reference} | السعر: ${priceLine}\n${product.shortDescription.ar}\n\nللطلب عبر موقعنا:\n${productUrl}`;
      setCaption(defaultCaption);
    }

    setLoadingStatus(true);
    fetchSocialConnectionStatus()
      .then((res) => {
        setStatus(res);
        setShowConnectForm(!res.connected);
      })
      .catch(() => {
        setStatus(null);
      })
      .finally(() => setLoadingStatus(false));
  }, [open, product, language, productUrl]);

  if (!open) return null;

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setConnectError('');
    if (!tokenInput.trim()) {
      setConnectError(
        language === 'fr'
          ? 'Veuillez coller votre Page Access Token Meta.'
          : 'يرجى إدخال رمز Meta Page Access Token.'
      );
      return;
    }
    setConnecting(true);
    try {
      const res = await connectSocialAccounts({
        pageAccessToken: tokenInput.trim(),
        facebookPageId: pageIdInput.trim() || undefined,
        instagramAccountId: igIdInput.trim() || undefined,
      });
      setStatus(res);
      setShowConnectForm(false);
      setTokenInput('');
    } catch (err) {
      setConnectError((err as Error).message || 'Erreur de connexion Meta.');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    await disconnectSocialAccounts();
    setStatus({
      connected: false,
      facebookPageId: '',
      facebookPageName: '',
      instagramAccountId: '',
      instagramUsername: '',
    });
    setShowConnectForm(true);
  };

  const handleDirectPublish = async () => {
    if (!product) return;
    setPublishMessage('');
    setPublishError('');
    const targets: Array<'facebook' | 'instagram'> = [];
    if (publishFb && status?.facebookPageId) targets.push('facebook');
    if (publishIg && status?.instagramAccountId) targets.push('instagram');

    if (targets.length === 0) {
      setPublishError(
        language === 'fr'
          ? 'Sélectionnez au moins un compte connecté (Facebook ou Instagram).'
          : 'اختر حساباً متصلاً واحداً على الأقل (فيسبوك أو إنستغرام).'
      );
      return;
    }

    setPublishing(true);
    try {
      const res = await publishProductToSocial({
        productId: product.id,
        targets,
        caption,
        siteOrigin,
      });
      const msgs: string[] = [];
      const errs: string[] = [];
      if (res.results.facebook) {
        if (res.results.facebook.ok) {
          msgs.push(language === 'fr' ? 'Publié sur Facebook ✓' : 'تم النشر على فيسبوك ✓');
        } else {
          errs.push(`Facebook: ${res.results.facebook.error}`);
        }
      }
      if (res.results.instagram) {
        if (res.results.instagram.ok) {
          msgs.push(language === 'fr' ? 'Publié sur Instagram ✓' : 'تم النشر على إنستغرام ✓');
        } else {
          errs.push(`Instagram: ${res.results.instagram.error}`);
        }
      }
      if (msgs.length > 0) setPublishMessage(msgs.join(' • '));
      if (errs.length > 0) setPublishError(errs.join(' | '));
    } catch (err) {
      setPublishError((err as Error).message || 'Erreur lors de la publication.');
    } finally {
      setPublishing(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleFacebookShareClick = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      // ignore clipboard errors
    }
    window.open(facebookShareUrl, '_blank', 'noopener,noreferrer');
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    productUrl
  )}&quote=${encodeURIComponent(caption)}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#10243A]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-[#F4F6F8]">
          <div>
            <h3 className="text-base font-bold text-[#10243A]">
              {product
                ? language === 'fr'
                  ? `Partager / Publier : ${product.name.fr}`
                  : `مشاركة / نشر: ${product.name.ar}`
                : language === 'fr'
                ? 'Connexion Facebook & Instagram'
                : 'ربط فيسبوك وإنستغرام'}
            </h3>
            {product && (
              <p className="text-[11px] font-tech text-[#1769AA] mt-0.5">{product.reference}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Quick 1-click Share Buttons (WhatsApp, Facebook Share, Copy) */}
          {product && (
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-[#10243A]">
                {language === 'fr'
                  ? 'Partage rapide (sans configuration API)'
                  : 'مشاركة سريعة مباشرة (بدون إعداد API)'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{language === 'fr' ? 'Partager sur WhatsApp' : 'مشاركة عبر واتساب'}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={handleFacebookShareClick}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1877F2] hover:bg-[#1465d0] rounded-lg cursor-pointer"
                >
                  <Facebook className="w-4 h-4" />
                  <span>{language === 'fr' ? 'Partager sur Facebook' : 'مشاركة عبر فيسبوك'}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#10243A] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copied
                      ? language === 'fr'
                        ? 'Copié !'
                        : 'تم النسخ!'
                      : language === 'fr'
                      ? 'Copier texte + lien'
                      : 'نسخ النص والرابط'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Caption Editor */}
          {product && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#10243A] block">
                {language === 'fr' ? 'Texte de la publication' : 'نص المنشور'}
              </label>
              <textarea
                rows={4}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
              />
            </div>
          )}

          {/* Direct Auto-Publish Connection (Meta Graph API) */}
          <div className="border border-slate-200 rounded-xl p-4 bg-[#F4F6F8] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-[#1769AA]" />
                <span className="text-xs font-bold text-[#10243A]">
                  {language === 'fr'
                    ? 'Publication directe (Facebook Page & Instagram Business)'
                    : 'النشر المباشر (صفحة فيسبوك وإنستغرام للأعمال)'}
                </span>
              </div>

              {status?.connected && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowConnectForm((v) => !v)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1769AA] hover:underline cursor-pointer"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                    <span>{language === 'fr' ? 'Configurer' : 'إعداد'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDisconnect}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    <Unplug className="w-3.5 h-3.5" />
                    <span>{language === 'fr' ? 'Déconnecter' : 'فصل'}</span>
                  </button>
                </div>
              )}
            </div>

            {loadingStatus ? (
              <p className="text-xs text-slate-500">
                {language === 'fr' ? 'Vérification de la connexion...' : 'جاري التحقق من الاتصال...'}
              </p>
            ) : status?.connected ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs">
                  {status.facebookPageId && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-semibold">
                      <Facebook className="w-3.5 h-3.5" />
                      {status.facebookPageName || status.facebookPageId}
                    </span>
                  )}
                  {status.instagramAccountId && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-pink-50 text-pink-800 border border-pink-200 font-semibold">
                      <Instagram className="w-3.5 h-3.5" />
                      @{status.instagramUsername || status.instagramAccountId}
                    </span>
                  )}
                </div>

                {product && (
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#10243A]">
                      {status.facebookPageId && (
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={publishFb}
                            onChange={(e) => setPublishFb(e.target.checked)}
                          />
                          <span>Facebook Page</span>
                        </label>
                      )}
                      {status.instagramAccountId && (
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={publishIg}
                            onChange={(e) => setPublishIg(e.target.checked)}
                          />
                          <span>Instagram Business</span>
                        </label>
                      )}
                    </div>

                    {publishMessage && (
                      <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                        {publishMessage}
                      </p>
                    )}
                    {publishError && (
                      <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {publishError}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleDirectPublish}
                      disabled={publishing}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] rounded-lg cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {publishing
                          ? language === 'fr'
                            ? 'Publication en cours...'
                            : 'جاري النشر...'
                          : language === 'fr'
                          ? 'Publier directement maintenant'
                          : 'نشر مباشرة الآن'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : null}

            {showConnectForm && (
              <form onSubmit={handleConnect} className="space-y-3 pt-2 border-t border-slate-200">
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {language === 'fr'
                    ? 'Collez votre Meta Page Access Token (avec permissions pages_manage_posts & instagram_content_publish). L’ID de la Page et le compte Instagram Business lié seront détectés automatiquement.'
                    : 'أدخل رمز Meta Page Access Token (بصلاحيات pages_manage_posts و instagram_content_publish). سيتم التعرف على صفحة فيسبوك وحساب إنستغرام المرتبط تلقائياً.'}
                </p>

                <input
                  type="password"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Meta Page Access Token (EAAG...)"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={pageIdInput}
                    onChange={(e) => setPageIdInput(e.target.value)}
                    placeholder={
                      language === 'fr'
                        ? 'Facebook Page ID (optionnel)'
                        : 'معرف صفحة فيسبوك (اختياري)'
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    value={igIdInput}
                    onChange={(e) => setIgIdInput(e.target.value)}
                    placeholder={
                      language === 'fr'
                        ? 'Instagram Business ID (optionnel)'
                        : 'معرف إنستغرام للأعمال (اختياري)'
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>

                {connectError && (
                  <p className="text-xs font-semibold text-red-600">{connectError}</p>
                )}

                <button
                  type="submit"
                  disabled={connecting}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#10243A] rounded-lg cursor-pointer disabled:opacity-50"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>
                    {connecting
                      ? language === 'fr'
                        ? 'Connexion...'
                        : 'جاري الربط...'
                      : language === 'fr'
                      ? 'Connecter Facebook & Instagram'
                      : 'ربط فيسبوك وإنستغرام'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
