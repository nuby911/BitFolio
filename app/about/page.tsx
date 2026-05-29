'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Code2, Cpu, Rocket, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage() {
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
        <Link href="/" className="flex items-center text-[#00dbe9] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
           <span>CORE SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl bg-[#0e0e14] border-[4px] border-[#00dbe9] shadow-[10px_10px_0_0_rgba(0,219,233,0.5)] p-8 md:p-12 relative"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-[4px] border-l-[4px] border-white -translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-[4px] border-r-[4px] border-white translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[4px] border-l-[4px] border-white -translate-x-[4px] translate-y-[4px]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[4px] border-r-[4px] border-white translate-x-[4px] translate-y-[4px]"></div>

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#00dbe9] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,219,233,0.3)]">
              <Code2 className="w-12 h-12 text-[#00dbe9]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#00dbe9] mb-3">
              Tentang BitFolio
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              SaaS Portfolio Generator Berbasis No-Code dengan Tema Estetik Retro 8-bit dan Cyberpunk.
            </p>
          </div>

          <div className="space-y-12">
            
            {/* Story Section */}
            <section>
              <h2 className="text-2xl font-bold text-[#ff24e4] uppercase tracking-wide border-b border-[#3b494b] pb-2 mb-4 flex items-center">
                <Cpu className="w-6 h-6 mr-3" /> System_Origins
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#e4e1ea]">
                <p>
                  BitFolio dirancang khusus untuk memecahkan sebuah masalah sederhana namun penting bagi kreator digital dan developer: membuat portofolio profesional yang unik tanpa harus menulis kode dari nol.
                </p>
                <p>
                  Sistem ini berfokus pada dua tema futuristik dominan: estetika <span className="text-[#00dbe9] font-bold">Cyberpunk City</span> dan nostalgia <span className="text-[#ffe600] font-bold">8-Bit Retro</span>. Kami percaya bahwa portofolio bukan hanya tentang daftar keterampilan dan pekerjaan, melainkan tentang meninggalkan kesan yang kuat. BitFolio memberikan pengalaman visual yang memikat dengan memadukan unsur neon, glitch, dan retro.
                </p>
              </div>
            </section>

            {/* Features/Values Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#10101a] border border-[#3b494b] p-6 hover:border-[#33fb0a] transition-all">
                <Rocket className="w-8 h-8 text-[#33fb0a] mb-4" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2">No-Code Deploy</h3>
                <p className="text-[12px] text-[#849495]">Isi form data diri, keahlian, dan riwayat pekerjaan. Sistem engine kami akan mengkompilasinya menjadi portofolio hidup secara instan.</p>
              </div>
              <div className="bg-[#10101a] border border-[#3b494b] p-6 hover:border-[#ffe600] transition-all">
                <Shield className="w-8 h-8 text-[#ffe600] mb-4" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2">Secure & Optimized</h3>
                <p className="text-[12px] text-[#849495]">Dibangun menggunakan arsitektur modern Next.js di atas Google Cloud Run, dilengkapi otomatisasi optimasi aset via Cloudinary.</p>
              </div>
            </section>

            {/* Developer Section */}
            <section className="bg-[#1a1a24] border-[2px] border-[#3b494b] p-6 md:p-8 relative">
              <div className="absolute top-0 right-0 p-2 bg-[#ff24e4] text-white text-[10px] font-bold uppercase tracking-widest">
                Main_Maintainer
              </div>
              <h2 className="text-xl font-bold text-[#00dbe9] uppercase tracking-wide mb-4">
                Dibalik Layar
              </h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-3 text-sm text-[#e4e1ea]">
                  <p>
                    Proyek ini dipimpin dan dikembangkan sepenuhnya oleh <strong className="text-white">Rubby Ibnu Anantara</strong>, seorang Mahasiswa Manajemen Informatika dari <strong className="text-[#33fb0a]">POLINELA</strong>.
                  </p>
                  <p>
                    BitFolio hadir sebagai bentuk perwujudan proyek yang menggabungkan kemampuan desain UI/UX eksperimental dengan engineering handal pada ekosistem JavaScript modern (MERN Stack & Next.js).
                  </p>
                </div>
                <div className="flex-none flex flex-col justify-center">
                  <Link href="/contact" className="inline-block px-6 py-3 bg-transparent border-[2px] border-[#00dbe9] text-[#00dbe9] hover:bg-[#00dbe9] hover:text-[#002022] font-bold uppercase tracking-widest text-xs transition-colors text-center w-full md:w-auto">
                    Hubungi Developer
                  </Link>
                </div>
              </div>
            </section>

          </div>
        </motion.div>
      </main>
      
      {/* Footer minimal */}
      <footer className="w-full border-t border-[#3b494b] p-4 text-center z-10 bg-[#05050A]">
        <p className="text-[10px] uppercase text-[#849495] font-bold tracking-widest">
           © {new Date().getFullYear()} BITFOLIO. HAK CIPTA DILINDUNGI.
        </p>
      </footer>
    </div>
  );
}
