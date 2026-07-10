"use server";

import { getRecentEnquiries } from "@/lib/dashboard/recentEnquiries";

export async function loadRecentEnquiries() {
  return getRecentEnquiries();
}

