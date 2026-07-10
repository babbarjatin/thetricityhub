
import { prisma } from "@/lib/prisma";

export async function getTopBusinesses() {
  const businesses = await prisma.business.findMany({
    include: {
      analytics: true,
      category: true,
      owner: true,
    },
  });

  const ranked = businesses.map((business) => {
    const analytics = business.analytics;

    const score =
      (analytics?.profileViews ?? 0) * 1 +
      (analytics?.phoneClicks ?? 0) * 5 +
      (analytics?.whatsappClicks ?? 0) * 5 +
      (analytics?.websiteClicks ?? 0) * 4 +
      (analytics?.directionClicks ?? 0) * 3 +
      (analytics?.enquiryClicks ?? 0) * 10;

    return {
      ...business,
      score,
    };
  });

  ranked.sort((a, b) => b.score - a.score);

  return ranked.slice(0, 10);
}

