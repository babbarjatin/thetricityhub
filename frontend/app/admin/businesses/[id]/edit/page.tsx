import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCategories } from "@/lib/business";
import BusinessForm from "@/components/admin/BusinessForm";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditBusinessPage({ params }: Props) {
  const { id } = await params;

  const business = await prisma.business.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      category: true,
    },
  });

  if (!business) {
    notFound();
  }

  const categories = await getCategories();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Edit Business</h1>

      <BusinessForm categories={categories} business={business} />
    </div>
  );
}
