'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Database, Lock, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function PrivacyPage() {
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
        <Link href="/#footer" className="flex items-center text-[#00dbe9] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
           <span>LEGAL TERMINAL ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl bg-[#0e0e14] border-[4px] border-[#33fb0a] shadow-[10px_10px_0_0_rgba(51,251,10,0.5)] p-8 md:p-12 relative"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-[4px] border-l-[4px] border-white -translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-[4px] border-r-[4px] border-white translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[4px] border-l-[4px] border-white -translate-x-[4px] translate-y-[4px]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[4px] border-r-[4px] border-white translate-x-[4px] translate-y-[4px]"></div>

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#33fb0a] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(51,251,10,0.3)]">
              <ShieldCheck className="w-12 h-12 text-[#33fb0a]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#33fb0a] mb-3">
              Kebijakan Privasi
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              Terminologi dan protokol keamanan tentang bagaimana data Anda diproses di ekosistem BitFolio.
            </p>
          </div>

          <div className="space-y-10 text-sm leading-relaxed text-[#e4e1ea]">
            
            <section className="bg-[#10101a] border-l-[4px] border-[#00dbe9] p-6 relative">
              <div className="absolute top-0 right-0 p-1 bg-[#00dbe9] text-[#002022] text-[9px] font-bold uppercase tracking-widest">
                Data_Collections
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Database className="w-5 h-5 mr-3 text-[#00dbe9]" />
                1. Data yang Kami Kumpulkan
              </h2>
              <div className="space-y-3">
                <p>
                  Sistem kami beroperasi berdasarkan data esensial yang Anda berikan untuk menghasilkan kompilasi portofolio generik Anda. Data tersebut meliputi:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li><strong className="text-white">Kredensial Akun:</strong> Username dan Alamat Email, yang hanya digunakan sebagai ID autentikasi. Password dienkripsi secara irreversibel dengan algoritma hash tingkat lanjut.</li>
                  <li><strong className="text-white">Data Profil Portofolio:</strong> Nama lengkap, biodata, spesialisasi, daftar riwayat pendidikan, serta detail karir.</li>
                  <li><strong className="text-white">Media dan Aset:</strong> Gambar profil dan thumbnail proyek (yang dikelola dengan standar optimalisasi melalui sistem penyimpanan pihak ketiga terenkripsi, Cloudinary).</li>
                </ul>
              </div>
            </section>

            <section className="bg-[#10101a] border-l-[4px] border-[#ffe600] p-6 relative">
              <div className="absolute top-0 right-0 p-1 bg-[#ffe600] text-black text-[9px] font-bold uppercase tracking-widest">
                Data_Utilization
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <UserCheck className="w-5 h-5 mr-3 text-[#ffe600]" />
                2. Penggunaan Informasi
              </h2>
              <div className="space-y-3">
                <p>
                  BitFolio hanya menggunakan data yang Anda serahkan semata-mata untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Meng-render UI halaman web portofolio publik Anda (<code className="text-[#00dbe9]">bitfolio.run/username</code>).</li>
                  <li>Memberikan akses administratif (dashboard) ke manajemen konten mandiri.</li>
                  <li>BitFolio <strong className="text-[#ff24e4]">TIDAK</strong> akan memperjualbelikan, mengekstrak secara ilegal (scraping internal), atau mendistribusikan data kontak ke agen periklanan eksternal.</li>
                </ul>
              </div>
            </section>

            <section className="bg-[#10101a] border-l-[4px] border-[#ff24e4] p-6 relative">
              <div className="absolute top-0 right-0 p-1 bg-[#ff24e4] text-white text-[9px] font-bold uppercase tracking-widest">
                Security_Protocol
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Lock className="w-5 h-5 mr-3 text-[#ff24e4]" />
                3. Keamanan Penyimpanan
              </h2>
              <div className="space-y-3">
                <p>
                  Sistem kami di-deploy di infrastruktur Google Cloud, menggunakan Google Cloud Run. Variabel environment kami disandikan secara ketat melalui Google Secret Manager. Akses ke database NoSQL (MongoDB Atlas) menggunakan parameter Network Whitelist dan standar IP proteksi berenkripsi TLS.
                </p>
                <p>
                  Meskipun kami membangun arsitektur paling kokoh di tingkat software engineer, tidak ada pertukaran protokol internet yang secara absolut terjamin dari ancaman siber 100%. User disarankan menggunakan autentikasi kompleks dan menjaga rahasia password masing-masing.
                </p>
              </div>
            </section>

            <div className="border-t-[2px] border-dashed border-[#3b494b] pt-8 text-center text-[11px] text-[#849495]">
              <p>Revisi Protokol Terakhir: v3.0 / Siklus Sistem Current</p>
              <p className="mt-2">Jika Anda mencurigai adanya celah atau pelanggaran data, segera informasikan melalui terminal komunikasi di laman <Link href="/contact" className="text-[#00dbe9] hover:underline">Kontak Info</Link>.</p>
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
