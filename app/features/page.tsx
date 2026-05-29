'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Rocket, ShieldCheck, Laptop, Cpu, Zap, Cloud } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#00dbe9 1px, transparent 1px), linear-gradient(90deg, #00dbe9 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             backgroundPosition: 'center center'
           }} 
      />
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05050A]/90 to-[#05050A] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b-[4px] border-[#3b494b] p-6 flex items-center justify-between z-10 bg-[#0a0a10]/80 backdrop-blur-md">
        <Link href="/#footer" className="flex items-center text-[#ff24e4] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-pulse"></span>
           <span>CORE FEATURES ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-5xl relative"
        >

          <div className="flex flex-col items-center text-center mb-16 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#00dbe9] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,219,233,0.3)]">
              <Zap className="w-12 h-12 text-[#00dbe9]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#00dbe9] mb-4">
              Fitur Utama Sistem
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-2xl">
              Arsitektur terdepan, tanpa kompromi. Pelajari apa yang membuat BitFolio menjadi generator portofolio masa depan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 hover:border-[#ff24e4] transition-all group relative">
              <div className="absolute top-0 right-0 p-1 bg-[#ff24e4] text-white text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Core_01
              </div>
              <Rocket className="w-10 h-10 text-[#ff24e4] mb-6 drop-shadow-[0_0_10px_rgba(255,36,228,0.5)]" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">No-Code Engine</h3>
              <p className="text-sm text-[#b9cacb] leading-relaxed">
                Anda cukup merakit portofolio mengisi form data, dan sistem akan langsung mengkompilasinya menjadi website statis bergaya tanpa menyentuh sebaris kode pun.
              </p>
            </div>

            <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 hover:border-[#33fb0a] transition-all group relative">
              <div className="absolute top-0 right-0 p-1 bg-[#33fb0a] text-black text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Core_02
              </div>
              <ShieldCheck className="w-10 h-10 text-[#33fb0a] mb-6 drop-shadow-[0_0_10px_rgba(51,251,10,0.5)]" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">Secure Auth JWT</h3>
              <p className="text-sm text-[#b9cacb] leading-relaxed">
                Log masuk sepenuhnya dilindungi oleh JSON Web Token (JWT) dengan kata sandi ter-hash sempurna menggunakan bcrypt berskala industri.
              </p>
            </div>

            <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 hover:border-[#00dbe9] transition-all group relative">
              <div className="absolute top-0 right-0 p-1 bg-[#00dbe9] text-[#002022] text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Core_03
              </div>
              <Cloud className="w-10 h-10 text-[#00dbe9] mb-6 drop-shadow-[0_0_10px_rgba(0,219,233,0.5)]" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">Stateless Media</h3>
              <p className="text-sm text-[#b9cacb] leading-relaxed">
                Semua unggahan gambar media di-stream otomatis ke Cloudinary, di-convert ke WebP dan disajikan lewat CDN global (sangat kompatibel dengan Google Cloud Run).
              </p>
            </div>

            <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 hover:border-[#ffe600] transition-all group relative">
              <div className="absolute top-0 right-0 p-1 bg-[#ffe600] text-black text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Core_04
              </div>
              <Laptop className="w-10 h-10 text-[#ffe600] mb-6 drop-shadow-[0_0_10px_rgba(255,230,0,0.5)]" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">Responsive Retro</h3>
              <p className="text-sm text-[#b9cacb] leading-relaxed">
                Meskipun di-desain dengan pendekatan Cyberpunk dan 8-bit yang kompleks, hasil portofolio 100% responsif dari ukuran ponsel hingga layar lebar.
              </p>
            </div>

            <div className="bg-[#10101a] border-[2px] border-[#3b494b] p-6 hover:border-[#ff24e4] transition-all group relative lg:col-span-2">
              <div className="absolute top-0 right-0 p-1 bg-[#ff24e4] text-white text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Core_05
              </div>
              <Cpu className="w-10 h-10 text-[#ff24e4] mb-6 drop-shadow-[0_0_10px_rgba(255,36,228,0.5)]" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">Dynamic Routing SSR</h3>
              <p className="text-sm text-[#b9cacb] leading-relaxed max-w-2xl">
                Portofolio publik Anda langsung dibuat secara Server-Side Rendering (SSR) via Next.js <code className="text-[#00dbe9]">/public/[username]</code>, memberikan SEO yang lebih baik, performa yang tak tertandingi di bawah beban, dan load page super instan.
              </p>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link href="/login?register=true" className="inline-block px-10 py-4 bg-[#00dbe9] text-[#002022] border-[4px] border-black shadow-[4px_4px_0_0_#000] hover:shadow-[0_0_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:bg-white font-bold uppercase tracking-widest transition-all">
              Mulai Inisialisasi Terminal
            </Link>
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
