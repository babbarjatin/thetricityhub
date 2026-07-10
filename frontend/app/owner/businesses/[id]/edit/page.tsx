
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import BusinessForm from "@/app/admin/businesses/BusinessForm";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

async function updateBusiness(
  businessId: number,
  formData: FormData
) {
  "use server";

  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const business = await prisma.business.findFirst({
    where: {
      id: businessId,
      ownerId: session.user.id,
    },
  });

  if (!business) {
    throw new Error("Unauthorized");
  }

  await prisma.business.update({
    where: {
      id: businessId,
    },

    data: {
      name: formData.get("name") as string,

      categoryId: Number(formData.get("categoryId")),

      location: formData.get("location") as string,

      address: formData.get("address") as string,

      city: formData.get("city") as string,

      area: formData.get("area") as string,

      phone: formData.get("phone") as string,

      whatsapp: formData.get("whatsapp") as string,

      email: formData.get("email") as string,

      website: formData.get("website") as string,

      description: formData.get("description") as string,

      keywords: formData.get("keywords") as string,

      latitude: Number(formData.get("latitude")) || null,

      longitude: Number(formData.get("longitude")) || null,

      featured: business.featured,
      verified: business.verified,

      image:
        (formData.get("image") as string) ||
        business.image,

      cover:
        (formData.get("cover") as string) ||
        business.cover,

      logo:
        (formData.get("logo") as string) ||
        business.logo,
    },
  });

  redirect("/owner/businesses");
}

export default async function OwnerEditBusiness({
  params,
}: Props) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const { id } = await params;

  const business = await prisma.business.findFirst({
    where: {
      id: Number(id),
      ownerId: session.user.id,
    },
  });

  if (!business) {
    notFound();
  }

  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Edit My Business
      </h1>

      <BusinessForm
        business={business}
        categories={categories}
        action={updateBusiness.bind(null, business.id)}
      />

    </div>
  );
}

