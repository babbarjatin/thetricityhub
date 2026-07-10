
import { prisma } from "@/lib/prisma";

async function ensureAnalytics(businessId: number) {
  let analytics = await prisma.businessAnalytics.findUnique({
    where: {
      businessId,
    },
  });

  if (!analytics) {
    analytics = await prisma.businessAnalytics.create({
      data: {
        businessId,
      },
    });
  }

  return analytics;
}

export async function trackProfileView(businessId: number) {
  await ensureAnalytics(businessId);

  await prisma.businessAnalytics.update({
    where: { businessId },
    data: {
      profileViews: {
        increment: 1,
      },
    },
  });
}

export async function trackPhoneClick(businessId: number) {
  await ensureAnalytics(businessId);

  await prisma.businessAnalytics.update({
    where: { businessId },
    data: {
      phoneClicks: {
        increment: 1,
      },
    },
  });
}

export async function trackWhatsappClick(businessId: number) {
  await ensureAnalytics(businessId);

  await prisma.businessAnalytics.update({
    where: { businessId },
    data: {
      whatsappClicks: {
        increment: 1,
      },
    },
  });
}

export async function trackWebsiteClick(businessId: number) {
  await ensureAnalytics(businessId);

  await prisma.businessAnalytics.update({
    where: { businessId },
    data: {
      websiteClicks: {
        increment: 1,
      },
    },
  });
}

export async function trackDirectionClick(businessId: number) {
  await ensureAnalytics(businessId);

  await prisma.businessAnalytics.update({
    where: { businessId },
    data: {
      directionClicks: {
        increment: 1,
      },
    },
  });
}

