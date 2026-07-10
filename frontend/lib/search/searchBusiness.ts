import { prisma } from "@/lib/prisma";

export async function searchBusinesses(query: string) {
  if (!query) return [];

  return prisma.business.findMany({
    where: {
      OR: [
        {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          city: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          area: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          keywords: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          category: {
            name: {
              contains: query,
              mode: "insensitive",
            },
          },
        },
      ],
    },

    include: {
      category: true,
    },

    orderBy: [
      {
        featured: "desc",
      },
      {
        verified: "desc",
      },
      {
        rating: "desc",
      },
    ],

    take: 15,
  });
}