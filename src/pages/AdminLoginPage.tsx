import { ArrowLeft, ArrowRight, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

interface AdminLoginPageProps {
  onNavigate: (path: string) => void;
}

export function AdminLoginPage({ onNavigate }: AdminLoginPageProps) {
  const { language, setLanguage, isRtl } = useLanguage();
  const { companySettings } = useSiteData();
  const {
    profile,
    loading,
    authError,
    clearAuthError,
    loginWithEmail,
    loginWithGoogle,
    requestPasswordReset,
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (!loading && profile) {
      onNavigate('/admin');
    }
  }, [loading, profile, onNavigate]);

  const copy =
    language === 'fr'
      ? {
          eyebrow: 'Accès Back Office Privé',
          title: 'Connexion Administrateur',
          subtitle:
            'Espace réservé aux administrateurs autorisés de STE SAM GOLD. L’inscription publique est désactivée.',
          emailLabel: 'Adresse e-mail professionnelle',
          passwordLabel: 'Mot de passe',
          signInBtn: 'Se connecter',
          signingIn: 'Connexion en cours...',
          googleBtn: 'Continuer avec Google (Admin)',
          orDivider: 'ou',
          forgotLink: 'Mot de passe oublié ?',
          backToLogin: 'Retour à la connexion',
          resetTitle: 'Réinitialiser le mot de passe',
          resetSubtitle:
            'Saisissez votre adresse e-mail administrateur pour recevoir un lien de réinitialisation.',
          resetBtn: 'Envoyer le lien de réinitialisation',
          resetSuccess:
            'Si un compte administrateur correspond à cet e-mail, un lien de réinitialisation vient d’être envoyé.',
          backToSite: 'Retour au site public',
          accessHint:
            'Compte autorisé (Google Admin) : badreddineelmassoudi@gmail.com. Pour le mot de passe, activez E-mail/Mot de passe dans Firebase Console.',
          securityNote: 'Accès protégé par authentification et contrôle d’accès par rôle.',
        }
      : {
          eyebrow: 'دخول لوحة الإدارة الخاصة',
          title: 'تسجيل دخول المسؤول',
          subtitle:
            'مساحة خاصة بمسؤولي شركة STE SAM GOLD المعتمدين فقط. التسجيل العام معطّل.',
          emailLabel: 'البريد الإلكتروني المهني',
          passwordLabel: 'كلمة المرور',
          signInBtn: 'تسجيل الدخول',
          signingIn: 'جاري التحقق...',
          googleBtn: 'تسجيل الدخول عبر Google (المسؤول)',
          orDivider: 'أو',
          forgotLink: 'نسيت كلمة المرور؟',
          backToLogin: 'العودة إلى تسجيل الدخول',
          resetTitle: 'إعادة تعيين كلمة المرور',
          resetSubtitle: 'أدخل بريدك الإلكتروني الإداري لاستلام رابط إعادة تعيين كلمة المرور.',
          resetBtn: 'إرسال رابط إعادة التعيين',
          resetSuccess:
            'في حال وجود حساب مسؤول مطابق لهذا البريد، تم إرسال رابط إعادة التعيين بنجاح.',
          backToSite: 'العودة إلى الموقع العام',
          accessHint:
            'البريد المعتمد (Google Admin): badreddineelmassoudi@gmail.com. لتفعيل الدخول بكلمة المرور، فعّل Email/Password في Firebase Console.',
          securityNote: 'دخول محمي بالمصادقة والتحقق من الصلاحيات.',
        };

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();

    if (!email.trim() || !password) {
      setLocalError(
        language === 'fr'
          ? 'Veuillez saisir votre e-mail et votre mot de passe.'
          : 'يرجى إدخال البريد الإلكتروني وكلمة المرور.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const ok = await loginWithEmail(email, password);
      if (ok) {
        onNavigate('/admin');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLocalError('');
    clearAuthError();
    setSubmitting(true);
    try {
      const ok = await loginWithGoogle();
      if (ok) {
        onNavigate('/admin');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setResetSent(false);
    clearAuthError();

    if (!email.trim()) {
      setLocalError(
        language === 'fr'
          ? 'Veuillez saisir votre adresse e-mail.'
          : 'يرجى إدخال البريد الإلكتروني.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      setResetSent(true);
    } catch {
      setLocalError(
        language === 'fr'
          ? 'Impossible d’envoyer l’e-mail de réinitialisation pour le moment.'
          : 'تعذر إرسال رابط إعادة التعيين حالياً.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const activeError = localError || authError;

  return (
    <div className="min-h-screen bg-[#F4F6F8] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#10243A] hover:text-[#1769AA] transition-colors cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{copy.backToSite}</span>
        </button>

        <div className="inline-flex items-center p-0.5 bg-white border border-slate-200 rounded-lg">
          <button
            type="button"
            onClick={() => setLanguage('fr')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
              language === 'fr' ? 'bg-[#10243A] text-white' : 'text-slate-600'
            }`}
          >
            FR
          </button>
          <button
            type="button"
            onClick={() => setLanguage('ar')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
              language === 'ar' ? 'bg-[#10243A] text-white' : 'text-slate-600'
            }`}
          >
            AR
          </button>
        </div>
      </div>

      {/* Center Login Card */}
      <div className="max-w-md w-full mx-auto my-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-[#10243A] px-7 py-6 text-white flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#F28C28] uppercase tracking-wider">
              {copy.eyebrow}
            </p>
            <h1 className="text-xl font-bold">
              {mode === 'login' ? copy.title : copy.resetTitle}
            </h1>
          </div>
          <div className="bg-white rounded-lg px-2.5 py-1.5 shrink-0">
            <img
              src={companySettings.logoUrl}
              alt={companySettings.companyNameFr}
              className="h-8 w-auto object-contain"
            />
          </div>
        </div>

        <div className="p-7 space-y-5">
          <p className="text-xs text-slate-600 leading-relaxed">
            {mode === 'login' ? copy.subtitle : copy.resetSubtitle}
          </p>

          {activeError && (
            <div className="p-3.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
              {activeError}
            </div>
          )}

          {resetSent && (
            <div className="p-3.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg">
              {copy.resetSuccess}
            </div>
          )}

          {mode === 'login' ? (
            <>
              <button
                type="button"
                disabled={submitting || loading}
                onClick={handleGoogleLogin}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#10243A] hover:bg-[#1769AA] disabled:opacity-60 rounded-lg inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-[#F28C28]" />
                <span>{copy.googleBtn}</span>
              </button>

              <p className="text-[11px] text-slate-600 bg-[#F4F6F8] border border-slate-200 rounded-lg px-3 py-2 leading-relaxed">
                {copy.accessHint}
              </p>

              <div className="relative flex items-center py-1">
                <div className="flex-1 border-t border-slate-200" />
                <span className="px-3 text-xs text-slate-400">{copy.orDivider}</span>
                <div className="flex-1 border-t border-slate-200" />
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#10243A] mb-1.5">
                    {copy.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="badreddineelmassoudi@gmail.com"
                      className="w-full ps-10 pe-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-[#10243A]">
                      {copy.passwordLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setLocalError('');
                        clearAuthError();
                      }}
                      className="text-xs font-semibold text-[#1769AA] hover:text-[#10243A] cursor-pointer"
                    >
                      {copy.forgotLink}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full ps-10 pe-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                      dir="ltr"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || loading}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-[#10243A] bg-[#F4F6F8] hover:bg-slate-200/80 border border-slate-200 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {submitting ? copy.signingIn : copy.signInBtn}
                </button>
              </form>
            </>
          ) : (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#10243A] mb-1.5">
                  {copy.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  dir="ltr"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {copy.resetBtn}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setResetSent(false);
                  setLocalError('');
                  clearAuthError();
                }}
                className="w-full py-2 text-xs font-semibold text-[#1769AA] hover:text-[#10243A] cursor-pointer"
              >
                {copy.backToLogin}
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#1769AA] shrink-0" />
            <span>{copy.securityNote}</span>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {companySettings.companyNameFr}
      </div>
    </div>
  );
}
