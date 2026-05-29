'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, GitCommit, GitMerge, FileCode, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function ChangelogPage() {
  const versions = [
    {
      version: 'v3.0.0',
      date: '24 Mei 2026',
      badge: 'CURRENT RELEASE',
      color: '#33fb0a',
      changes: [
        { type: 'feature', text: 'Migrasi arsitektur container ke Google Cloud Run dengan scaling otomatis.' },
        { type: 'feature', text: 'Implementasi Cloudinary SDK untuk kompresi dan manajemen cache WebP.' },
        { type: 'fix', text: 'Perbaikan bug upload gambar hilang pada stateless server environment.' },
        { type: 'style', text: 'Re-design halaman sistem dokumentasi dengan tema Retro & Terminal.' }
      ]
    },
    {
      version: 'v2.1.0',
      date: '10 April 2026',
      badge: 'PREVIOUS',
      color: '#00dbe9',
      changes: [
        { type: 'feature', text: 'Dashboard builder rilis stabil dengan Form Data Tersinkronisasi.' },
        { type: 'feature', text: 'Rilis 2 engine Tema Eksklusif (Cyberpunk City dan 8-Bit Retro).' },
        { type: 'security', text: 'Autentikasi diubah penuh menggunakan JWT Token Bearer flow.' }
      ]
    },
    {
      version: 'v1.0.0-beta',
      date: '15 Maret 2026',
      badge: 'INITIAL',
      color: '#ff24e4',
      changes: [
        { type: 'feature', text: 'Rilis Landing Page awal dengan animasi meteor canvas.' },
        { type: 'feature', text: 'Setup schema MongoDB (Kredensial, Bio, Project).' },
        { type: 'fix', text: 'Penerapan bcrypt salt > 10 untuk database user.' }
      ]
    }
  ];

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'feature': return 'bg-[#00dbe9] text-[#002022]';
      case 'fix': return 'bg-[#ffe600] text-black';
      case 'security': return 'bg-[#ff24e4] text-white';
      case 'style': return 'bg-[#33fb0a] text-[#106e00]';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#33fb0a 1px, transparent 1px), linear-gradient(90deg, #33fb0a 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             backgroundPosition: 'center center'
           }} 
      />
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05050A]/90 to-[#05050A] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b-[4px] border-[#3b494b] p-6 flex items-center justify-between z-10 bg-[#0a0a10]/80 backdrop-blur-md">
        <Link href="/#footer" className="flex items-center text-[#33fb0a] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
           <span>VERSION CONTROL ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl relative"
        >

          <div className="flex flex-col items-center text-center mb-16 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#33fb0a] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(51,251,10,0.3)]">
              <GitCommit className="w-12 h-12 text-[#33fb0a]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#33fb0a] mb-4">
              Pembaruan Versi
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-2xl">
              Catatan lintasan repository. Melacak perbaikan, optimasi, dan fitur baru yang dirilis pada sistem agregator.
            </p>
          </div>

          <div className="space-y-12 border-l-[4px] border-[#3b494b] ml-4 md:ml-10">
            {versions.map((version, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12">
                 {/* Timeline Dot */}
                 <div className="absolute top-0 left-[-14px] w-6 h-6 border-[4px] border-[#0a0a10] bg-[#3b494b] rounded-full z-10 flex items-center justify-center" style={{ borderColor: '#0a0a10', backgroundColor: version.color }}>
                 </div>
                 
                 <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 shadow-md transition-all hover:border-[#849495]">
                    <div className="flex flex-wrap items-center justify-between mb-4 border-b border-[#3b494b] pb-4">
                       <div className="flex items-center space-x-4">
                          <h2 className="text-2xl font-bold text-white uppercase tracking-wider font-[family-name:var(--font-vt323)]">{version.version}</h2>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#002022] px-2 py-1" style={{ backgroundColor: version.color }}>
                            {version.badge}
                          </span>
                       </div>
                       <div className="text-xs text-[#849495] font-bold flex items-center mt-2 md:mt-0">
                         <GitMerge className="w-4 h-4 mr-2" />
                         {version.date}
                       </div>
                    </div>
                    
                    <ul className="space-y-4">
                      {version.changes.map((change, i) => (
                        <li key={i} className="flex items-start text-sm">
                          <span className={`flex-shrink-0 px-2 py-0.5 text-[9px] uppercase font-bold tracking-widest rounded-sm mr-4 mt-0.5 ${getBadgeColor(change.type)}`}>
                            {change.type}
                          </span>
                          <span className="text-[#e4e1ea] leading-relaxed">
                            {change.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                 </div>
              </div>
            ))}
          </div>

        </motion.div>
      </main>
      
      {/* Footer minimal */}
      <footer className="w-full border-t border-[#3b494b] p-4 text-center z-10 bg-[#05050A]">
        <p className="text-[10px] uppercase text-[#849495] font-bold tracking-widest">
           © {new Date().getFullYear()} BITFOLIO DEV TEAM.
        </p>
      </footer>
    </div>
  );
}
