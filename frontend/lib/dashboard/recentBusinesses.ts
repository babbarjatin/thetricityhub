import { prisma } from "@/lib/prisma";

export async function getRecentBusinesses() {
  return prisma.business.findMany({
    include: {
      category: true,
      subscription: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });
}