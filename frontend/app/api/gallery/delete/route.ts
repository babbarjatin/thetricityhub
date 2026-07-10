import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {

  const { id } = await req.json();

  await prisma.businessGallery.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });

}