
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const enquiry = await prisma.businessEnquiry.create({
      data: {
        businessId: Number(body.businessId),
        name: body.name,
        phone: body.phone,
        email: body.email || null,
        message: body.message,
      },
    });

    await prisma.businessAnalytics.update({
      where: {
        businessId: Number(body.businessId),
      },
      data: {
        enquiryClicks: {
          increment: 1,
        },
      },
    });

    return NextResponse.json({
      success: true,
      enquiry,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}

