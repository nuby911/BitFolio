'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, Cpu, Zap, Terminal, Network, Globe, AlertTriangle, ShieldCheck } from 'lucide-react';
import MobileMenu from '@/components/MobileMenu';
import cyberpunkCityImage from '@/src/assets/images/cyberpunk_city_1779965184766.png';
import jobRejectedErrorImage from '@/src/assets/images/job_rejected_error_1779964352251.png';

export default function Page() {
  const [meteorState, setMeteorState] = useState<'idle' | 'falling' | 'impact' | 'destroyed' | 'rebuilding'>('idle');
  const [fallingType, setFallingType] = useState<'meteor' | 'ufo'>('meteor');
  const [fallingX, setFallingX] = useState<number>(80);
  const [countdown, setCountdown] = useState<number>(10);

  // Abduction States
  const [abductionState, setAbductionState] = useState<'none' | 'ufo-arrival' | 'beaming' | 'lifting' | 'departing' | 'gone' | 'hero-arrival' | 'hero-building' | 'hero-departing'>('none');

  useEffect(() => {
    let abductionTimer: NodeJS.Timeout;

    const startAbductionCycle = () => {
      // Step 1: UFO Arrival after 12s
      abductionTimer = setTimeout(() => {
        setAbductionState('ufo-arrival');
        
        // Sequence: UFO arrive -> Beaming -> Lifting -> Depart -> Gone
        setTimeout(() => setAbductionState('beaming'), 2400);
        setTimeout(() => setAbductionState('lifting'), 3500);
        setTimeout(() => setAbductionState('departing'), 7000);
        setTimeout(() => setAbductionState('gone'), 8500);

        // Step 2: Hero arrives 10s after card is "gone"
        setTimeout(() => {
          setAbductionState('hero-arrival');
          
          // Hero sequence: Arrival -> Building -> Departing -> None (Cycle Reset)
          setTimeout(() => setAbductionState('hero-building'), 1500); // Wait for hero arrival animation
          setTimeout(() => setAbductionState('hero-departing'), 4500); // 3s building time
          setTimeout(() => {
            setAbductionState('none');
            // Step 3: Repeat the cycle - Restart 12s after restored
            startAbductionCycle(); 
          }, 6000);

        }, 18500); // (8.5s gone + 10s wait)

      }, 12000);
    };

    startAbductionCycle();

    return () => clearTimeout(abductionTimer);
  }, []);

  useEffect(() => {
    // Random countdown between 8 and 12 seconds
    const triggerInterval = () => {
      const randomTime = Math.floor(Math.random() * 5) + 8; // 8 to 12 seconds
      setCountdown(randomTime);
    };

    triggerInterval();

    const interval = setInterval(() => {
      // Use functional update to avoid stale closure of abductionState or countdown
      // But we need the contemporary abductionState. Let's use a simple approach:
      // If the card is abducted, we just stop decrementing. 
      // We can't easily check state here without including it in deps.
      setCountdown((prev) => {
        // We'll trust the caller to check state if needed, or we just let it run 
        // since the UI will hide the countdown block anyway when abducted?
        // Actually, the countdown UI is INSIDE the panel that vanishes.
        if (prev <= 1) {
          // Trigger falling...
          const type = Math.random() > 0.5 ? 'ufo' : 'meteor';
          const xPos = Math.floor(Math.random() * 80) + 10; // 10% to 90%
          setFallingType(type);
          setFallingX(xPos);

          // Trigger falling animation sequence!
          setMeteorState('falling');
          
          // Timeline adjustments based on type if needed
          const impactDuration = type === 'meteor' ? 1200 : 1500;

          // Impact (Explosion flash & heavy shake)
          setTimeout(() => {
            setMeteorState('impact');
          }, impactDuration);

          // Destroyed state
          setTimeout(() => {
            setMeteorState('destroyed');
          }, impactDuration + 300);

          // Rebuilding state
          setTimeout(() => {
            setMeteorState('rebuilding');
          }, impactDuration + 5300);

          // Back to normal
          setTimeout(() => {
            setMeteorState('idle');
            triggerInterval(); // Reset countdown for next loop
          }, impactDuration + 8300);

          return 999; // large dummy countdown while animation is in progress
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#05050A] text-[#e4e1ea] font-[family-name:var(--font-space-mono)] overflow-x-hidden selection:bg-[#ff24e4] selection:text-black">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#05050A]/90 backdrop-blur-sm border-b-[4px] border-[#3b494b] py-4 px-6 flex justify-between items-center shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center">
          <Link href="/">
            <h1 className="text-2xl md:text-3xl font-[family-name:var(--font-vt323)] italic text-[#dbfcff] drop-shadow-[2px_2px_0_#000] cursor-pointer">
              BITFOLIO
            </h1>
          </Link>
        </div>

        <MobileMenu />
        
        {/* Nav links - Center */}
        <nav className="hidden md:flex items-center space-x-2">
          {[
            { name: 'HOME', href: '#home' },
            { name: 'ABOUT', href: '/about' },
            { name: 'BLOG', href: '/blog' },
            { name: 'BERGABUNG', href: '/login?register=true' }
          ].map((item) => (
            <Link key={item.name} href={item.href} className="border-[2px] border-[#3b494b] bg-[#1a1a22] text-[#849495] hover:bg-[#dbfcff] hover:text-[#05050A] transition-colors text-[10px] md:text-xs px-4 py-1 font-bold uppercase tracking-widest shadow-[0_2px_0_0_rgba(0,0,0,1)]">
              {item.name}
            </Link>
          ))}
        </nav>
        
        {/* Right Buttons */}
        <div className="hidden md:flex space-x-3">
          <Link href="/login" className="border-[2px] border-black bg-[#00dbe9] text-[#002022] hover:bg-[#7df4ff] text-[10px] md:text-xs px-4 py-1.5 font-bold uppercase shadow-[0_2px_0_0_#000] active:translate-y-[2px] active:shadow-[0_0_0_0_#000] focus:outline-none transition-all block">
            LOGIN
          </Link>
          <Link href="/showcase" className="border-[2px] border-black bg-[#fface8] text-[#3a0033] hover:bg-[#ffd7f0] text-[10px] md:text-xs px-4 py-1.5 font-bold uppercase shadow-[0_2px_0_0_#000] active:translate-y-[2px] active:shadow-[0_0_0_0_#000] focus:outline-none transition-all block">
            SHOWCASE
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative w-full h-[550px] md:h-[650px] flex flex-col justify-center items-center overflow-hidden border-b-[4px] border-[#131319]">
        
        {/* Shaking & Glitching Background wrapper */}
        <div className={`absolute inset-0 z-0 transition-all duration-300 ${
          meteorState === 'impact' || meteorState === 'destroyed' ? 'shake-screen' : ''
        }`}>
          <div className={`absolute inset-0 w-full h-full ${
            meteorState === 'destroyed' ? 'glitched-city' : ''
          }`}>
            <Image 
              src={cyberpunkCityImage}
              alt="Cyberpunk City Background"
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Dynamic State Overlay Effects */}
        {meteorState === 'falling' && (
          <div 
            className={fallingType === 'ufo' ? 'ufo' : 'meteor'}
            style={{ left: `${fallingX}%` }}
          />
        )}

        {meteorState === 'impact' && (
          <div className="absolute inset-0 bg-white z-10 explosion-flash opacity-90 pointer-events-none" />
        )}

        {/* Rising Fire particles after impact */}
        {meteorState === 'destroyed' && (
          <div className="absolute inset-x-0 bottom-0 top-1/2 overflow-hidden pointer-events-none z-[8]">
            {[...Array(30)].map((_, i) => {
              // Creating spaced-out smoke/fires along the skyline horizon
              const leftPos = (i * 3.3) % 100;
              const delay = (i % 6) * 0.25;
              return (
                <div 
                  key={`fire-pixel-${i}`} 
                  className="fire-particle"
                  style={{
                    left: `${leftPos}%`,
                    bottom: '0px',
                    animationDelay: `${delay}s`,
                    height: `${i % 2 === 0 ? '10px' : '6px'}`,
                    width: `${i % 2 === 0 ? '8px' : '6px'}`
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Glitched Hologram alerts & flashing overlays in destroyed state */}
        {meteorState === 'destroyed' && (
          <div className="absolute inset-0 bg-red-950/20 mix-blend-color-burn animate-pulse z-[7] pointer-events-none" />
        )}

        {/* Neon Nanotech Rebuild Laser Scanline */}
        {meteorState === 'rebuilding' && (
          <div className="scanline-rebuild" />
        )}

        {/* Overlay standard lighting */}
        <div className="absolute inset-0 bg-[#0D0D0D]/40 mix-blend-multiply z-[2] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#05050A] z-[3] pointer-events-none" />
        
        {/* Animated Flying Papers */}
        <div className="paper-container absolute inset-0 overflow-hidden pointer-events-none z-[5]">
          {[...Array(8)].map((_, i) => (
            <div key={`paper-${i}`} className={`paper paper-${i}`} />
          ))}
        </div>

        {/* Marquee for walking characters/cars at the bottom of the background */}
        <div className="absolute bottom-0 left-0 w-full h-8 overflow-hidden z-[6] opacity-80 pointer-events-none">
          <div className="city-marquee flex items-end h-full">
            {[...Array(5)].map((_, i) => (
              <div key={`marquee-${i}`} className="marquee-content flex space-x-12 shrink-0 pr-12">
                <div className="w-8 h-4 bg-[#ff24e4] rounded-sm relative pixel-border-sm before:content-[''] before:absolute before:bg-[#00dbe9] before:w-2 before:h-1 before:top-1 before:right-1" />
                <div className="w-3 h-5 bg-[#33fb0a] pixel-person" />
                <div className="w-10 h-5 bg-[#00dbe9] rounded-sm relative pixel-border-sm before:content-[''] before:absolute before:bg-[#ff24e4] before:w-3 before:h-2 before:top-1 before:right-1" />
                <div className="w-3 h-5 bg-[#F5A623] pixel-person" />
              </div>
            ))}
          </div>
        </div>

        {/* Center Container */}
        <div className={`relative z-10 w-11/12 max-w-4xl bg-[#131319]/10 backdrop-blur-[40px] border-[4px] border-[#3b494b] p-8 md:p-14 flex flex-col items-center text-center shadow-[0_0_30px_rgba(0,219,233,0.15)] arcade-panel ${
          abductionState === 'lifting' || abductionState === 'departing' || abductionState === 'gone' || abductionState === 'hero-arrival' ? 'card-abducted' : ''
        } ${abductionState === 'hero-building' ? 'card-rebuilding' : ''}`}>
          
          {/* Abductor UFO & Tractor Beam */}
          {(abductionState === 'ufo-arrival' || abductionState === 'beaming' || abductionState === 'lifting' || abductionState === 'departing') && (
            <div className="absolute inset-0 pointer-events-none flex justify-center overflow-visible">
              <div className={`ufo-abductor ${abductionState === 'departing' ? 'ufo-exit' : ''}`}>
                <div className="ufo" style={{ position: 'relative', top: '0', left: '0' }} />
              </div>
              {(abductionState === 'beaming' || abductionState === 'lifting') && (
                <div className="tractor-beam beam-active" />
              )}
            </div>
          )}

          {/* Superhero Restoration */}
          {(abductionState === 'hero-arrival' || abductionState === 'hero-building' || abductionState === 'hero-departing') && (
            <div className="absolute inset-0 pointer-events-none flex justify-center overflow-visible">
              <div className={`hero-sprite ${abductionState === 'hero-building' ? 'hero-building' : ''} ${abductionState === 'hero-departing' ? 'hero-exit' : ''}`} />
              {abductionState === 'hero-building' && <div className="repair-laser" />}
            </div>
          )}

          {/* Cyberpunk Floating HUD Monitor inside panel */}
          <div className="w-full max-w-sm mb-6 text-[9px] md:text-[10px] font-mono select-none">
            <div className={`border-[2px] bg-black/90 p-2 text-center uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_#000] ${
              meteorState === 'idle' ? 'border-[#3b494b] text-[#849495]' :
              meteorState === 'falling' ? 'border-[#F5A623] text-[#F5A623] animate-pulse' :
              meteorState === 'impact' ? 'border-red-500 text-red-500 animate-ping' :
              meteorState === 'destroyed' ? 'border-[#ff24e4] text-[#fface8] animate-pulse' :
              'border-[#33fb0a] text-[#33fb0a]'
            }`}>
              {meteorState === 'idle' && (
                <>
                  <div className="w-2 h-2 bg-green-500 animate-pulse rounded-full" />
                  <span>SYS_MONITOR: ACTIVE · T-MINUS {countdown}S</span>
                </>
              )}
              {meteorState === 'falling' && (
                <>
                  <AlertTriangle className="w-3 h-3 text-[#F5A623]" />
                  <span className="font-bold text-[#F5A623]">COLLISION DETECTED: IMPACT IMMINENT!</span>
                </>
              )}
              {meteorState === 'impact' && (
                <>
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                  <span className="font-extrabold text-red-500 uppercase">!!! IMPACT !!!</span>
                </>
              )}
              {meteorState === 'destroyed' && (
                <>
                  <AlertTriangle className="w-3 h-3 text-[#ff24e4]" />
                  <span className="font-bold text-[#fface8]">SYSTEM APOCALYPSE: RESTORING CORES...</span>
                </>
              )}
              {meteorState === 'rebuilding' && (
                <>
                  <ShieldCheck className="w-3 h-3 text-[#33fb0a] animate-spin" />
                  <span className="font-bold text-[#33fb0a]">NANOTECH CORES: 100% RECONSTRUCTING</span>
                </>
              )}
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.2] drop-shadow-[2px_2px_0_#000] tracking-tight text-[#e4e1ea]">
            BITFOLIO: BUILD YOUR <br className="hidden md:block"/>
            <span className="text-[#F5A623]">PIXEL PERFECT</span> PORTOFOLIO
          </h2>
          
          <div className="mt-8">
            <Link href="/login?register=true" className="inline-block bg-[#ff24e4] border-[4px] border-black text-[#520049] font-bold px-8 py-3 shadow-[0_4px_0_0_#000] active:shadow-[0_0px_0_0_#000] active:translate-y-[4px] hover:bg-[#fface8] cursor-pointer transition-all uppercase text-xs md:text-sm tracking-wide">
              SHINE IN THE BUSY DIGITAL CITY
            </Link>
          </div>
        </div>

        <div className="relative z-10 mt-12 flex flex-col items-center">
          <Link href="/login?register=true" className="bg-[#33fb0a] border-[4px] border-black text-[#106e00] font-bold text-base md:text-lg px-12 py-3 shadow-[0_4px_0_0_#000] hover:bg-[#79ff5b] active:shadow-[0_0px_0_0_#000] active:translate-y-[4px] transition-all uppercase focus:outline-none block">
            START FREE
          </Link>
          
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="w-full max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        
        {/* VAULTS Card */}
        <div className="bg-[#10101A] border-[4px] border-[#ff24e4] p-8 flex flex-col h-full relative group transition-all shadow-[0_0_0_4px_rgba(255,36,228,0.2)] hover:shadow-[0_0_0_4px_rgba(255,36,228,0.6)]">
          <div className="absolute inset-0 bg-[#ff24e4]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#fface8] drop-shadow-[2px_2px_0_#000] tracking-wide">NO CODE</h3>
            <Lock className="text-[#e4e1ea] w-6 h-6" />
          </div>
          
          <p className="text-[13px] md:text-sm text-[#b9cacb] leading-relaxed flex-grow">
            Tidak perlu pusing dengan barisan kode. Cukup isi form via dashboard, portofolio impian otomatis dikompilasi ke antarmuka menakjubkan.
          </p>
          
          <div className="mt-8">
            <div className="flex justify-between text-[10px] uppercase font-bold text-[#b9cacb] mb-2 tracking-wider">
              <span>Kecepatan Deploy</span>
              <span>100%</span>
            </div>
            <div className="w-full h-3 border-[2px] border-black flex">
              <div className="flex-1 bg-[#fface8] border-r-[2px] border-black"></div>
              <div className="flex-1 bg-[#fface8] border-r-[2px] border-black"></div>
              <div className="flex-1 bg-[#fface8] border-r-[2px] border-black"></div>
              <div className="flex-1 bg-[#fface8]"></div>
            </div>
          </div>
        </div>

        {/* CIRCUITS Card */}
        <div className="bg-[#10101A] border-[4px] border-[#00dbe9] p-8 flex flex-col h-full relative group transition-all shadow-[0_0_0_4px_rgba(0,219,233,0.2)] hover:shadow-[0_0_0_4px_rgba(0,219,233,0.6)]">
          <div className="absolute inset-0 bg-[#00dbe9]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#00dbe9] drop-shadow-[2px_2px_0_#000] tracking-wide">OPTIMASI MEDIA</h3>
            <Network className="text-[#00dbe9] w-6 h-6" />
          </div>
          
          <p className="text-[13px] md:text-sm text-[#b9cacb] leading-relaxed flex-grow">
            Arsitektur terintegrasi dengan Cloudinary memperkecil ukuran gambar otomatis ke WebP membuat loading secepat kilat.
          </p>
          
          <div className="mt-8 bg-[#05050A] border-[2px] border-[#1b1b22] px-4 py-3 flex items-center space-x-3">
            <div className="w-3 h-3 bg-white border-[2px] border-[#3b494b] animate-pulse shadow-[0_0_8px_#fff]"></div>
            <span className="text-[10px] uppercase font-bold text-[#849495] tracking-widest whitespace-nowrap overflow-hidden text-ellipsis">STATUS NODE: CLOUDINARY_READY</span>
          </div>
        </div>

        {/* LEVEL UP Card */}
        <div className="bg-[#10101A] border-[4px] border-[#33fb0a] p-8 flex flex-col h-full relative group transition-all shadow-[0_0_0_4px_rgba(51,251,10,0.2)] hover:shadow-[0_0_0_4px_rgba(51,251,10,0.6)]">
          <div className="absolute inset-0 bg-[#33fb0a]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#33fb0a] drop-shadow-[2px_2px_0_#000] tracking-wide">TEMA KLASIK</h3>
            <Zap className="text-[#33fb0a] w-6 h-6" />
          </div>
          
          <p className="text-[13px] md:text-sm text-[#b9cacb] leading-relaxed flex-grow">
            Pilihan tema Cyberpunk atau Retro 8-bit yang out-of-the-box membuat impresi digital Anda tak tertandingi di showcase.
          </p>
          
          <div className="mt-8 bg-[#05050A] p-3 border-[2px] border-[#1b1b22]">
            <div className="flex justify-between text-[10px] uppercase font-bold text-[#33fb0a] mb-2 tracking-wider">
              <span>Desain Unsur</span>
              <span>100%</span>
            </div>
            <div className="w-full h-3 border-[2px] border-black bg-[#1b1b22] flex">
              <div className="w-full bg-[#33fb0a]"></div>
            </div>
          </div>
        </div>

      </section>

      {/* CONTENT WINDOW SECTION */}
      <section id="about" className="w-full max-w-5xl mx-auto px-6 pb-24">
        <div className="border-[4px] border-[#3b494b] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)]">
          {/* Window Title Bar */}
          <div className="bg-[#3b494b] flex justify-between items-center px-4 py-2 border-b-[4px] border-[#1b1b22]">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-[#ffb4ab] border-[2px] border-black"></div>
              <div className="w-3 h-3 bg-[#f5a623] border-[2px] border-black"></div>
              <div className="w-3 h-3 bg-[#79ff5b] border-[2px] border-black"></div>
            </div>
            <div className="text-[10px] md:text-xs font-bold text-black uppercase tracking-widest">
              ABOUT_BITFOLIO.EXE
            </div>
          </div>
          
          {/* Window Content */}
          <div className="bg-[#0e0e14] p-8 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold uppercase drop-shadow-[2px_2px_0_#000] tracking-tight text-[#e4e1ea]">
                AUTOMASI PORTFOLIO NO-CODE
              </h3>
              <p className="text-sm md:text-base text-[#b9cacb] font-mono leading-[1.8] max-w-md">
                Banyak mahasiswa dan profesional yang kesulitan membuat website portofolio sendiri karena keterbatasan kemampuan coding atau desain. BitFolio hadir sebagai solusi SaaS No-Code yang mengotomatiskan seluruh proses. Anda cukup fokus mengisi data diri dan proyek melalui form, dan sistem kami akan mengkompilasinya menjadi portofolio profesional bergaya retro yang siap dipublikasikan.
              </p>
            </div>

            <div className="relative aspect-square border-[4px] border-[#1b1b22] bg-[#05050A]">
              <Image 
                src={jobRejectedErrorImage}
                alt="About BitFolio"
                fill
                className="object-cover opacity-100 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none" />
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA SECTION */}
      <section className="w-full bg-[#05050A] py-24 px-6 relative overflow-hidden flex justify-center">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00dbe9]/10 via-[#05050A] to-[#05050A] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center border-[4px] border-[#3b494b] bg-[#10101A] p-10 md:p-14 shadow-[0_0_30px_rgba(0,219,233,0.1)] transition-all hover:shadow-[0_0_40px_rgba(0,219,233,0.2)]">
          <Cpu className="w-12 h-12 text-[#00dbe9] mb-6 drop-shadow-[0_0_10px_rgba(0,219,233,0.5)]" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase drop-shadow-[2px_2px_0_#000] tracking-tight text-[#e4e1ea] mb-6 leading-tight">
            SISTEM <span className="text-[#00dbe9]">MENUNGGU</span> INPUT ANDA
          </h2>
          <p className="text-sm md:text-base text-[#b9cacb] font-mono mb-10 max-w-2xl leading-relaxed">
            Jangan biarkan karya Anda tenggelam. Gunakan BitFolio untuk merakit identitas digital yang sulit dilupakan. Proses instan dengan performa teruji.
          </p>
          <Link href="/login?register=true" className="group relative inline-flex items-center justify-center px-12 py-4 font-bold text-[#002022] bg-[#00dbe9] border-[4px] border-black transition-all hover:bg-[#7df4ff] shadow-[0_6px_0_0_#000] hover:shadow-[0_0_0_0_#000] hover:translate-y-[6px] uppercase tracking-widest active:bg-white text-sm md:text-base focus:outline-none">
            <span className="relative">INISIALISASI BUILD TERAKHIR</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="w-full bg-[#05050A] border-t border-[#3b494b] pt-16 pb-8 px-6 lg:px-12 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2 flex flex-col items-start">
            <h4 className="text-3xl font-[family-name:var(--font-vt323)] italic text-[#e4e1ea] drop-shadow-[2px_2px_0_#000] mb-4">
              BITFOLIO
            </h4>
            <p className="text-xs text-[#849495] font-mono text-left leading-relaxed mb-6 max-w-sm">
              Platform Pembuatan Portofolio No-Code dengan estetika retro dan cyberpunk. Tingkatkan profesionalitas Anda dengan gaya.
            </p>
            <div className="flex space-x-3">
              <a href="https://github.com/nuby911" target="_blank" rel="noopener noreferrer" className="p-2 border border-[#3b494b] hover:border-[#00dbe9] hover:text-[#00dbe9] text-[#849495] transition-all" title="GitHub Kami">
                <Terminal className="w-4 h-4" />
              </a>
              <Link href="/changelog" className="p-2 border border-[#3b494b] hover:border-[#00dbe9] hover:text-[#00dbe9] text-[#849495] transition-all" title="Versi Sistem (Changelog)">
                <Network className="w-4 h-4" />
              </Link>
              <a href="https://www.instagram.com/rbyiat_?igsh=MXJ1N3R4Zm55Y3Vtbg==" target="_blank" rel="noopener noreferrer" className="p-2 border border-[#3b494b] hover:border-[#00dbe9] hover:text-[#00dbe9] text-[#849495] transition-all" title="Instagram">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="col-span-1 flex flex-col items-start lg:pl-8">
             <h5 className="text-[10px] uppercase font-bold tracking-widest text-[#e4e1ea] mb-5">PRODUK</h5>
             <div className="flex flex-col space-y-3 text-xs font-mono text-[#849495]">
               <Link href="/features" className="hover:text-[#00dbe9] transition-colors">Fitur Utama</Link>
               <Link href="/themes" className="hover:text-[#00dbe9] transition-colors">Tema Portofolio</Link>
               <Link href="/changelog" className="hover:text-[#00dbe9] transition-colors">Pembaruan Versi</Link>
             </div>
          </div>

          <div className="col-span-1 flex flex-col items-start lg:pl-4">
             <h5 className="text-[10px] uppercase font-bold tracking-widest text-[#e4e1ea] mb-5">SUMBER DAYA</h5>
             <div className="flex flex-col space-y-3 text-xs font-mono text-[#849495]">
               <Link href="/docs" className="hover:text-[#00dbe9] transition-colors">Dokumentasi</Link>
               <Link href="/design-guide" className="hover:text-[#00dbe9] transition-colors">Panduan Desain</Link>
               <Link href="/help" className="hover:text-[#00dbe9] transition-colors">Pusat Bantuan</Link>
             </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-col items-start">
             <h5 className="text-[10px] uppercase font-bold tracking-widest text-[#e4e1ea] mb-5">PERUSAHAAN</h5>
             <div className="flex flex-col space-y-3 text-xs font-mono text-[#849495]">
               <Link href="/contact" className="hover:text-[#00dbe9] transition-colors">Kontak Info</Link>
               <Link href="/privacy" className="hover:text-[#00dbe9] transition-colors">Kebijakan Privasi</Link>
               <Link href="/terms" className="hover:text-[#00dbe9] transition-colors">Syarat & Ketentuan</Link>
             </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-[#3b494b] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-[10px] uppercase text-[#849495] font-bold tracking-widest">
            © {new Date().getFullYear()} BITFOLIO. HAK CIPTA DILINDUNGI.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-[#849495] font-mono">
             <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
             <span>SISTEM OPERASIONAL NORMAL</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
