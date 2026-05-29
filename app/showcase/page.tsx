import Link from 'next/link';
import { Terminal, Globe, User, ArrowLeft } from 'lucide-react';
import dbConnect from '@/lib/mongodb';
import UserSchema from '@/models/User';
import PortfolioSchema from '@/models/Portfolio';

export const dynamic = 'force-dynamic';

export default async function ShowcasePage() {
  await dbConnect();

  const portfolios = await PortfolioSchema.find().lean();
  const users = await UserSchema.find().lean();

  // Map user_id (string) to username
  const userMap = new Map<string, string>();
  users.forEach((u: any) => {
    userMap.set(u._id.toString(), u.username);
  });

  return (
    <div className="min-h-screen bg-[#05050A] text-[#e4e1ea] font-[family-name:var(--font-space-mono)] overflow-x-hidden selection:bg-[#ff24e4] selection:text-black">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#05050A]/90 backdrop-blur-sm border-b-[4px] border-[#3b494b] py-4 px-6 flex justify-between items-center shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center text-[#ff24e4] hover:text-white transition-colors group">
            <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-widest uppercase text-xs">KEMBALI KE SISTEM</span>
          </Link>
          <Link href="/">
            <h1 className="text-2xl md:text-3xl font-[family-name:var(--font-vt323)] italic text-[#dbfcff] drop-shadow-[2px_2px_0_#000] cursor-pointer">
              BITFOLIO
            </h1>
          </Link>
        </div>
        
        <div className="flex space-x-3">
          <Link href="/login" className="border-[2px] border-black bg-[#00dbe9] text-[#002022] hover:bg-[#7df4ff] text-[10px] md:text-xs px-4 py-1.5 font-bold uppercase shadow-[0_2px_0_0_#000] active:translate-y-[2px] active:shadow-[0_0_0_0_#000] focus:outline-none transition-all block">
            LOGIN
          </Link>
        </div>
      </header>

      {/* SHOWCASE HERO */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#131319] border-[4px] border-[#ff24e4] p-8 text-center shadow-[0_0_30px_rgba(255,36,228,0.15)] relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest text-[#fface8] drop-shadow-[2px_2px_0_#000] mb-4">
              JELAJAHI SHOWCASE
            </h2>
            <p className="text-[#b9cacb] max-w-2xl mx-auto text-sm">
              Koleksi portofolio digital para Arsitek Digital. Temukan inspirasi, koneksi, dan proyek-proyek menakjubkan yang dibangun menggunakan engine BitFolio.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIOS GRID */}
      <section className="w-full max-w-7xl mx-auto px-6 pb-24">
        {portfolios.length === 0 ? (
          <div className="text-center py-20 text-[#849495] uppercase font-bold tracking-widest">
            TIDAK ADA PORTFOLIO DITEMUKAN.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolios.map((port: any) => {
              // Find username associated with this portfolio
              const username = userMap.get(port.user_id?.toString() || '') || '';
              
              const isRetro = port.selected_theme === '8bit-retro';
              const themeColor = isRetro ? 'border-[#33fb0a] text-[#33fb0a]' : 'border-[#00dbe9] text-[#00dbe9]';
              const cardBg = isRetro ? 'bg-[#1A1A2E]' : 'bg-[#0D0D0D]';

              return (
                <div key={port._id?.toString()} className={`border-[4px] flex flex-col h-full shadow-[6px_6px_0_0_#000] hover:translate-y-[-4px] hover:shadow-[8px_8px_0_0_#000] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#000] transition-all relative group ${cardBg} ${isRetro ? 'border-[#E94560]' : 'border-[#00FFFF]'}`}>
                  
                  {/* Banner / Avatar Section */}
                  <div className="relative h-24 border-b-[4px] border-inherit bg-black overflow-hidden flex justify-center items-end pb-0">
                    <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&fit=crop')] bg-cover bg-center" />
                    
                    <div className={`relative w-20 h-20 -mb-10 border-[4px] border-inherit bg-black z-10`}>
                      {port.avatar_url ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img 
                          src={port.avatar_url} 
                          alt={port.full_name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <User className="w-10 h-10 text-white opacity-50" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="pt-14 px-6 pb-6 flex flex-col flex-grow text-center">
                    <h3 className="font-extrabold uppercase text-lg text-white mb-1 tracking-wider truncate">
                      {port.full_name}
                    </h3>
                    <p className={`text-xs uppercase font-bold mb-3 ${themeColor.split(' ')[1]}`}>
                      {port.title || 'Digital Architect'}
                    </p>
                    <p className="text-[11px] text-[#b9cacb] flex-grow mb-6 line-clamp-3 leading-relaxed">
                      {port.bio || 'Tidak ada deskripsi bio.'}
                    </p>
                    
                    <Link href={`/${username}`} className={`mt-auto py-2 px-4 border-[2px] font-bold uppercase text-xs transition-colors bg-transparent hover:bg-white hover:text-black hover:border-white ${themeColor}`}>
                      LIHAT PORTFOLIO
                    </Link>
                  </div>
                  
                  {/* Theme Badge */}
                  <div className={`absolute top-2 right-2 px-2 py-1 text-[8px] uppercase font-bold border-[2px] ${themeColor}`}>
                    {port.selected_theme}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t-[4px] border-[#ff24e4] bg-[#0e0e14] px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="text-2xl font-[family-name:var(--font-vt323)] italic text-[#e4e1ea] drop-shadow-[2px_2px_0_#000]">
            BITFOLIO
          </h4>
          <p className="text-[10px] uppercase text-[#F5A623] mt-2 font-bold tracking-widest">
            © 2024 BITFOLIO_SYS. ALL PIXELS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}
