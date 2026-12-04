import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  DocumentStatus,
  SchemeCategory,
  SchemeDocument,
  SchemeLevel,
  SupportedLanguage,
  WelfareScheme,
} from '../data/schemes';
import {
  TRANSLATIONS,
  type GenderKey,
  type LocalizedDocumentContent,
  type LocalizedSchemeContent,
  type MatchStatusKey,
  type OccupationKey,
  type TranslationDictionary,
} from './translations';

const STORAGE_KEY = 'yojanasetu_lang';

const HTML_LANG_CODES: Record<SupportedLanguage, string> = {
  English: 'en',
  Hindi: 'hi',
  Marathi: 'mr',
};

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'Marathi';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'English' || saved === 'Hindi' || saved === 'Marathi') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'Marathi';
}

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  getSchemeText: (scheme: WelfareScheme) => LocalizedSchemeContent;
  getDocText: (doc: SchemeDocument) => LocalizedDocumentContent;
  getCategoryName: (category: SchemeCategory) => string;
  getCategoryDetail: (category: SchemeCategory) => {
    description: string;
    examples: string;
  };
  formatLevel: (level: SchemeLevel | 'All') => string;
  formatMatchStatus: (status: MatchStatusKey) => string;
  formatDocStatus: (status: DocumentStatus) => string;
  formatOccupation: (occupation: string) => string;
  formatGender: (gender: GenderKey) => string;
  formatDistrict: (district: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(getInitialLanguage);

  const setLanguage = useCallback((nextLang: SupportedLanguage) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dict = TRANSLATIONS[language];
    document.documentElement.lang = HTML_LANG_CODES[language];
    document.title = dict.pageTitle;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const t = TRANSLATIONS[language];

    return {
      language,
      setLanguage,
      t,
      getSchemeText: (scheme) => {
        const localized = t.domain.schemes[scheme.id];
        if (localized) return localized;
        const localizedDisplayName =
          language === 'Marathi'
            ? scheme.marathiName
            : language === 'Hindi'
              ? scheme.hindiName
              : scheme.name;
        return {
          displayName: localizedDisplayName,
          benefit: scheme.benefit,
          summary: scheme.summary,
          eligibilityExplanation: scheme.eligibilityExplanation,
          verifiedDate: scheme.verifiedDate,
          portalLabel: scheme.officialPortalName,
        };
      },
      getDocText: (doc) => {
        const localized = t.domain.documents[doc.id];
        if (localized) return localized;
        return {
          name: doc.name,
          whereToGet: doc.whereToGet,
          note: doc.note,
        };
      },
      getCategoryName: (category) => t.categories.names[category] ?? category,
      getCategoryDetail: (category) =>
        t.categories.details[category] ?? { description: '', examples: '' },
      formatLevel: (level) => t.domain.levels[level] ?? level,
      formatMatchStatus: (status) => t.domain.matchStatuses[status] ?? status,
      formatDocStatus: (status) => t.domain.documentStatuses[status] ?? status,
      formatOccupation: (occupation) =>
        t.domain.occupations[occupation as OccupationKey] ?? occupation,
      formatGender: (gender) => t.domain.genders[gender] ?? gender,
      formatDistrict: (district) => t.domain.districts[district] ?? district,
    };
  }, [language, setLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
