import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { wishSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = wishSchema.parse(raw);

    const wish = await prisma.wish.create({
      data: payload
    });

    return NextResponse.json({ success: true, wish });
  } catch {
    return NextResponse.json({ success: false, message: 'Dữ liệu không hợp lệ' }, { status: 400 });
  }
}
