import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { getSession } from '@/app/lib/auth';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => null) as { postId?: string } | null;
  const postId = body?.postId;
  if (!postId) return NextResponse.json({ error: 'postId required' }, { status: 400 });

  const existing = await prisma.like.findUnique({ where: { userId_postId: { userId: session.id, postId } } }).catch(() => null);
  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
  } else {
    await prisma.like.create({ data: { postId, userId: session.id } });
  }

  return NextResponse.json({ ok: true });
}
