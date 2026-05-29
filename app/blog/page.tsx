'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Rss, Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      slug: 'menuju-bitfolio-v3',
      title: 'Menuju BitFolio v3.0: Arsitektur Cloud Run & Stateless Rendering',
      date: '24 Mei 2026',
      category: 'Engineering',
      excerpt: 'Membahas keputusan memindahkan infrastruktur deployment ke Google Cloud Run dan menangani upload media statis via Cloudinary.',
      color: '#00dbe9'
    },
    {
      id: 2,
      slug: 'desain-sistem-no-code',
      title: 'Desain Sistem No-Code: Menyederhanakan UX Pembuat Portofolio',
      date: '10 April 2026',
      category: 'Product Design',
      excerpt: 'Mengapa BitFolio membatasi pilihan menjadi 2 tema inti? Menjaga kompleksitas tetap rendah, sambil mempertahankan keunikan visual tinggi.',
      color: '#ff24e4'
    },
    {
      id: 3,
      slug: 'optimasi-mongodb-atlas',
      title: 'Optimasi MongoDB Atlas & JWT Authentication di Ekosistem MERN',
      date: '15 Maret 2026',
      category: 'Security',
      excerpt: 'Catatan Rilis sprint minggu kedua: Mengamankan route API dan mencegah akses tidak sah melalui bcrypt hashing salt round tinggi.',
      color: '#33fb0a'
    }
  ];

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
        <Link href="/" className="flex items-center text-[#fbb034] hover:text-white transition-colors group">
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE SISTEM</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full border border-[#fbb034] animate-ping"></span>
           <span className="w-2 h-2 rounded-full bg-[#fbb034] absolute"></span>
           <span className="ml-2">RSS FEED ACTIVE</span>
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

          <div className="flex items-center mb-10 border-b-[2px] border-[#3b494b] pb-6">
            <Rss className="w-10 h-10 text-[#fbb034] mr-4" />
            <div>
              <h1 className="text-3xl md:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase drop-shadow-[2px_2px_0_#fbb034]">
                Blog & Dev Log
              </h1>
              <p className="text-sm md:text-base text-[#849495] font-bold uppercase tracking-widest">
                Catatan pengembangan, update sistem, dan artikel teknik web.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {posts.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0e0e14] border-[2px] border-[#3b494b] p-6 hover:-translate-y-1 transition-transform group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: post.color }}></div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 mb-3 md:mb-0">
                    <span 
                      className="text-[10px] uppercase font-bold tracking-widest px-2 py-1 border text-black"
                      style={{ backgroundColor: post.color, borderColor: post.color }}
                    >
                      {post.category}
                    </span>
                    <span className="flex items-center text-xs text-[#849495]">
                      <Calendar className="w-3 h-3 mr-1" /> {post.date}
                    </span>
                  </div>
                </div>
                
                <Link href={`/blog/${post.slug}`} className="text-xl md:text-2xl font-bold text-white mb-3 hover:text-[#fbb034] transition-colors pr-8 leading-tight block">
                  {post.title}
                </Link>
                
                <p className="text-sm text-[#b9cacb] mb-4 leading-relaxed pr-8">
                  {post.excerpt}
                </p>
                
                <Link href={`/blog/${post.slug}`} className="flex items-center w-fit text-[10px] text-white uppercase font-bold tracking-widest hover:text-[#fbb034] transition-colors">
                  Baca Selengkapnya <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button className="px-6 py-3 border-[2px] border-[#3b494b] text-[#849495] uppercase font-bold tracking-widest text-xs hover:border-[#fbb034] hover:text-[#fbb034] transition-colors cursor-pointer">
              Load Previous Logs_
            </button>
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
