"use server";

import { getTopBusinesses } from "@/lib/dashboard/topBusinesses";

export async function loadTopBusinesses() {
return await getTopBusinesses();
}
