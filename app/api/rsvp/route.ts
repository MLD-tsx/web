import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { rsvpSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = rsvpSchema.parse(raw);

    const guest = await prisma.guest.upsert({
      where: {
        fullName: payload.guestName
      },
      update: {
        isAttending: payload.isAttending,
        seatCode: payload.seatCode
      },
      create: {
        fullName: payload.guestName,
        side: 'khach',
        relation: 'ban-be',
        address: 'N/A',
        groupName: 'default',
        inviteTime: '11h',
        isAttending: payload.isAttending,
        seatCode: payload.seatCode
      }
    });

    return NextResponse.json({ success: true, guest });
  } catch {
    return NextResponse.json({ success: false, message: 'Dữ liệu không hợp lệ' }, { status: 400 });
  }
}
