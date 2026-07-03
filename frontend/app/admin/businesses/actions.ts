"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

// =============================
// CREATE BUSINESS
// =============================

export async function createBusiness(formData: FormData) {
  await prisma.business.create({
    data: {
      name: String(formData.get("name")),
      location: String(formData.get("location")),

      phone: String(formData.get("phone") || ""),
      whatsapp: String(formData.get("whatsapp") || ""),
      email: String(formData.get("email") || ""),
      website: String(formData.get("website") || ""),
      description: String(formData.get("description") || ""),

      image: String(formData.get("image") || "/business/default.jpg"),

      cover: String(formData.get("cover") || "/business/default-cover.jpg"),

      gallery: formData.get("gallery")
        ? JSON.parse(String(formData.get("gallery")))
        : [],

      rating: 0,
      reviews: 0,
      openNow: true,

      category: {
        connect: {
          id: Number(formData.get("category")),
        },
      },
    },
  });

  redirect("/admin/businesses");
}

// =============================
// UPDATE BUSINESS
// =============================

export async function updateBusiness(id: number, formData: FormData) {
  await prisma.business.update({
    where: {
      id,
    },

    data: {
      name: String(formData.get("name")),
      location: String(formData.get("location")),

      phone: String(formData.get("phone") || ""),
      whatsapp: String(formData.get("whatsapp") || ""),
      email: String(formData.get("email") || ""),
      website: String(formData.get("website") || ""),
      description: String(formData.get("description") || ""),

      image: String(formData.get("image") || "/business/default.jpg"),

      cover: String(formData.get("cover") || "/business/default-cover.jpg"),

      gallery: formData.get("gallery")
        ? JSON.parse(String(formData.get("gallery")))
        : [],

      category: {
        connect: {
          id: Number(formData.get("category")),
        },
      },
    },
  });

  redirect("/admin/businesses");
}

// =============================
// DELETE BUSINESS
// =============================

export async function deleteBusiness(id: number) {
  await prisma.business.delete({
    where: {
      id,
    },
  });

  redirect("/admin/businesses");
}
