"use server";

import { getCategoryPerformance } from "@/lib/dashboard/categoryPerformance";

export async function loadCategoryPerformance() {
  return await getCategoryPerformance();
}