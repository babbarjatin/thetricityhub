"use server";

import { getActivityTimeline } from "@/lib/dashboard/activityTimeline";

export async function loadActivityTimeline() {
  return await getActivityTimeline();
}

