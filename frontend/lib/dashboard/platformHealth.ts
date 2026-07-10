import { prisma } from "@/lib/prisma";

export async function getPlatformHealth() {
const [
newEnquiries,
businessesWithoutOwner,
businessesWithoutLogo,
businessesWithoutDescription,
businessesWithoutMap,
expiringSubscriptions,
] = await Promise.all([
prisma.businessEnquiry.count({
where: {
status: "NEW",
},
}),


prisma.business.count({
  where: {
    ownerId: null,
  },
}),

prisma.business.count({
  where: {
    OR: [
      { logo: null },
      { logo: "" },
    ],
  },
}),

prisma.business.count({
  where: {
    OR: [
      { description: null },
      { description: "" },
    ],
  },
}),

prisma.business.count({
  where: {
    OR: [
      { googleMapLink: null },
      { googleMapLink: "" },
    ],
  },
}),

prisma.subscription.count({
  where: {
    status: "ACTIVE",
    endDate: {
      lte: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ),
    },
  },
}),

]);

return {
newEnquiries,
businessesWithoutOwner,
businessesWithoutLogo,
businessesWithoutDescription,
businessesWithoutMap,
expiringSubscriptions,
};

}
