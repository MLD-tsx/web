import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_: Request, { params }: { params: { facebookId: string } }) {
  const facebookId = decodeURIComponent(params.facebookId);

  if (!facebookId) {
    return NextResponse.json({ success: false, message: 'Thiếu facebookId' }, { status: 400 });
  }

  const guest = await prisma.guest.findUnique({
    where: { facebookId },
    select: {
      fullName: true,
      groupName: true,
      inviteTime: true,
      relation: true,
      side: true
    }
  });

  if (!guest) {
    return NextResponse.json({ success: false, message: 'Không tìm thấy khách mời' }, { status: 404 });
  }

  return NextResponse.json({ success: true, guest });
}
