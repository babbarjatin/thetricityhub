import { prisma } from "@/lib/prisma";

export async function getCategoryPerformance() {
  return await prisma.category.findMany({
    include: {
      _count: {
        select: {
          businesses: true,
        },
      },
    },
    orderBy: {
      businesses: {
        _count: "desc",
      },
    },
  });
}