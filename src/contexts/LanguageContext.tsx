'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useParams, useRouter, usePathname } from 'next/navigation';
import { Locale } from '@/i18n/i18n-config';
import i18n from '../i18n/i18n';

interface LanguageContextType {
  currentLang: Locale;
  setLanguage: (lang: Locale) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { lang } = useParams();
  const router = useRouter();
  const pathname = usePathname();

  const [currentLang, setCurrentLang] = useState<Locale>(lang as Locale);

  useEffect(() => {
    if (lang && lang !== currentLang) {
      setCurrentLang(lang as Locale);
      i18n.changeLanguage(lang as string);
    }
  }, [lang, currentLang]);

  const setLanguage = (newLang: Locale) => {
    setCurrentLang(newLang);
    i18n.changeLanguage(newLang as string);
    const newPath = `/${newLang}${pathname.substring(3)}`; // Assuming /en/ or /fr/ prefix
    router.push(newPath);
  };

  return (
    <LanguageContext.Provider value={{ currentLang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
