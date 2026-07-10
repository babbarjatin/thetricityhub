
import { NextRequest, NextResponse } from "next/server";
import {
  trackPhoneClick,
  trackWhatsappClick,
  trackWebsiteClick,
  trackDirectionClick,
} from "@/lib/analytics";

export async function POST(req: NextRequest) {
  const { businessId, type } = await req.json();

  switch (type) {
    case "phone":
      await trackPhoneClick(businessId);
      break;

    case "whatsapp":
      await trackWhatsappClick(businessId);
      break;

    case "website":
      await trackWebsiteClick(businessId);
      break;

    case "direction":
      await trackDirectionClick(businessId);
      break;
  }

  return NextResponse.json({
    success: true,
  });
}
