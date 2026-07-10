import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import BusinessForm from "../BusinessForm";

async function createBusiness(formData: FormData) {
  "use server";

  await prisma.business.create({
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

      featured: formData.get("featured") === "on",
      verified: formData.get("verified") === "on",

      image:
        (formData.get("image") as string) ||
        "/business/default.jpg",

      cover:
        (formData.get("cover") as string) ||
        "/business/default-cover.jpg",
    },
  });

  redirect("/admin/businesses");
}

export default async function NewBusinessPage() {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="max-w-5xl">

      <h1 className="text-3xl font-bold mb-8">
        Add New Business
      </h1>

      <BusinessForm
        categories={categories}
        action={createBusiness}
      />

    </div>
  );
}