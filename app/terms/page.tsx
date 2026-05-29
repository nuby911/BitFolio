'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Scale, Code, AlertTriangle, ScrollText } from 'lucide-react';
import { motion } from 'motion/react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#ffe600 1px, transparent 1px), linear-gradient(90deg, #ffe600 1px, transparent 1px)',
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
           <span className="w-2 h-2 rounded-full bg-[#ffe600] animate-pulse"></span>
           <span>LEGAL COMPLIANCE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl bg-[#0e0e14] border-[4px] border-[#ffe600] shadow-[10px_10px_0_0_rgba(255,230,0,0.5)] p-8 md:p-12 relative"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-[4px] border-l-[4px] border-white -translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-[4px] border-r-[4px] border-white translate-x-[4px] -translate-y-[4px]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[4px] border-l-[4px] border-white -translate-x-[4px] translate-y-[4px]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[4px] border-r-[4px] border-white translate-x-[4px] translate-y-[4px]"></div>

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-10">
            <div className="w-24 h-24 bg-[#1a1a24] border-[4px] border-[#ffe600] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,230,0,0.3)]">
              <ScrollText className="w-12 h-12 text-[#ffe600]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#ffe600] mb-3">
              Syarat & Ketentuan
            </h1>
            <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest max-w-lg">
              Perjanjian Penggunaan Layanan BitFolio. Akses Sistem Berarti Anda Setuju Mematuhi.
            </p>
          </div>

          <div className="space-y-10 text-sm leading-relaxed text-[#e4e1ea]">
            
            <section className="bg-[#10101a] border-l-[4px] border-[#00dbe9] p-6 relative">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Code className="w-5 h-5 mr-3 text-[#00dbe9]" />
                1. Penggunaan Etis
              </h2>
              <div className="space-y-3">
                <p>
                  Sistem BitFolio didesain sebagai portofolio profesional untuk menunjukkan karya Anda. Anda secara eksplisit dilarang dari:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Meng-upload konten yang mengandung ujaran kebencian, kegiatan ilegal, konten dewasa, atau malware disamarkan.</li>
                  <li>Merekayasa (reverse-engineering) infrastruktur backend kami.</li>
                  <li>Melakukan load-testing atau serangan DDoS ke server portofolio kami (Google Cloud Run instances).</li>
                </ul>
              </div>
            </section>

            <section className="bg-[#10101a] border-l-[4px] border-[#ff24e4] p-6 relative">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <Scale className="w-5 h-5 mr-3 text-[#ff24e4]" />
                2. Hak Penonaktifan (Terminasi Akun)
              </h2>
              <div className="space-y-3">
                <p>
                  Developer Utama memiliki hak eksklusif, sepihak, dan mutlak untuk melakukan penangguhan (suspend), merubah status dokumen menjadi "soft-delete", atau menghapus permanen instance portofolio yang dinilai menyalahi protokol penggunaan ini tanpa peringatan terlebih dahulu.
                </p>
              </div>
            </section>

            <section className="bg-[#10101a] border-l-[4px] border-[#33fb0a] p-6 relative">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide mb-4 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-3 text-[#33fb0a]" />
                3. Batasan Tanggung Jawab
              </h2>
              <div className="space-y-3">
                <p>
                  Platform BitFolio adalah produk "As-Is". Developer tidak memberikan garansi akan uptime 100% secara berkesinambungan dan terbebas penuh dari gangguan teknis (downtime). Kami tidak bertanggung jawab atas:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-[#849495]">
                  <li>Kerugian finansial, kegagalan melamar pekerjaan, atau hilangnya kesempatan bisnis.</li>
                  <li>Kehilangan data temporary akibat resync ulang instansi server di Cloud.</li>
                  <li>Kesalahan interpretasi dan ekspektasi yang dihasilkan melalui integrasi third-party API.</li>
                </ul>
              </div>
            </section>

            <div className="border-t-[2px] border-dashed border-[#3b494b] pt-8 text-center text-[11px] text-[#849495]">
              <p>Revisi Sistem Persyaratan: v3.0 / Terakhir Diperbarui</p>
              <p className="mt-2">Ketentuan ini dapat dimutakhirkan (diupdate) kapan saja tanpa notifikasi personal. Pengecekan laman secara berkala disarankan.</p>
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
