'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useTranslation } from '@/context/LanguageContext';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  const menuItems = [
    { key: 'home', href: '#home' },
    { key: 'about', href: '/about' },
    { key: 'blog', href: '/blog' },
    { key: 'join', href: '/login?register=true' },
    { key: 'login', href: '/login' },
    { key: 'showcase', href: '/showcase' },
  ];

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-[#849495] hover:text-[#00dbe9] border-[2px] border-[#3b494b] p-2"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-[#05050A] border-b-[4px] border-[#3b494b] p-6 flex flex-col space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-40">
          {menuItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold uppercase tracking-widest text-[#e4e1ea] hover:text-[#00dbe9] transition-colors"
            >
              {t(item.key, ["nav"])}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
