import React, { createContext, useState, useContext } from 'react';
import locales from '../locales.json';

type Language = 'en' | 'hi';
type TranslationKeys = keyof typeof locales.en;

const TranslationContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: TranslationKeys) => string;
} | undefined>(undefined);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');
  const t = (key: TranslationKeys) => locales[lang][key] || locales['en'][key];

  return (
    <TranslationContext.Provider value={{ lang, setLang, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTrans = () => {
  const context = useContext(TranslationContext);
  if (!context) throw new Error('useTrans must be used within TranslationProvider');
  return context;
};