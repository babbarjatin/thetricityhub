
import { prisma } from "@/lib/prisma";

export async function getActivityTimeline() {
  const [
    enquiries,
    reviews,
    businesses,
    owners,
    subscriptions,
  ] = await Promise.all([
    prisma.businessEnquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { business: true },
    }),

    prisma.businessReview.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { business: true },
    }),

    prisma.business.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),

    prisma.user.findMany({
      where: { role: "OWNER" },
      take: 5,
      orderBy: { createdAt: "desc" },
    }),

    prisma.subscription.findMany({
      take: 5,
      orderBy: { updatedAt: "desc" },
      include: { business: true },
    }),
  ]);

  const timeline = [
    ...enquiries.map((e) => ({
      icon: "📨",
      color: "bg-blue-500",
      title: "New Enquiry",
      description: `${e.name} contacted ${e.business.name}`,
      createdAt: e.createdAt,
    })),

    ...reviews.map((r) => ({
      icon: "⭐",
      color: "bg-yellow-500",
      title: "New Review",
      description: `${r.business.name} received ${r.rating}★`,
      createdAt: r.createdAt,
    })),

    ...businesses.map((b) => ({
      icon: "🏢",
      color: "bg-green-500",
      title: "Business Added",
      description: b.name,
      createdAt: b.createdAt,
    })),

    ...owners.map((o) => ({
      icon: "👤",
      color: "bg-purple-500",
      title: "Owner Joined",
      description: o.name ?? o.email ?? "New Owner",
      createdAt: o.createdAt,
    })),

    ...subscriptions.map((s) => ({
      icon: "💳",
      color: "bg-emerald-500",
      title: "Subscription Updated",
      description: `${s.business.name} → ${s.plan}`,
      createdAt: s.updatedAt,
    })),
  ];

  return timeline
    .sort(
      (a, b) =>
        b.createdAt.getTime() - a.createdAt.getTime()
    )
    .slice(0, 15);
}

