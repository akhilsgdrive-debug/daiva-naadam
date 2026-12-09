import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Language } from '../types';

type Dictionary = Record<string, { te: string; en: string }>;

const dictionary: Dictionary = {
  home: { te: 'హోమ్', en: 'Home' },
  deities: { te: 'దేవతలు', en: 'Deities' },
  stotrams: { te: 'స్తోత్రాలు', en: 'Stotrams' },
  mantras: { te: 'మంత్రాలు', en: 'Mantras' },
  songs: { te: 'భక్తి గీతాలు', en: 'Devotional Songs' },
  temples: { te: 'దేవాలయాలు', en: 'Temples' },
  festivals: { te: 'పండుగలు', en: 'Festivals' },
  spiritual: { te: 'ఆధ్యాత్మికం', en: 'Spiritual Knowledge' },
  about: { te: 'మా గురించి', en: 'About Us' },
  read: { te: 'చదవండి', en: 'Read' },
  explore: { te: 'అన్వేషించండి', en: 'Explore' },
  listen: { te: 'వినండి', en: 'Listen' },
  search: { te: 'వెతకండి…', en: 'Search…' },
  signIn: { te: 'లాగిన్', en: 'Sign in' },
  viewAll: { te: 'అన్నీ చూడండి', en: 'View all' },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (value: Language) => void;
  t: (key: string) => string;
  text: (te: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('dn-language') as Language) || 'te';
  });

  const setLanguage = (value: Language) => {
    setLanguageState(value);
    localStorage.setItem('dn-language', value);
    document.documentElement.lang = value;
  };

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (key: string) => dictionary[key]?.[language] ?? key,
    text: (te: string, en: string) => language === 'te' ? te : en,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
