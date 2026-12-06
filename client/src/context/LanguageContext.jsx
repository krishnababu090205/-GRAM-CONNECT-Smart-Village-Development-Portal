import { createContext, useContext, useState } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('asr_lang') || 'en');

  const changeLanguage = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('asr_lang', nextLang);
  };

  const t = translations[lang] || translations.en;

  const pick = (bilingualValue) => {
    if (!bilingualValue) return '';
    if (typeof bilingualValue === 'string') return bilingualValue;
    return bilingualValue[lang] || bilingualValue.en || '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLanguage, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
