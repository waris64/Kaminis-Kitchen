'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr');

  useEffect(() => {
    const savedLang = localStorage.getItem('lebardo_lang');
    if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
      setLang(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = lang === 'fr' ? 'en' : 'fr';
    setLang(newLang);
    localStorage.setItem('lebardo_lang', newLang);
  };

  const t = (section, key) => {
    try {
      if (key) {
        return translations[lang][section][key];
      }
      return translations[lang][section];
    } catch (error) {
      return `Missing translation: ${section}.${key || ''}`;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
