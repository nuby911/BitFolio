'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Terminal, Sparkles, Server, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function DocsPage() {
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
        <Link href="/#footer" className="flex items-center text-[#00dbe9] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
           <span>READ MANUAL ONLINE</span>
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
              <BookOpen className="w-12 h-12 text-[#00dbe9]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#00dbe9] mb-3">
              Dokumentasi Sistem
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              Manual panduan lengkap operasional BitFolio Dashboard dan Publikasi Proyek.
            </p>
          </div>

          <div className="space-y-10 text-sm leading-relaxed text-[#e4e1ea]">
            
            {/* 1. Registrasi & Autentikasi */}
            <section className="bg-[#10101a] border border-[#3b494b] p-6 relative hover:border-[#ff24e4] transition-colors">
              <div className="absolute top-0 right-0 p-1 bg-[#ff24e4] text-white text-[9px] font-bold uppercase tracking-widest">
                Mod_01
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Terminal className="w-5 h-5 mr-3 text-[#ff24e4]" />
                Registrasi & Akses Dashboard
              </h2>
              <div className="space-y-3">
                <p>
                  Sistem kami mendasarkan autentikasi pada token JWT yang aman.
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Buka halaman utama, klik tombol <strong className="text-white">INITIATE DEPLOY</strong>.</li>
                  <li>Masukkan <strong className="text-[#00dbe9]">Username</strong> unik (akan menjadi URL publik Anda).</li>
                  <li>Masukkan Email dan Password yang kuat lalu klik Register.</li>
                  <li>Anda akan otomatis dialihkan ke Dashboard.</li>
                </ol>
              </div>
            </section>

            {/* 2. Pengisian Biodata & Kustomisasi */}
            <section className="bg-[#10101a] border border-[#3b494b] p-6 relative hover:border-[#ffe600] transition-colors">
              <div className="absolute top-0 right-0 p-1 bg-[#ffe600] text-black text-[9px] font-bold uppercase tracking-widest">
                Mod_02
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-3 text-[#ffe600]" />
                Kustomisasi Profil & Tema
              </h2>
              <div className="space-y-3">
                <p>
                  Atur penampilan portofolio pada menu <strong className="text-white">Pengaturan Profil</strong>:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Isi <strong className="text-white">Nama Lengkap</strong>, <strong className="text-white">Bio Pendek</strong>, dan tag keahlian Anda (Skill).</li>
                  <li>Pilih engine render tema Anda: <strong className="text-[#33fb0a]">8-Bit Retro</strong> atau <strong className="text-[#00dbe9]">Cyberpunk City</strong>.</li>
                  <li>Klik tombol <strong className="text-white">Update Profil</strong> untuk mengkompilasi data Anda ke database.</li>
                </ul>
              </div>
            </section>

            {/* 3. Manajemen Proyek */}
            <section className="bg-[#10101a] border border-[#3b494b] p-6 relative hover:border-[#33fb0a] transition-colors">
              <div className="absolute top-0 right-0 p-1 bg-[#33fb0a] text-black text-[9px] font-bold uppercase tracking-widest">
                Mod_03
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Server className="w-5 h-5 mr-3 text-[#33fb0a]" />
                Manajemen Aset Proyek
              </h2>
              <div className="space-y-3">
                <p>
                  Seluruh aset gambar (thumbnail proyek) diunggah dan dikonversi secara otomatis via Cloudinary (WebP).
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Pada dashboard tab Proyek, klik ikon (+) untuk <strong className="text-white">Tambah Proyek</strong>.</li>
                  <li>Isi Nama Proyek, Deskripsi singkat, URL Repository (GitHub) atau website proyek, dan pilih gambar (maksimum 2MB).</li>
                  <li>Untuk menghapus, gunakan tombol "Delete" (Sistem menggunakan metode <strong className="text-[#ff24e4]">Soft-Delete</strong> sehingga log Anda tetap aman namun tidak tampil ke publik).</li>
                </ul>
              </div>
            </section>

            {/* 4. Publikasi */}
            <section className="bg-[#10101a] border border-[#3b494b] p-6 relative hover:border-[#00dbe9] transition-colors">
              <div className="absolute top-0 right-0 p-1 bg-[#00dbe9] text-[#002022] text-[9px] font-bold uppercase tracking-widest">
                Mod_04
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-3 text-[#00dbe9]" />
                Publikasi & Deployment
              </h2>
              <div className="space-y-3">
                <p>
                  Sistem otomatis me-render laman statis portofolio publik setiap kali ada request (SSR Node.js).
                </p>
                <div className="bg-[#0a0a10] p-4 font-mono text-sm border border-[#3b494b]">
                  <span className="text-[#849495]">$</span> <span className="text-[#00dbe9]">URL Akses Publik Anda:</span><br/>
                  <span className="text-white">https://bitfolio.run/</span><span className="text-[#ffe600]">[username_anda]</span>
                </div>
                <p className="text-xs text-[#849495] mt-2">
                  *Anda bisa membagikan link publik ini ke HRD, Klien, atau jejaring sosial profesional.
                </p>
              </div>
            </section>

            <div className="border-t-[2px] border-dashed border-[#3b494b] pt-8 text-center text-[11px] text-[#849495]">
              <p>Sistem Manual: v3.0 / Terakhir Diperbarui</p>
              <p className="mt-2">Jika Anda menemukan kendala saat mengikuti instruksi, lapor bug via <Link href="/contact" className="text-[#00dbe9] hover:underline">Terminal Kontak</Link>.</p>
            </div>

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
