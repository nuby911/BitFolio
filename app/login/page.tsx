'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Cpu, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#05050A] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#00dbe9] w-12 h-12" />
      </div>
    }>
      <LoginFormContent />
    </Suspense>
  );
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const startAsRegister = searchParams.get('register') === 'true';

  const [isRegister, setIsRegister] = useState(startAsRegister);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const val = searchParams.get('register') === 'true';
    setTimeout(() => {
      setIsRegister(val);
    }, 0);
  }, [searchParams]);

  // Handle Login or Register submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const body = isRegister 
      ? { username, email, password } 
      : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Terjadi kesalahan sistem.');
      }

      // Success! Save token and user details under localStorage
      localStorage.setItem('bitfolio_token', data.token);
      localStorage.setItem('bitfolio_username', data.user.username);
      localStorage.setItem('bitfolio_email', data.user.email);

      setSuccessMsg(isRegister ? 'Registrasi berhasil! Membuka workbench...' : 'Login berhasil! Menghubungkan jaringan...');
      
      // Delay navigation slightly for feedback effect
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);

    } catch (err: any) {
      setErrorMsg(err.message || 'Koneksi terputus ke terminal server!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05050A] text-[#e4e1ea] font-[family-name:var(--font-space-mono)] py-12 px-4 flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* Visual background scanner */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%]" />
      
      <div className="w-full max-w-lg z-10 border-[4px] border-[#3b494b] bg-[#131319] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
        
        {/* Terminal Header */}
        <div className="bg-[#3b494b] flex justify-between items-center px-4 py-3 border-b-[4px] border-black">
          <div className="flex items-center space-x-2">
            <Cpu className="text-black w-5 h-5" />
            <span className="text-xs font-bold text-black uppercase tracking-widest font-[family-name:var(--font-space-mono)]">
              {isRegister ? 'SECURE_SIGNUP.EXE' : 'TERMINAL_AUTH.SYS'}
            </span>
          </div>
          <Link href="/" className="text-xs font-extrabold text-black hover:text-[#fface8] transition-colors bg-[#05050A]/10 hover:bg-[#05050A]/40 px-2 py-0.5 border border-black/40">
            [ESC]
          </Link>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b-[4px] border-black bg-[#0e0e14]">
          <button 
            onClick={() => { setIsRegister(false); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-4 text-center font-bold text-xs uppercase tracking-widest border-r-[4px] border-black transition-all ${
              !isRegister 
                ? 'bg-[#00dbe9] text-[#002022] shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]' 
                : 'text-[#849495] hover:bg-[#1b1b22] hover:text-white'
            }`}
          >
            01. LOGIN USER
          </button>
          <button 
            onClick={() => { setIsRegister(true); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-4 text-center font-bold text-xs uppercase tracking-widest transition-all ${
              isRegister 
                ? 'bg-[#ff24e4] text-[#520049] shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]' 
                : 'text-[#849495] hover:bg-[#1b1b22] hover:text-white'
            }`}
          >
            02. DAFTAR BARU
          </button>
        </div>

        {/* Terminal Body Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          <div className="text-center mb-6">
            <h2 className="text-2xl font-[family-name:var(--font-vt323)] text-[#e4e1ea] uppercase tracking-wider drop-shadow-[2px_2px_0_#000]">
              {isRegister ? 'PENGINSTALAN PROFILE BARU' : 'LOGIN KE AREA KERJA DIGITAL'}
            </h2>
            <p className="text-[11px] text-[#849495] uppercase font-bold tracking-wider mt-1">
              STATUS JARINGAN: ONLINE_SECURE
            </p>
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div className="bg-[#93000a]/30 border-[2px] border-[#ffb4ab] p-4 flex items-start space-x-3 text-[#ffdad6] animate-pulse">
              <AlertCircle className="w-5 h-5 text-[#ffb4ab] shrink-0 mt-0.5" />
              <div className="text-xs font-bold font-mono">
                <span className="text-[#ffb4ab]">SYSTEM_ERROR:</span> {errorMsg}
              </div>
            </div>
          )}

          {successMsg && (
            <div className="bg-[#106e00]/30 border-[2px] border-[#79ff5b] p-4 flex items-start space-x-3 text-[#e1ffd1]">
              <div className="w-3 h-3 rounded-full bg-[#33fb0a] mt-1.5 animate-ping shadow-[0_0_8px_#33fb0a]" />
              <div className="text-xs font-bold font-mono uppercase tracking-wider">
                <span className="text-[#33fb0a]">STATUS:</span> {successMsg}
              </div>
            </div>
          )}

          {isRegister && (
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-extrabold tracking-widest text-[#849495]">
                Username Unik (Tanpa Spasi)
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Masukan Username Anda"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                  disabled={loading}
                  className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-sm text-[#e4e1ea] font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] focus:shadow-[0_0_12px_rgba(255,36,228,0.2)] transition-all uppercase"
                />
                <span className="absolute right-3 top-3.5 text-xs text-[#3b494b] font-bold">_</span>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-[10px] uppercase font-extrabold tracking-widest text-[#849495]">
              Alamat Surat Elektronik (Email)
            </label>
            <input
              type="email"
              required
              placeholder="Masukan Alamat Email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#00dbe9] px-4 py-3 outline-none text-sm text-[#e4e1ea] font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] focus:shadow-[0_0_12px_rgba(0,219,233,0.2)] transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] uppercase font-extrabold tracking-widest text-[#849495]">
              Kunci Sandi Rahasia (Password)
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#33fb0a] px-4 py-3 outline-none text-sm text-[#e4e1ea] font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-[#849495] hover:text-[#e4e1ea] focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 font-bold border-[3px] border-black text-xs md:text-sm uppercase tracking-widest shadow-[0_4px_0_0_rgba(0,0,0,1)] active:translate-y-[4px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] focus:outline-none transition-all flex items-center justify-center space-x-2 ${
                isRegister
                  ? 'bg-[#ff24e4] text-[#520049] hover:bg-[#fface8]'
                  : 'bg-[#00dbe9] text-[#002022] hover:bg-[#7df4ff]'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  <span>PROSES OTENTIKASI...</span>
                </>
              ) : (
                <span>{isRegister ? 'BUAT AKUN BARU' : 'HUBUNGKAN RETRO JARINGAN'}</span>
              )}
            </button>
          </div>

          {!isRegister && (
            <div className="text-center pt-2">
              <span className="text-[11px] text-[#849495] font-bold">
                ATAU LOGIN DENGAN DEMO AKUN: <br/>
                <button 
                  type="button"
                  onClick={() => {
                    setEmail('rubby@example.com');
                    setPassword('password123');
                    setErrorMsg('');
                    setSuccessMsg('Kredensial demo dimuat. Klik tombol hubungkan di atas!');
                  }}
                  className="text-[#33fb0a] hover:underline underline-offset-2 hover:text-[#79ff5b] font-mono text-[11px] mt-1 font-extrabold uppercase"
                >
                  rubby@example.com / password123
                </button>
              </span>
            </div>
          )}

        </form>

        {/* Console Footnote */}
        <div className="bg-[#0e0e14] py-3 px-6 text-[9px] uppercase font-bold text-[#849495] text-center border-t-[4px] border-black">
          SISTEM INKRIPSI BITFOLIO v3.0 // MIN_ENTR_KEYS: SHASUM_256
        </div>

      </div>

      <div className="mt-8">
        <Link href="/" className="text-xs uppercase font-extrabold tracking-widest text-[#849495] hover:text-[#00dbe9] hover:underline underline-offset-4 decoration-[2px]">
          ◀ KEMBALI KE BERANDA SEKTOR UTAMA
        </Link>
      </div>

    </div>
  );
}
