import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Portfolio from '@/models/Portfolio';
import { signToken } from '@/lib/auth';
import bcrypt from 'bcrypt';
import { checkRateLimit } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  try {
    // Basic IP-based rate limiting
    // Note: 'x-forwarded-for' is how we usually get the real IP behind proxy/Load balancer (like Cloud Run)
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    
    // Allow max 5 registration attempts per IP within a 15-minute window
    const rateLimit = checkRateLimit(`register_${ip}`, {
      windowMs: 15 * 60 * 1000, 
      max: 5 
    });

    if (!rateLimit.success) {
      return NextResponse.json({ error: 'Terlalu banyak percobaan pendaftaran. Silakan coba lagi nanti.' }, { status: 429 });
    }

    await dbConnect();
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Username, email, dan password wajib diisi!' }, { status: 400 });
    }

    // Clean username
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    if (!cleanUsername) {
      return NextResponse.json({ error: 'Username tidak valid!' }, { status: 400 });
    }

    // Check if username or email exists
    const userExists = await User.findOne({ $or: [{ username: cleanUsername }, { email }] });
    if (userExists) {
      return NextResponse.json({ error: 'Username atau email sudah terdaftar!' }, { status: 400 });
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      username: cleanUsername,
      email,
      password_hash
    });

    // Create default empty portfolio
    await Portfolio.create({
      user_id: newUser._id,
      full_name: username,
      title: 'New Digital Architect',
      bio: 'Siap menerjang belantara digital.',
      avatar_url: `https://picsum.photos/seed/${cleanUsername}/300/300`,
      skills: ['Code', 'Design'],
      educations: [
        {
          institution: 'Universitas Saya',
          major: 'Teknik Informatika',
          period: '2024 - Sekarang'
        }
      ],
      projects: [],
      selected_theme: '8bit-retro',
      created_at: new Date()
    });

    const token = signToken({
      userId: newUser._id.toString(),
      username: newUser.username,
      email: newUser.email
    });

    return NextResponse.json({
      message: 'Registrasi berhasil!',
      token,
      user: {
        username: newUser.username,
        email: newUser.email
      }
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Terjadi kesalahan server' }, { status: 500 });
  }
}
