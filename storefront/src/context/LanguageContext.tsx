'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import enDict from '@/locales/en.json';
import knDict from '@/locales/kn.json';
import mlDict from '@/locales/ml.json';
import { getLocalizedProduct, getLocalizedCategoryName, getLocalizedCollectionName } from '@/locales/productTranslations';
import { Product } from '@/types';

export type Language = 'en' | 'kn' | 'ml';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🌐' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🌐' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🌐' },
];

const dictionaries: Record<Language, any> = {
  en: enDict,
  kn: knDict,
  ml: mlDict,
};

export type TranslationParams = Record<string, string | number>;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string, fallbackOrDefault?: string | TranslationParams, params?: TranslationParams) => string;
  tProduct: <T extends Product | any>(product: T) => T;
  tCategory: (name: string, slug?: string) => string;
  tCollection: (name: string, slug?: string) => string;
  getLocalizedPath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const STORAGE_KEY = 'arilha_language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [language, setLanguageState] = useState<Language>('en');
  const [isMounted, setIsMounted] = useState(false);

  // Helper to extract language prefix from pathname e.g. /kn/shop -> 'kn'
  const getLangFromPath = useCallback((path: string): Language | null => {
    if (!path) return null;
    if (path.startsWith('/kn/') || path === '/kn') return 'kn';
    if (path.startsWith('/ml/') || path === '/ml') return 'ml';
    return null;
  }, []);

  // Initialize language state from URL prefix -> localStorage -> cookie -> default 'en'
  useEffect(() => {
    setIsMounted(true);
    const pathLang = getLangFromPath(pathname);
    if (pathLang) {
      setLanguageState(pathLang);
      try {
        localStorage.setItem(STORAGE_KEY, pathLang);
        document.cookie = `${STORAGE_KEY}=${pathLang}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = pathLang;
      } catch {}
    } else {
      try {
        const stored = localStorage.getItem(STORAGE_KEY) as Language;
        if (stored && (stored === 'kn' || stored === 'ml')) {
          setLanguageState(stored);
          document.documentElement.lang = stored;
        } else {
          document.documentElement.lang = 'en';
        }
      } catch {}
    }
  }, [pathname, getLangFromPath]);

  // Handle explicit language change by user
  const setLanguage = useCallback((newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
      document.cookie = `${STORAGE_KEY}=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = newLang;
    } catch {}

    if (typeof window !== 'undefined') {
      let cleanPath = window.location.pathname;
      if (cleanPath.startsWith('/kn/') || cleanPath.startsWith('/ml/')) {
        cleanPath = cleanPath.slice(3);
      } else if (cleanPath === '/kn' || cleanPath === '/ml') {
        cleanPath = '/';
      }

      let targetPath = cleanPath;
      if (newLang === 'kn') {
        targetPath = `/kn${cleanPath === '/' ? '' : cleanPath}`;
      } else if (newLang === 'ml') {
        targetPath = `/ml${cleanPath === '/' ? '' : cleanPath}`;
      }

      const currentSearch = window.location.search;
      const finalUrl = `${targetPath}${currentSearch}`;

      if (window.location.pathname + window.location.search !== finalUrl) {
        window.location.href = finalUrl;
      }
    }
  }, []);

  // Translation helper function supporting optional fallback text or params object
  const t = useCallback(
    (
      path: string,
      fallbackOrDefault?: string | TranslationParams,
      params?: TranslationParams
    ): string => {
      let fallbackText: string | undefined;
      let actualParams: TranslationParams | undefined = params;

      if (typeof fallbackOrDefault === 'string') {
        fallbackText = fallbackOrDefault;
      } else if (fallbackOrDefault && typeof fallbackOrDefault === 'object') {
        actualParams = fallbackOrDefault;
      }

      const keys = path.split('.');
      let current: any = dictionaries[language] || dictionaries.en;

      for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
          current = current[key];
        } else {
          // Fallback to English dictionary if key missing in target language
          let fallback: any = dictionaries.en;
          for (const fk of keys) {
            if (fallback && typeof fallback === 'object' && fk in fallback) {
              fallback = fallback[fk];
            } else {
              return fallbackText || path;
            }
          }
          current = fallback;
          break;
        }
      }

      if (typeof current !== 'string') {
        return fallbackText || path;
      }

      let result = current;
      if (actualParams) {
        Object.entries(actualParams).forEach(([paramKey, val]) => {
          result = result.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(val));
        });
      }

      return result;
    },
    [language]
  );

  // Localized Product Helper
  const tProduct = useCallback(
    <T extends Product | any>(product: T): T => {
      if (!product) return product;
      return getLocalizedProduct(product as Record<string, any>, language) as T;
    },
    [language]
  );

  // Localized Category Helper
  const tCategory = useCallback(
    (name: string, slug?: string): string => {
      return getLocalizedCategoryName(name, slug || name.toLowerCase().replace(/\s+/g, '-'), language);
    },
    [language]
  );

  // Localized Collection Helper
  const tCollection = useCallback(
    (name: string, slug?: string): string => {
      return getLocalizedCollectionName(name, slug || name.toLowerCase().replace(/\s+/g, '-'), language);
    },
    [language]
  );

  // Get localized path helper for internal links
  const getLocalizedPath = useCallback(
    (path: string): string => {
      if (!path || path.startsWith('http') || path.startsWith('//') || path.startsWith('mailto:')) {
        return path;
      }
      if (language === 'en') return path;
      const clean = path.startsWith('/') ? path : `/${path}`;
      return `/${language}${clean === '/' ? '' : clean}`;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        tProduct,
        tCategory,
        tCollection,
        getLocalizedPath,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
