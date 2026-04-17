'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

function toNumber(value: FormDataEntryValue | null, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export async function createGuest(formData: FormData) {
  const fullName = String(formData.get('fullName') ?? '').trim();
  const side = String(formData.get('side') ?? 'khach').trim();
  const relation = String(formData.get('relation') ?? 'ban').trim();
  const address = String(formData.get('address') ?? '').trim();
  const facebookIdRaw = String(formData.get('facebookId') ?? '').trim();
  const groupName = String(formData.get('groupName') ?? 'default').trim();
  const inviteTime = String(formData.get('inviteTime') ?? '11h').trim();
  const giftAmount = toNumber(formData.get('giftAmount'));

  if (fullName.length < 2) {
    throw new Error('Tên khách mời quá ngắn.');
  }

  await prisma.guest.upsert({
    where: { fullName },
    update: {
      side,
      relation,
      address,
      facebookId: facebookIdRaw || null,
      groupName,
      inviteTime,
      giftAmount
    },
    create: {
      fullName,
      side,
      relation,
      address: address || 'N/A',
      facebookId: facebookIdRaw || null,
      groupName,
      inviteTime,
      giftAmount
    }
  });

  revalidatePath('/admin');
  revalidatePath('/');
}

export async function createExpense(formData: FormData) {
  const item = String(formData.get('item') ?? '').trim();
  const amount = toNumber(formData.get('amount'));
  const note = String(formData.get('note') ?? '').trim();

  if (item.length < 2 || amount <= 0) {
    throw new Error('Khoản chi không hợp lệ.');
  }

  await prisma.expense.create({
    data: {
      item,
      amount,
      note: note || null
    }
  });

  revalidatePath('/admin');
}
