import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      businessId,
      name,
      email,
      rating,
      review,
    } = body;

    if (
      !businessId ||
      !name ||
      !rating ||
      !review
    ) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    const newReview = await prisma.businessReview.create({
      data: {
        businessId: Number(businessId),
        name,
        email,
        rating: Number(rating),
        review,
      },
    });

    const stats = await prisma.businessReview.aggregate({
      where: {
        businessId: Number(businessId),
        approved: true,
      },
      _avg: {
        rating: true,
      },
      _count: true,
    });

    await prisma.business.update({
      where: {
        id: Number(businessId),
      },
      data: {
        rating: stats._avg.rating ?? 0,
        reviews: stats._count,
      },
    });

    return NextResponse.json(newReview);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}