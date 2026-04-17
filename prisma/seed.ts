import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.coupleProfile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brideName: 'Ngọc Anh',
      groomName: 'Minh Quân',
      brideDob: new Date('1998-05-10'),
      groomDob: new Date('1996-08-22'),
      brideParents: 'Ông Nguyễn Văn A - Bà Trần Thị B',
      groomParents: 'Ông Lê Văn C - Bà Phạm Thị D',
      ceremonyLocation: 'Trung tâm Hội nghị Hoa Sen, Hà Nội',
      bankAccount: 'VCB - 123456789 - LE MINH QUAN',
      loveStory: 'Tụi mình gặp nhau ở trường đại học, quen nhau qua những buổi học nhóm và đồng hành suốt 6 năm.',
      weddingDate: new Date('2026-11-08T10:00:00.000Z'),
      invitationDate: new Date('2026-11-01T10:00:00.000Z')
    }
  });

  if ((await prisma.photo.count()) === 0) {
    await prisma.photo.createMany({
      data: [
        {
          phase: 'truoc-le',
          imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80',
          caption: 'Khoảnh khắc cầu hôn'
        },
        {
          phase: 'sau-le',
          imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=80',
          caption: 'After party cùng gia đình'
        }
      ]
    });
  }

  if ((await prisma.guest.count()) === 0) {
    await prisma.guest.createMany({
      data: [
        {
          fullName: 'Trần Đức Nam',
          side: 'nhà trai',
          relation: 'anh họ',
          address: 'Hà Nội',
          facebookId: 'nam.tran',
          groupName: 'A',
          inviteTime: '11h',
          giftAmount: 1000000,
          isAttending: true,
          seatCode: 'A1'
        },
        {
          fullName: 'Lê Mai Anh',
          side: 'nhà gái',
          relation: 'bạn thân',
          address: 'TP.HCM',
          facebookId: 'maianh.le',
          groupName: 'B',
          inviteTime: '10h',
          giftAmount: 500000,
          isAttending: null,
          seatCode: null
        }
      ]
    });
  }

  if ((await prisma.expense.count()) === 0) {
    await prisma.expense.createMany({
      data: [
        { item: 'Trang trí sân khấu', amount: 12000000, note: 'Đặt cọc 50%' },
        { item: 'Âm thanh ánh sáng', amount: 5000000, note: 'Full gói' }
      ]
    });
  }

  if ((await prisma.wish.count()) === 0) {
    await prisma.wish.createMany({
      data: [
        { guestName: 'Mai Anh', content: 'Chúc hai bạn trăm năm hạnh phúc!' },
        { guestName: 'Đức Nam', content: 'Chúc mừng ngày trọng đại của hai em!' }
      ]
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
