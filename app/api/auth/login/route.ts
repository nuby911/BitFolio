import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { signToken } from '@/lib/auth';
import bcrypt from 'bcrypt';
import { checkRateLimit } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  try {
    // Rate limit check
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    
    // Allow max 10 login attempts per IP within a 15-minute window
    const rateLimit = checkRateLimit(`login_${ip}`, {
      windowMs: 15 * 60 * 1000, 
      max: 10 
    });

    if (!rateLimit.success) {
      return NextResponse.json({ error: 'Terlalu banyak percobaan login. Silakan coba lagi nanti.' }, { status: 429 });
    }

    await dbConnect();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password wajib diisi!' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: 'Email atau password salah!' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Email atau password salah!' }, { status: 401 });
    }

    const token = signToken({
      userId: user._id.toString(),
      username: user.username,
      email: user.email
    });

    return NextResponse.json({
      message: 'Login berhasil!',
      token,
      user: {
        username: user.username,
        email: user.email
      }
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Terjadi kesalahan server' }, { status: 500 });
  }
}
