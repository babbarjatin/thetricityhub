import { prisma } from "./prisma";

export async function getBusinesses() {
  return prisma.business.findMany({
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getBusiness(id: number) {
  return prisma.business.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
    },
  });
}

export async function getBusinessesByCategory(slug: string) {
  return prisma.business.findMany({
    where: {
      category: {
        slug,
      },
    },
    include: {
      category: true,
    },
    orderBy: {
      rating: "desc",
    },
  });
}

export async function getCategory(slug: string) {
  return prisma.category.findUnique({
    where: {
      slug,
    },
  });
}

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

export async function getLocations() {
  const locations = await prisma.business.findMany({
    distinct: ["location"],
    select: {
      location: true,
    },
    orderBy: {
      location: "asc",
    },
  });

  return locations.map((item) => item.location);
}

export async function getFilteredBusinesses({
  search,
  category,
  location,
  sort,
  page = 1,
  limit = 9,
}: {
  search?: string;
  category?: string;
  location?: string;
  sort?: string;
  page?: number;
  limit?: number;
}) {
  const where = {
    AND: [
      search
        ? {
            name: {
              contains: search,
              mode: "insensitive" as const,
            },
          }
        : {},

      category
        ? {
            category: {
              slug: category,
            },
          }
        : {},

      location
        ? {
            location: {
              equals: location,
              mode: "insensitive" as const,
            },
          }
        : {},
    ],
  };

  const total = await prisma.business.count({
    where,
  });

  const businesses = await prisma.business.findMany({
    where,

    include: {
      category: true,
    },

    orderBy:
      sort === "name"
        ? { name: "asc" }
        : sort === "newest"
          ? { createdAt: "desc" }
          : { rating: "desc" },

    skip: (page - 1) * limit,

    take: limit,
  });

  return {
    businesses,
    total,
    totalPages: Math.ceil(total / limit),
  };
}
