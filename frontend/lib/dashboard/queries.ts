
import { prisma } from "@/lib/prisma";

export async function getDashboardCounts() {
  const [
    businesses,
    owners,
    users,
    reviews,
    enquiries,
    premium,
    gold,
  ] = await Promise.all([
    prisma.business.count(),
    prisma.user.count({
      where: {
        role: "OWNER",
      },
    }),
    prisma.user.count(),
    prisma.review.count(),
    prisma.businessEnquiry.count(),
    prisma.subscription.count({
      where: {
        plan: "PREMIUM",
      },
    }),
    prisma.subscription.count({
      where: {
        plan: "GOLD",
      },
    }),
  ]);

  return {
    businesses,
    owners,
    users,
    reviews,
    enquiries,
    premium,
    gold,
  };
}

