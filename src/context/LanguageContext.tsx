import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../shared/catalogTypes';

interface LanguageContextValue {
  language: Language;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (typeof TRANSLATIONS)['fr'] | (typeof TRANSLATIONS)['ar'];
}

const STORAGE_KEY = 'atlasfix_language';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').trim().toLowerCase();
      if (urlLang === 'ar' || urlLang === 'fr') {
        return urlLang;
      }
    } catch {
      // Ignore URL parsing issues
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'fr') return saved;
    } catch {
      // Ignore storage failures in restricted contexts
    }
    try {
      const browserLang = (window.navigator.language || '').toLowerCase();
      if (browserLang.startsWith('ar')) return 'ar';
    } catch {
      // Ignore navigator errors
    }
    return 'fr';
  });

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language, dir]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir,
        isRtl: language === 'ar',
        setLanguage,
        toggleLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
