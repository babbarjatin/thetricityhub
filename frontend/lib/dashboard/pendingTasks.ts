import { prisma } from "@/lib/prisma";

export async function getPendingTasks() {
const pendingBusinesses = await prisma.business.count({
where: {
approved: false,
},
});

const pendingReviews = await prisma.businessReview.count({
where: {
approved: false,
},
});

const pendingEnquiries = await prisma.businessEnquiry.count({
where: {
status: "NEW",
},
});

const expiringSubscriptions = await prisma.subscription.count({
where: {
endDate: {
lte: new Date(
Date.now() + 7 * 24 * 60 * 60 * 1000
),
},
},
});

return {
pendingBusinesses,
pendingReviews,
pendingEnquiries,
expiringSubscriptions,
};
}
