import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';
import { verifyToken } from '@/lib/auth';

function getAuthorizedUser(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return null;
  return verifyToken(authHeader);
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const payload = getAuthorizedUser(req);
    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid atau telah berakhir. Silakan login kembali.' }, { status: 401 });
    }

    const portfolio = await Portfolio.findOne({ user_id: payload.userId });

    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio tidak ditemukan!' }, { status: 404 });
    }

    return NextResponse.json({ portfolio });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    const payload = getAuthorizedUser(req);
    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid atau telah berakhir. Silakan login kembali.' }, { status: 401 });
    }

    const updateData = await req.json();

    const portfolio = await Portfolio.findOneAndUpdate(
      { user_id: payload.userId },
      { $set: updateData },
      { new: true }
    );

    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio tidak ditemukan!' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Portofolio berhasil diperbarui!',
      portfolio
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}
