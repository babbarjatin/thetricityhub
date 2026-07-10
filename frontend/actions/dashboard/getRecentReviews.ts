"use server";

import { getRecentReviews } from "@/lib/dashboard/recentReviews";

export async function loadRecentReviews() {
return await getRecentReviews();
}
