import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import BusinessForm from "../../BusinessForm";
import GalleryManager from "@/components/admin/GalleryManager";
import AdminTabs from "@/components/admin/AdminTabs";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

async function updateBusiness(
  id: number,
  formData: FormData
) {
  "use server";

  await prisma.business.update({
    where: {
      id,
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

      ownerName: formData.get("ownerName") as string,

establishedYear:
  Number(formData.get("establishedYear")) || null,

gstNumber: formData.get("gstNumber") as string,

employees: formData.get("employees") as string,

priceRange: formData.get("priceRange") as string,

languages: formData.get("languages") as string,

parking: formData.get("parking") === "on",

homeDelivery: formData.get("homeDelivery") === "on",

mondayHours: formData.get("mondayHours") as string,

tuesdayHours: formData.get("tuesdayHours") as string,

wednesdayHours: formData.get("wednesdayHours") as string,

thursdayHours: formData.get("thursdayHours") as string,

fridayHours: formData.get("fridayHours") as string,

saturdayHours: formData.get("saturdayHours") as string,

sundayHours: formData.get("sundayHours") as string,

wheelchairAccess:
  formData.get("wheelchairAccess") === "on",

      latitude: Number(formData.get("latitude")) || null,

      longitude: Number(formData.get("longitude")) || null,

      image: formData.get("image") as string,

      cover: formData.get("cover") as string,

      featured: formData.get("featured") === "on",

      verified: formData.get("verified") === "on",
    },
  });

  redirect("/admin/businesses");
}

export default async function EditBusinessPage({
  params,
}: Props) {
  const { id } = await params;

  const business = await prisma.business.findUnique({
  where: {
    id: Number(id),
  },

  include: {
    galleryImages: {
      orderBy: {
        sortOrder: "asc",
      },
    },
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
  <div className="max-w-7xl">

    <h1 className="text-3xl font-bold mb-8">
      Edit Business
    </h1>

    <AdminTabs
      tabs={[
        {
          label: "General",
          content: (
            <BusinessForm
              business={business}
              categories={categories}
              action={updateBusiness.bind(null, business.id)}
            />
          ),
        },

        {
          label: "Gallery",
          content: (
            <div className="bg-white rounded-2xl shadow p-8">

              <GalleryManager
                businessId={business.id}
                images={business.galleryImages}
              />

            </div>
          ),
        },

        {
          label: "Hours",
          content: (
            <div className="bg-white rounded-2xl shadow p-8">

              <h2 className="text-2xl font-bold">
                Working Hours
              </h2>

              <p className="text-gray-500 mt-3">
                Working hours are managed from the General form.
              </p>

            </div>
          ),
        },

        {
          label: "SEO",
          content: (
            <div className="bg-white rounded-2xl shadow p-8">

              <h2 className="text-2xl font-bold">
                SEO Settings
              </h2>

              <p className="text-gray-500 mt-3">
                Coming in the next sprint...
              </p>

            </div>
          ),
        },

        {
          label: "Reviews",
          content: (
            <div className="bg-white rounded-2xl shadow p-8">

              <h2 className="text-2xl font-bold">
                Reviews
              </h2>

              <p className="text-gray-500 mt-3">
                Review moderation module coming soon...
              </p>

            </div>
          ),
        },
      ]}
    />

  </div>
);
}
