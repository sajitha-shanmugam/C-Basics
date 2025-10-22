import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { getSession } from '@/app/lib/auth';
import { randomUUID } from 'crypto';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get('image') as File | null;
  const caption = String(form.get('caption') || '');

  if (!file) {
    return NextResponse.json({ error: 'Image is required' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadsDir, { recursive: true });

  const ext = path.extname(file.name) || '.jpg';
  const filename = `${randomUUID()}${ext}`;
  const fullPath = path.join(uploadsDir, filename);
  await writeFile(fullPath, buffer);

  const imageUrl = `/uploads/${filename}`;

  await prisma.post.create({
    data: {
      imageUrl,
      caption: caption || null,
      userId: session.id,
    },
  });

  return NextResponse.redirect(new URL('/feed', request.url));
}
