'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Palette, Type, LayoutTemplate, Paintbrush } from 'lucide-react';
import { motion } from 'motion/react';

export default function DesignGuidePage() {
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
        <Link href="/#footer" className="flex items-center text-[#ff24e4] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-pulse"></span>
           <span>DESIGN TOKENS ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl bg-[#0e0e14] border-[4px] border-[#ff24e4] shadow-[10px_10px_0_0_rgba(255,36,228,0.5)] p-8 md:p-12 relative"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-[4px] border-l-[4px] border-white -translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-[4px] border-r-[4px] border-white translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[4px] border-l-[4px] border-white -translate-x-[4px] translate-y-[4px]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[4px] border-r-[4px] border-white translate-x-[4px] translate-y-[4px]"></div>

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#ff24e4] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,36,228,0.3)]">
              <Palette className="w-12 h-12 text-[#ff24e4]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#ff24e4] mb-3">
              Panduan Desain
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              Token visual dan aturan antarmuka untuk ekosistem BitFolio.
            </p>
          </div>

          <div className="space-y-12">
            
            {/* Color Palette */}
            <section>
              <h2 className="text-2xl font-bold text-[#00dbe9] uppercase tracking-wide border-b border-[#3b494b] pb-2 mb-6 flex items-center">
                <Paintbrush className="w-6 h-6 mr-3" /> Palet Warna
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#05050A]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Deep Void</p>
                  <p className="text-[10px] text-[#849495]">#05050A / BG Primer</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#00dbe9]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Cyan Glitch</p>
                  <p className="text-[10px] text-[#849495]">#00DBE9 / Aksen 1</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#ff24e4]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Neon Magenta</p>
                  <p className="text-[10px] text-[#849495]">#FF24E4 / Aksen 2</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#ffe600]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Cyber Yellow</p>
                  <p className="text-[10px] text-[#849495]">#FFE600 / Warning / Aksen 3</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#33fb0a]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Matrix Green</p>
                  <p className="text-[10px] text-[#849495]">#33FB0A / Sukses</p>
                </div>
                 <div className="space-y-2">
                  <div className="h-20 w-full border-[2px] border-[#3b494b] bg-[#3b494b]"></div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Steel Slate</p>
                  <p className="text-[10px] text-[#849495]">#3B494B / Border / Garis</p>
                </div>
              </div>
            </section>

            {/* Typography */}
            <section>
              <h2 className="text-2xl font-bold text-[#ffe600] uppercase tracking-wide border-b border-[#3b494b] pb-2 mb-6 flex items-center">
                <Type className="w-6 h-6 mr-3" /> Tipografi
              </h2>
              <div className="space-y-6">
                <div className="bg-[#10101a] border border-[#3b494b] p-6 relative">
                  <div className="absolute top-0 right-0 p-1 bg-[#ffe600] text-black text-[9px] font-bold uppercase tracking-widest">Press_Start_2P</div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-press-start-2p), monospace' }}>
                    HEADER RETRO
                  </h3>
                  <p className="text-sm text-[#849495]">Digunakan secara eksklusif pada tema 8-Bit Retro untuk kesan nostalgia konsol lawas.</p>
                </div>
                <div className="bg-[#10101a] border border-[#3b494b] p-6 relative">
                  <div className="absolute top-0 right-0 p-1 bg-[#00dbe9] text-[#002022] text-[9px] font-bold uppercase tracking-widest">VT323</div>
                  <h3 className="text-4xl text-white mb-2 font-[family-name:var(--font-vt323)] uppercase">
                    Cyberpunk Terminal Header
                  </h3>
                  <p className="text-sm text-[#849495]">Digunakan pada heading besar, judul utama, logo teks utama. Memberi kesan command prompt beresolusi tinggi.</p>
                </div>
                <div className="bg-[#10101a] border border-[#3b494b] p-6 relative">
                  <div className="absolute top-0 right-0 p-1 bg-[#3b494b] text-white text-[9px] font-bold uppercase tracking-widest">Inter / Courier New</div>
                  <h3 className="text-lg font-bold text-white mb-2 font-mono">
                    Body Text & Paragraph Engine
                  </h3>
                  <p className="text-sm text-[#849495]">Demi keterbacaan (readability) NFR ≥ 85 Lighthouse score, bagian deskripsi yang panjang menggunakan font standard web aman yang ber-taste teknis.</p>
                </div>
              </div>
            </section>

            {/* Themes */}
            <section>
               <h2 className="text-2xl font-bold text-[#33fb0a] uppercase tracking-wide border-b border-[#3b494b] pb-2 mb-6 flex items-center">
                <LayoutTemplate className="w-6 h-6 mr-3" /> Struktur Tema Inti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="bg-[#1a1a24] border-[2px] border-[#3b494b] p-6 group cursor-pointer hover:border-[#ff24e4] transition-all">
                  <h4 className="text-[#ff24e4] font-bold mb-3 uppercase tracking-wider text-base">Tema: 8-Bit Retro</h4>
                  <ul className="list-square list-inside space-y-2 text-[#e4e1ea]">
                    <li>Latar: <span className="font-bold">#1A1A2E</span> (Deep Purple)</li>
                    <li>Aksen Utama: <span className="font-bold">#E94560</span> (Crimson Red)</li>
                    <li>Sifat Tepi: <span className="font-bold">Solid & Hard</span> (Drop-shadow murni tanpa blur).</li>
                    <li>Animasi: Efek sprite berjalan, pergerakan pixel art blocky.</li>
                  </ul>
                </div>
                 <div className="bg-[#1a1a24] border-[2px] border-[#3b494b] p-6 group cursor-pointer hover:border-[#00dbe9] transition-all">
                  <h4 className="text-[#00dbe9] font-bold mb-3 uppercase tracking-wider text-base">Tema: Cyberpunk City</h4>
                  <ul className="list-square list-inside space-y-2 text-[#e4e1ea]">
                    <li>Latar: <span className="font-bold">#0D0D0D</span> (Vanta Black)</li>
                    <li>Aksen Utama: <span className="font-bold">#00FFFF</span> (Neon Cyan)</li>
                    <li>Sifat Tepi: <span className="font-bold">Glowing Glow</span> (Box-shadow dengan blur radius tinggi).</li>
                    <li>Animasi: Glitch text, neon flicker sign, scanline layar CRT.</li>
                  </ul>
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
