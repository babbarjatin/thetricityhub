
import { prisma } from "@/lib/prisma";

export async function getRecentEnquiries() {
  return prisma.businessEnquiry.findMany({
    take: 8,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      business: true,
    },
  });
}

