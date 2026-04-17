import { prisma } from '@/lib/prisma';

export async function getHomepageData(facebookId?: string) {
  const [profile, photos, latestWishes, guestInvite] = await Promise.all([
    prisma.coupleProfile.findUnique({ where: { id: 1 } }),
    prisma.photo.findMany({ orderBy: { createdAt: 'desc' }, take: 12 }),
    prisma.wish.findMany({ orderBy: { createdAt: 'desc' }, take: 20 }),
    facebookId
      ? prisma.guest.findUnique({
          where: { facebookId },
          select: {
            fullName: true,
            groupName: true,
            inviteTime: true,
            side: true,
            relation: true
          }
        })
      : Promise.resolve(null)
  ]);

  return {
    profile,
    photos,
    latestWishes,
    guestInvite
  };
}
