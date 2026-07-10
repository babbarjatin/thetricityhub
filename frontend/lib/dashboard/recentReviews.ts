import { prisma } from "@/lib/prisma";

export async function getRecentReviews() {
return await prisma.businessReview.findMany({
take: 8,
orderBy: {
createdAt: "desc",
},
include: {
business: true,
},
});
}
