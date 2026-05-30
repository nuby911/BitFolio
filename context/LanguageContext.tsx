'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { dictionary } from '@/lib/dictionary';

const LanguageContext = createContext<any>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState('id');
  const t = (key: string, path: string[]) => {
    let obj = dictionary[lang];
    for (const p of path) obj = obj[p];
    return obj[key] || key;
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useTranslation = () => useContext(LanguageContext);
