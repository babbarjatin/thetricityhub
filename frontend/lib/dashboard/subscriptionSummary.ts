import { prisma } from "@/lib/prisma";

export async function getSubscriptionSummary() {
const subscriptions = await prisma.subscription.findMany();

const free = subscriptions.filter( 
  (s) => s.plan === "FREE" 
).length;

const premium = subscriptions.filter(
(s) => s.plan === "PREMIUM"
).length;

const gold = subscriptions.filter(
(s) => s.plan === "GOLD"
).length;

const monthlyRevenue = subscriptions.reduce((sum, sub) => {
if (sub.plan === "PREMIUM") return sum + 999;
if (sub.plan === "GOLD") return sum + 2499;
return sum;
}, 0);

const expiringSoon = subscriptions.filter((sub) => {
if (!sub.endDate) return false;


const days =
  (sub.endDate.getTime() - Date.now()) /
  (1000 * 60 * 60 * 24);

return days <= 7;


}).length;

return {
free,
premium,
gold,
monthlyRevenue,
yearlyRevenue: monthlyRevenue * 12,
expiringSoon,
};
}
