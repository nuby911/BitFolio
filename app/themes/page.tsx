'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Monitor, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export default function ThemesPage() {
  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#fbb034 1px, transparent 1px), linear-gradient(90deg, #fbb034 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             backgroundPosition: 'center center'
           }} 
      />
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05050A]/90 to-[#05050A] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b-[4px] border-[#3b494b] p-6 flex items-center justify-between z-10 bg-[#0a0a10]/80 backdrop-blur-md">
        <Link href="/#footer" className="flex items-center text-[#fbb034] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#fbb034] animate-pulse"></span>
           <span>THEME ENGINE ONLINE</span>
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
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#fbb034] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(251,176,52,0.3)]">
              <Monitor className="w-12 h-12 text-[#fbb034]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#fbb034] mb-4">
              Tema Portofolio
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-2xl">
              Kami membatasi pilihan untuk menjaga kualitas estertik. Pilih di antara dua dimensi tema untuk membatasi cognitive overload.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Cyberpunk City */}
            <div className="bg-[#10101a] border-[4px] border-[#00dbe9] shadow-[8px_8px_0_0_rgba(0,219,233,0.3)] flex flex-col overflow-hidden">
              <div className="h-48 relative border-b-[4px] border-[#00dbe9] bg-[#05050A]">
                  {/* Mockup for Cyberpunk */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00dbe9]/20 to-black pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                  <div className="flex h-full flex-col p-4 justify-between z-10 relative">
                      <div className="flex justify-between items-center text-[#00dbe9] text-[10px] uppercase font-bold tracking-widest">
                          <span>SYSTEM_VIEW.EXE</span>
                          <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-pulse"></span>
                      </div>
                      <div className="space-y-2">
                        <div className="w-2/3 h-6 bg-[#00dbe9]/20 border border-[#00dbe9]"></div>
                        <div className="w-1/2 h-3 bg-[#00dbe9]/10"></div>
                      </div>
                  </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-[family-name:var(--font-vt323)] text-white uppercase tracking-wider drop-shadow-[1px_1px_0_#00dbe9]">Cyberpunk City</h3>
                    <Palette className="w-5 h-5 text-[#00dbe9]" />
                </div>
                <p className="text-sm text-[#b9cacb] leading-relaxed mb-6 flex-1">
                  Estetika neon futuristik dengan warna dasar <strong>Vanta Black</strong> dan aksen <strong>Cyan Glitch</strong>. Cocok untuk Software Engineer, Hacker, dan Digital Artist yang ingin tampil modern dan berteknologi tinggi.
                </p>
                <div className="flex space-x-2">
                    <div className="w-4 h-4 bg-[#0D0D0D] border border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#00FFFF] border border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#FF00FF] border border-gray-600"></div>
                </div>
              </div>
            </div>

            {/* 8-Bit Retro */}
            <div className="bg-[#10101a] border-[4px] border-[#ff24e4] shadow-[8px_8px_0_0_rgba(255,36,228,0.3)] flex flex-col overflow-hidden">
              <div className="h-48 relative border-b-[4px] border-[#ff24e4] bg-[#1A1A2E]">
                  {/* Mockup for 8-bit */}
                  <div className="flex h-full flex-col p-4 justify-between z-10 relative">
                     <div className="flex justify-between items-center text-[#ff24e4] text-[10px] uppercase font-bold tracking-widest" style={{ fontFamily: 'var(--font-press-start-2p), monospace' }}>
                          <span>SCORE: 999</span>
                          <span>LVL_1</span>
                      </div>
                      <div className="space-y-4">
                        <div className="w-1/2 h-4 bg-[#ff24e4]"></div>
                        <div className="w-1/3 h-2 bg-[#ff24e4]/50"></div>
                      </div>
                  </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white uppercase tracking-wider drop-shadow-[1px_1px_0_#ff24e4]" style={{ fontFamily: 'var(--font-press-start-2p), monospace' }}>8-Bit Retro</h3>
                    <Palette className="w-5 h-5 text-[#ff24e4]" />
                </div>
                <p className="text-sm text-[#b9cacb] leading-relaxed mb-6 flex-1 mt-4">
                  Desain konsol game klasik dengan warna dasar <strong>Deep Purple</strong> dan aksen <strong>Crimson Red</strong>. Hadir dengan "hard edge shadow" boxy dan tipografi pixel yang khas. Cocok untuk Game Dev dan Ilustrator.
                </p>
                <div className="flex space-x-2">
                    <div className="w-4 h-4 bg-[#1A1A2E] border border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#E94560] border border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#F5A623] border border-gray-600"></div>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link href="/login?register=true" className="inline-block px-10 py-4 bg-[#fbb034] text-black border-[4px] border-black shadow-[4px_4px_0_0_#000] hover:shadow-[0_0_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:bg-white font-bold uppercase tracking-widest transition-all">
              Terapkan Pada Portofolio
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
