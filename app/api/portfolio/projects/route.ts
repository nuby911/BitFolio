import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';
import { verifyToken } from '@/lib/auth';

function getAuthorizedUser(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return null;
  return verifyToken(authHeader);
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const payload = getAuthorizedUser(req);
    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });
    }

    const { project_name, description, image_url, project_url } = await req.json();

    if (!project_name || !description) {
      return NextResponse.json({ error: 'Nama proyek dan deskripsi wajib diisi!' }, { status: 400 });
    }

    const portfolio = await Portfolio.findOne({ user_id: payload.userId });

    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio tidak ditemukan!' }, { status: 404 });
    }

    const newProject = {
      project_name,
      description,
      image_url: image_url || 'https://picsum.photos/seed/defaultproject/600/400',
      project_url: project_url || '#',
      is_deleted: false,
    };

    portfolio.projects.push(newProject as any);
    portfolio.markModified('projects');
    await portfolio.save();

    return NextResponse.json({
      message: 'Proyek berhasil ditambah!',
      project: newProject,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}
