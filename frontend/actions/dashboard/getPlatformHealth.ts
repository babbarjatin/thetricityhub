"use server";

import { getPlatformHealth } from "@/lib/dashboard/platformHealth";

export async function loadPlatformHealth() {
return await getPlatformHealth();
}
