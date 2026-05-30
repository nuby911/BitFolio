'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Github, Linkedin, MapPin, Terminal, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function ContactPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#ff24e4 1px, transparent 1px), linear-gradient(90deg, #ff24e4 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             backgroundPosition: 'center center'
           }} 
      />
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05050A]/90 to-[#05050A] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b-[4px] border-[#3b494b] p-6 flex items-center justify-between z-10 bg-[#0a0a10]/80 backdrop-blur-md">
        <Link href="/#footer" className="flex items-center text-[#00dbe9] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="flex items-center space-x-6">
           <LanguageSwitcher />
           <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
             <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
             <span>SECURE CONNECTION</span>
           </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl bg-[#0e0e14] border-[4px] border-[#00dbe9] shadow-[10px_10px_0_0_rgba(255,36,228,0.5)] p-8 md:p-12 relative"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-[4px] border-l-[4px] border-white -translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-[4px] border-r-[4px] border-white translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[4px] border-l-[4px] border-white -translate-x-[4px] translate-y-[4px]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[4px] border-r-[4px] border-white translate-x-[4px] translate-y-[4px]"></div>

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#ff24e4] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,36,228,0.3)]">
              <Terminal className="w-12 h-12 text-[#ff24e4]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#ff24e4] mb-3">
              {t("title", ["contact"])}
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              Hubungi developer di balik sistem BitFolio untuk pertanyaan, bug report, atau kolaborasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#00dbe9] uppercase tracking-wide border-b border-[#3b494b] pb-2">
                Developer Profile
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-[#849495] uppercase font-bold tracking-widest block mb-1">{t("name", ["contact"])}</label>
                  <p className="text-white text-lg font-bold">Rubby Ibnu Anantara</p>
                </div>
                
                <div>
                  <label className="text-[10px] text-[#849495] uppercase font-bold tracking-widest block mb-1">{t("inst", ["contact"])}</label>
                  <p className="text-[#e4e1ea]">Mahasiswa Manajemen Informatika</p>
                  <p className="text-[#e4e1ea] font-bold text-sm mt-1 bg-[#1a1a24] inline-block px-2 py-1 border border-[#3b494b]">POLINELA</p>
                </div>
                
                <div>
                  <label className="text-[10px] text-[#849495] uppercase font-bold tracking-widest block mb-1">{t("role", ["contact"])}</label>
                  <p className="text-[#ffe600] text-sm uppercase font-bold tracking-wider">Lead Developer & Maintainer</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#ff24e4] uppercase tracking-wide border-b border-[#3b494b] pb-2">
                Comm Channels
              </h2>
              
              <div className="space-y-4">
                <a href="mailto:rubbyibnu17@gmail.com" className="flex items-center group p-3 border border-[#3b494b] bg-[#0a0a10] hover:border-[#00dbe9] hover:bg-[#10101a] transition-all cursor-pointer">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#1a1a24] text-[#00dbe9] group-hover:bg-[#00dbe9] group-hover:text-[#002022] transition-colors mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#849495] uppercase font-bold tracking-widest">{t("email", ["contact"])}</span>
                    <span className="text-white group-hover:text-[#00dbe9] transition-colors text-sm break-all">rubbyibnu17@gmail.com</span>
                  </div>
                </a>

                <a href="https://github.com/nuby911" target="_blank" rel="noopener noreferrer" className="flex items-center group p-3 border border-[#3b494b] bg-[#0a0a10] hover:border-white hover:bg-[#10101a] transition-all cursor-pointer">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#1a1a24] text-white group-hover:bg-white group-hover:text-black transition-colors mr-4">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#849495] uppercase font-bold tracking-widest">{t("github", ["contact"])}</span>
                    <span className="text-white text-sm break-all">github.com/nuby911</span>
                  </div>
                </a>

                <a href="https://wa.me/6285609199965" target="_blank" rel="noopener noreferrer" className="flex items-center group p-3 border border-[#3b494b] bg-[#0a0a10] hover:border-[#33fb0a] hover:bg-[#10101a] transition-all cursor-pointer">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#1a1a24] text-[#33fb0a] group-hover:bg-[#33fb0a] group-hover:text-black transition-colors mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#849495] uppercase font-bold tracking-widest">{t("wa", ["contact"])}</span>
                    <span className="text-white group-hover:text-[#33fb0a] transition-colors text-sm break-all">085609199965</span>
                  </div>
                </a>

                <div className="flex items-center group p-3 border border-[#3b494b] bg-[#0a0a10]">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#1a1a24] text-[#e4e1ea] mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#849495] uppercase font-bold tracking-widest">{t("loc", ["contact"])}</span>
                    <span className="text-[#e4e1ea] text-sm">Indonesia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
      
      {/* Footer minimal untuk halaman kontak */}
      <footer className="w-full border-t border-[#3b494b] p-4 text-center z-10 bg-[#05050A]">
        <p className="text-[10px] uppercase text-[#849495] font-bold tracking-widest">
           © {new Date().getFullYear()} BITFOLIO. HAK CIPTA DILINDUNGI.
        </p>
      </footer>
    </div>
  );
}
