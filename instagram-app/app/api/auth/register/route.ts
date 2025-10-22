import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { z } from 'zod';
import { hashPassword } from '@/app/lib/hash';
import { createSession } from '@/app/lib/auth';

export const runtime = 'nodejs';

const RegisterSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');

    const parsed = RegisterSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({ data: { name, email, passwordHash } });

    await createSession({ id: user.id, email: user.email, name: user.name });

    return NextResponse.redirect(new URL('/feed', request.url));
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
