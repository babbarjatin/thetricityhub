"use server";

import { getPendingTasks } from "@/lib/dashboard/pendingTasks";

export async function loadPendingTasks() {
return await getPendingTasks();
}
