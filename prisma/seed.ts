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
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
