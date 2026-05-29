'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { notFound } from 'next/navigation';

const blogContent = {
  'menuju-bitfolio-v3': {
    title: 'Menuju BitFolio v3.0: Arsitektur Cloud Run & Stateless Rendering',
    date: '24 Mei 2026',
    author: 'Rubby Ibnu Anantara',
    category: 'Engineering',
    color: '#00dbe9',
    content: (
      <>
        <p>Dalam pembaruan versi 3.0 ini, BitFolio mengambil keputusan teknis yang cukup radikal dalam hal deployment. Sebelumnya kami mengandalkan arsitektur server tradisional, namun seiring pertumbuhan user yang membutuhkan proses render portofolio secara dinamis, kami beralih menggunakan <strong>Google Cloud Run</strong>.</p>
        
        <h3>Mengapa Cloud Run?</h3>
        <p>Google Cloud Run adalah environment serverless yang sangat cepat. Alasan utama kepindahan ini adalah kemampuannya melakukan auto-scaling hingga ke nol, namun dapat merespons request dalam hitungan milidetik saat traffic mulai naik. Karena BitFolio dibuat menggunakan <strong>Next.js dan Node.js</strong>, membungkusnya di dalam container Docker dan mendeploynya ke Cloud Run sangat memberikan keuntungan.</p>
        
        <h3>Tantangan Stateless Container</h3>
        <p>Masalah utama saat menggunakan Cloud Run adalah sifatnya yang <em>stateless</em>. Artinya, container ini tidak menyimpan file persisten seperti sistem direktori lokal. Apabila pengguna meng-upload gambar portofolio, file tersebut tidak bisa disimpan ke folder <code>/public/uploads</code> karena itu akan terhapus saat instance mati/restart.</p>
        
        <h3>Solusi Integrasi Cloudinary</h3>
        <p>Untuk mengatasi environment yang stateless, kami menggunakan layanan <strong>Cloudinary</strong> sebagai media storage pihak ketiga. Saat pengguna mengunggah aset gambar:</p>
        <ul>
            <li>Gambar diterima oleh endpoint Express.js.</li>
            <li>Di-stream langsung (atau disangga menggunakan buffer) ke API Cloudinary.</li>
            <li>Cloudinary melakukan kompresi otomatis ke format WebP.</li>
            <li>URL yang dikembalikan Cloudinary disimpan ke MongoDB Atlas.</li>
        </ul>
        <p>Dengan strategi tersebut, performa pengiriman gambar menjadi lebih secepat kilat (lewat CDN Cloudinary) sekaligus menyelesaikan limitasi stateless pada Google Cloud Run.</p>
      </>
    )
  },
  'desain-sistem-no-code': {
    title: 'Desain Sistem No-Code: Menyederhanakan UX Pembuat Portofolio',
    date: '10 April 2026',
    author: 'Rubby Ibnu Anantara',
    category: 'Product Design',
    color: '#ff24e4',
    content: (
      <>
        <p>Salah satu hambatan utama bagi developer dan desainer junior dalam membuat portofolio adalah rasa kewalahan. Terlalu banyak template, ratusan opsi warna, atau kerumitan membuat sesuatu "dari nol" (from scratch) sering membawa penundaan berlebih. BitFolio mengatasi kendala ini melalui konsep paradigma <strong>No-Code yang minimalis</strong>.</p>

        <h3>Batasan adalah Fitur</h3>
        <p>BitFolio dengan sengaja membatasi pilihan tampilan portofolio menjadi hanya <strong>2 tema inti</strong> (Cyberpunk City dan 8-Bit Retro). Mengapa kami membatasi opsi ini?</p>
        
        <ul>
            <li><strong>Menghilangkan Decision Fatigue:</strong> Terlalu banyak opsi menurunkan angka kepuasan dan menaikkan potensi burnout konfigurasi.</li>
            <li><strong>Standar Estetika Terjamin:</strong> Pilihan visual sudah kami kalibrasi di sisi desain. Kombinasi warna drop-shadow, font mono/retro, dan spacing semuanya telah terkurasi dengan kaku (strict token design). Karena tidak bisa diubah dengan sembarangan, maka output apa pun akan dijamin estetis tanpa meleset dari nuansa utamanya.</li>
        </ul>

        <h3>Fokus pada Konten</h3>
        <p>Alih-alih bingung menentukan layout, pengguna cukup mengisikan form "Biodata", "Pengalaman", dan "Proyek". Sistem compiler engine yang berjalan (SSR/SSG di Next.js) akan menerjemahkan isian statis tersebut ke dalam struktur navigasi web lengkap.</p>
      </>
    )
  },
  'optimasi-mongodb-atlas': {
    title: 'Optimasi MongoDB Atlas & JWT Authentication di Ekosistem MERN',
    date: '15 Maret 2026',
    author: 'Rubby Ibnu Anantara',
    category: 'Security',
    color: '#33fb0a',
    content: (
      <>
        <p>Di balik antarmuka yang cepat pada BitFolio, terletak struktur backend yang wajib diamankan. Catatan Rilis dari sprint minggu kedua menguraikan bagaimana kami memastikan arsitektur pengamanan data yang robust untuk Node.js/Express di BitFolio API, terutama pada dua hal: Perlindungan Password dan JWT token authentication.</p>

        <h3>Implementasi Standar Hashing</h3>
        <p>Menyimpan kata sandi mentah pada MongoDB adalah dosa besar pengembang perangkat lunak. Oleh karena itu, BitFolio menggunakan <code>bcrypt</code> untuk melindungi kredensial:</p>
        <ul>
            <li>Kami mengamankan password menggunakan <strong>solt round &ge; 10</strong>.</li>
            <li>Ini berarti hash password disamarkan menggunakan string acak berulang minimal 10 iterasi komputasi penuh, yang mana memperlambat brute-force attacks jika kebocoran data database terjadi.</li>
        </ul>

        <h3>Token JWT & Middleware</h3>
        <p>Semua endpoint seperti <code>/api/portfolio/me</code> dan modifikasi <code>/api/portfolio/projects</code> bersifat tertutup. User wajib melampirkan Bearer token yang mereka peroleh saat endpoint <code>/login</code> berhasil.</p>
        <p>Middleware Node.js akan menyadap (intercept) permintaan yang datang, mendekode signature JWT menggunakan secret yang tersimpan aman pada Google Secret Manager (bukan diletakkan sembarangan pada string kode), validasinya, lalu mengumpankan ID User untuk eksekusi API selanjutnya.</p>
      </>
    )
  }
};

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const unwrappedParams = React.use(params);
  const post = blogContent[unwrappedParams.slug as keyof typeof blogContent];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#05050A] text-[#b9cacb] font-mono selection:bg-[#00dbe9] selection:text-[#002022] flex flex-col relative overflow-hidden">
      {/* Background Matrix/Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(${post.color} 1px, transparent 1px), linear-gradient(90deg, ${post.color} 1px, transparent 1px)`,
             backgroundSize: '40px 40px',
             backgroundPosition: 'center center'
           }} 
      />
      
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05050A]/90 to-[#05050A] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b-[4px] border-[#3b494b] p-6 flex items-center justify-between z-10 bg-[#0a0a10]/80 backdrop-blur-md">
        <Link href="/blog" className="flex items-center hover:text-white transition-colors group" style={{ color: post.color }}>
          <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase">KEMBALI KE BLOG</span>
        </Link>
        <div className="hidden md:flex items-center space-x-2 text-[10px] text-[#849495] uppercase font-bold tracking-widest">
           <span className="w-2 h-2 rounded-full absolute" style={{ backgroundColor: post.color }}></span>
           <span className="w-2 h-2 rounded-full animate-ping border" style={{ borderColor: post.color }}></span>
           <span className="ml-2">READING MODE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-6 md:p-12 z-10 overflow-y-auto">
        <article className="w-full max-w-3xl bg-[#0e0e14] border-[2px] border-[#3b494b] relative shadow-2xl pb-10">
          
          <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: post.color }}></div>
          
          {/* Article Header */}
          <header className="p-8 md:p-12 border-b-[2px] border-[#3b494b] bg-black/20">
            <div className="flex flex-wrap items-center gap-4 mb-6 text-xs text-[#849495]">
              <span 
                className="text-[10px] uppercase font-bold tracking-widest px-2 py-1 border text-black"
                style={{ backgroundColor: post.color, borderColor: post.color }}
              >
                {post.category}
              </span>
              <span className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" /> {post.date}
              </span>
              <span className="flex items-center">
                <User className="w-3 h-3 mr-1" /> {post.author}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-vt323)] text-white uppercase leading-tight mb-4" style={{ textShadow: `2px 2px 0 ${post.color}` }}>
              {post.title}
            </h1>
          </header>

          {/* Article Body */}
          <div className="p-8 md:p-12 text-sm text-[#b9cacb] leading-relaxed 
            [&>p]:mb-6 [&>p:last-child]:mb-0 
            [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-white [&>h3]:uppercase [&>h3]:tracking-wide [&>h3]:mt-10 [&>h3]:mb-4 
            [&>ul]:list-disc [&>ul]:list-inside [&>ul]:space-y-2 [&>ul]:mb-6 
            [&>ol]:list-decimal [&>ol]:list-inside [&>ol]:space-y-2 [&>ol]:mb-6
            [&_strong]:text-white 
            [&_em]:text-[#849495] [&_em]:not-italic [&_em]:font-bold 
            [&_code]:text-[#ff24e4] [&_code]:bg-[#1a1a24] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:border [&_code]:border-[#3b494b]
            [&_a]:text-[#00dbe9] [&_a:hover]:text-white [&_a]:transition-colors">
            {post.content}
          </div>
          
          {/* Article Footer */}
          <footer className="px-8 md:px-12 mt-4 pt-8 border-t-[2px] border-dashed border-[#3b494b]">
            <div className="flex items-center text-xs text-[#849495] uppercase font-bold tracking-widest">
              <Tag className="w-4 h-4 mr-2" style={{ color: post.color }} />
              Tags: <span className="ml-2 text-white">#BitFolio</span>, <span className="ml-2 text-white">#{post.category.toLowerCase().replace(' ', '')}</span>
            </div>
          </footer>
        </article>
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
