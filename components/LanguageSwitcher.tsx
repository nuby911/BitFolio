'use client';
import { useTranslation } from '@/context/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useTranslation();
  return (
    <div className="flex space-x-2 text-[10px] font-bold uppercase tracking-widest">
      <button onClick={() => setLang('id')} className={lang === 'id' ? 'text-[#00dbe9]' : 'text-[#849495]'}>ID</button>
      <button onClick={() => setLang('en')} className={lang === 'en' ? 'text-[#00dbe9]' : 'text-[#849495]'}>EN</button>
      <button onClick={() => setLang('jp')} className={lang === 'jp' ? 'text-[#00dbe9]' : 'text-[#849495]'}>JP</button>
    </div>
  );
}
