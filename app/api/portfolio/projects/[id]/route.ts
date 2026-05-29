import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';
import { verifyToken } from '@/lib/auth';

function getAuthorizedUser(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return null;
  return verifyToken(authHeader);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const resolvedParams = await params;
    const projectId = resolvedParams.id;

    const payload = getAuthorizedUser(req);
    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });
    }

    const { project_name, description, image_url, project_url, is_deleted } = await req.json();

    const portfolio = await Portfolio.findOne({ user_id: payload.userId });

    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio tidak ditemukan!' }, { status: 404 });
    }

    const project = portfolio.projects.find((p: any) => p._id.toString() === projectId);

    if (!project) {
      return NextResponse.json({ error: 'Proyek tidak ditemukan!' }, { status: 404 });
    }

    if (project_name !== undefined) project.project_name = project_name;
    if (description !== undefined) project.description = description;
    if (image_url !== undefined) project.image_url = image_url;
    if (project_url !== undefined) project.project_url = project_url;
    if (is_deleted !== undefined) project.is_deleted = is_deleted;
    
    portfolio.markModified('projects');
    await portfolio.save();

    return NextResponse.json({
      message: 'Proyek berhasil diperbarui!',
      project,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const resolvedParams = await params;
    const projectId = resolvedParams.id;

    const payload = getAuthorizedUser(req);
    if (!payload) {
      return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });
    }

    const portfolio = await Portfolio.findOne({ user_id: payload.userId });

    if (!portfolio) {
      return NextResponse.json({ error: 'Portofolio tidak ditemukan!' }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const isPermanent = searchParams.get('permanent') === 'true';

    if (isPermanent) {
      portfolio.projects = portfolio.projects.filter((p: any) => p._id.toString() !== projectId);
      portfolio.markModified('projects');
      await portfolio.save();

      return NextResponse.json({
        message: 'Proyek berhasil dihapus secara permanen!',
        projectId,
      });
    }

    const project = portfolio.projects.find((p: any) => p._id.toString() === projectId);

    if (!project) {
      return NextResponse.json({ error: 'Proyek tidak ditemukan!' }, { status: 404 });
    }

    project.is_deleted = true;
    portfolio.markModified('projects');
    await portfolio.save();

    return NextResponse.json({
      message: 'Proyek berhasil dihapus (soft-delete)!',
      projectId,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error server' }, { status: 500 });
  }
}
