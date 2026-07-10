"use server";

import { getRecentOwners } from "@/lib/dashboard/recentOwners";

export async function loadRecentOwners() {
return await getRecentOwners();
}
