import { prisma } from "@/lib/prisma";

export async function getCategories() {
  return prisma.category.findMany({
    include: {
      _count: {
        select: {
          businesses: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function getCategory(id: number) {
  return prisma.category.findUnique({
    where: {
      id,
    },
  });
}