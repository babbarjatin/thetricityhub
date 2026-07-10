
"use server";

import { getRecentBusinesses } from "@/lib/dashboard/recentBusinesses";

export async function loadRecentBusinesses() {
  return await getRecentBusinesses();
}

