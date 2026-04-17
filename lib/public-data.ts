import { prisma } from '@/lib/prisma';

export async function getHomepageData() {
  const [profile, photos, latestWishes] = await Promise.all([
    prisma.coupleProfile.findUnique({ where: { id: 1 } }),
    prisma.photo.findMany({ orderBy: { createdAt: 'desc' }, take: 12 }),
    prisma.wish.findMany({ orderBy: { createdAt: 'desc' }, take: 20 })
  ]);

  return {
    profile,
    photos,
    latestWishes
  };
}
