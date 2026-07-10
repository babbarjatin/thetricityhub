import { NextResponse } from "next/server";
import { searchBusinesses } from "@/lib/search/searchBusiness";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const q = searchParams.get("q") ?? "";

  const businesses = await searchBusinesses(q);

  return NextResponse.json(businesses);
}