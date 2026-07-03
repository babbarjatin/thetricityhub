import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

import BusinessHero from "@/components/business/BusinessHero";
import BusinessAbout from "@/components/business/BusinessAbout";
import BusinessInfo from "@/components/business/BusinessInfo";
import BusinessGallery from "@/components/business/BusinessGallery";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BusinessPage({ params }: Props) {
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

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <BusinessHero business={business} />

      <BusinessAbout business={business} />

      <BusinessGallery
        images={[
          business.cover || "/business/default-cover.jpg",
          ...(Array.isArray(business.gallery) ? business.gallery : []),
        ]}
      />

      <BusinessInfo business={business} />
    </main>
  );
}
