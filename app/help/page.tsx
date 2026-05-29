'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, LifeBuoy, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: 'Bagaimana cara menambahkan avatar/gambar profil?',
    answer: 'Anda bisa menambahkan atau mengubah gambar profil melalui Dashboard > Pengaturan Profil. File harus berformat JPG/PNG dengan ukuran maksimal 2MB. Sistem otomatis memanfaatkan engine Cloudinary untuk kompresi WebP.'
  },
  {
    question: 'Kenapa gambar saya tidak muncul/hilang?',
    answer: 'Pastikan Anda telah mengisi upload field dengan benar dan tidak menemui pesan error batas 2MB. BitFolio berjalan di Google Cloud Run (bersifat stateless), sehingga semua gambar yang valid otomatis di-host aman di Cloudinary, bukan di local storage server.'
  },
  {
    question: 'Bagaimana cara mengganti URL Publik Portofolio saya?',
    answer: 'Saat ini, URL publik (bitfolio.run/username) dibuat permanen sesuai pendaftaran "Username" awal demi integritas database. Jika Anda butuh URL berbeda, silakan lakukan inisialisasi akun baru.'
  },
  {
    question: 'Apakah saya bisa menggunakan domain sendiri (.com / .id)?',
    answer: 'Fitur Custom Domain (CNAME routing) saat ini sedang dalam fase beta untuk roadmap Sprint mendatang. Pantau terus log pembaruan di halaman Blog kami.'
  },
  {
    question: 'Bagaimana bila saya lupa kata sandi (password)?',
    answer: 'Untuk menjaga keamanan hash rate tinggi dari bcrypt, saat ini fitur autodelete belum menyediakan recovery password email mandiri. Silakan hubungi langsung Support Team kami di halaman Kontak.'
  }
];

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
           <span>SUPPORT TICKET ONLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl relative"
        >

          <div className="flex flex-col items-center text-center mb-10 border-b-[2px] border-[#3b494b] pb-8">
            <div className="w-20 h-20 bg-[#1a1a24] border-[2px] border-[#00dbe9] flex items-center justify-center mb-6">
              <LifeBuoy className="w-10 h-10 text-[#00dbe9]" />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#00dbe9] mb-3">
              Pusat Bantuan (FAQ)
            </h1>
            <p className="text-sm text-[#849495] font-bold uppercase tracking-widest">
              Kendala sistem? Temukan solusinya pada log pangkalan data di bawah ini.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border-[2px] transition-colors ${openIndex === index ? 'border-[#00dbe9] bg-[#0a0a10]' : 'border-[#3b494b] bg-[#0e0e14] hover:border-[#849495]'}`}
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <span className="font-bold text-white">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-[#00dbe9] flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#849495] flex-shrink-0 ml-4" />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 text-sm text-[#b9cacb] leading-relaxed border-t border-[#3b494b] mt-2 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 border border-dashed border-[#ff24e4] bg-[#ff24e4]/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center">
              <AlertCircle className="w-8 h-8 text-[#ff24e4] mr-4 flex-shrink-0" />
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wide">Masalah Belum Teratasi?</h4>
                <p className="text-xs text-[#849495]">Ajukan laporan bug langsung ke database developer.</p>
              </div>
            </div>
            <Link href="/contact" className="px-6 py-2 bg-[#ff24e4] text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors whitespace-nowrap">
              Kontak Tim Teknis
            </Link>
          </div>

        </motion.div>
      </main>
      
      {/* Footer minimal */}
      <footer className="w-full border-t border-[#3b494b] p-4 text-center z-10 bg-[#05050A]">
        <p className="text-[10px] uppercase text-[#849495] font-bold tracking-widest">
           © {new Date().getFullYear()} BITFOLIO.
        </p>
      </footer>
    </div>
  );
}
