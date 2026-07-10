import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
const [
businesses,
owners,
users,
reviews,
enquiries,
subscriptions,
] = await Promise.all([
prisma.business.count(),


prisma.user.count({
  where: {
    role: "OWNER",
  },
}),

prisma.user.count(),

prisma.businessReview.count(),

prisma.businessEnquiry.count(),

prisma.subscription.findMany(),


]);

const premium = subscriptions.filter(
(p) => p.plan === "PREMIUM"
).length;

const gold = subscriptions.filter(
(p) => p.plan === "GOLD"
).length;

const revenue = subscriptions.reduce((sum, plan) => {
if (plan.plan === "PREMIUM") return sum + 999;


if (plan.plan === "GOLD") return sum + 2499;

return sum;

}, 0);

return {
businesses,
owners,
users,
reviews,
enquiries,
premium,
gold,
revenue,
};

}
