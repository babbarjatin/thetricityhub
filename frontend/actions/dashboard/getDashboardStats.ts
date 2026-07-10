"use server";

import { getDashboardStats } from "@/lib/dashboard/stats";

export async function loadDashboardStats() {
return await getDashboardStats();
}
