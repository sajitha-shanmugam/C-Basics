import { NextRequest, NextResponse } from 'next/server';
import { clearSession } from '@/app/lib/auth';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  clearSession();
  return NextResponse.redirect(new URL('/', request.url));
}
