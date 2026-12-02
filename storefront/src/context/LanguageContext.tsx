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

export const STORAGE_KEY = 'beadsbliss_language';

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

  // Always use English ('en') across the storefront
  useEffect(() => {
    setIsMounted(true);
    try {
      setLanguageState('en');
      localStorage.setItem(STORAGE_KEY, 'en');
      document.cookie = `${STORAGE_KEY}=en; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = 'en';
    } catch {}
  }, []);

  // Handle explicit language change by user (locked to English)
  const setLanguage = useCallback((_newLang: Language) => {
    setLanguageState('en');
    try {
      localStorage.setItem(STORAGE_KEY, 'en');
      document.cookie = `${STORAGE_KEY}=en; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = 'en';

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
        window.dispatchEvent(new Event('beadsbliss-language-changed'));
      }
    } catch {}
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
      return path;
    },
    []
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
