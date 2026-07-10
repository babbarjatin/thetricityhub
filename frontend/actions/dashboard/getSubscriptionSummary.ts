"use server";

import { getSubscriptionSummary } from "@/lib/dashboard/subscriptionSummary";

export async function loadSubscriptionSummary() {
return await getSubscriptionSummary();
}
