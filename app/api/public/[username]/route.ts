import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Portfolio from '@/models/Portfolio';

export async function GET(req: NextRequest, { params }: { params: Promise<{ username: string }> }) {
  try {
    await dbConnect();
    const resolvedParams = await params;
    const username = resolvedParams.username.toLowerCase();

    const user = await User.findOne({ username });

    if (!user) {
      return NextResponse.json({ error: 'Pengguna tidak ditemukan!' }, { status: 404 });
    }

    const portfolio = await Portfolio.findOne({ user_id: user._id });
    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio publik tidak ditemukan!' }, { status: 404 });
    }

    // Filter out soft deleted projects
    const activeProjects = portfolio.projects.filter((p: any) => !p.is_deleted);

    return NextResponse.json({
      portfolio: {
        ...portfolio.toObject(),
        projects: activeProjects,
        username: user.username,
      }
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}
