"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createCategory(formData: FormData) {
  await prisma.category.create({
    data: {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      icon: String(formData.get("icon") || ""),
      image: String(formData.get("image") || ""),
      featured: formData.get("featured") === "on",
    },
  });

  redirect("/admin/categories");
}

export async function updateCategory(
  id: number,
  formData: FormData
) {
  await prisma.category.update({
    where: { id },

    data: {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      icon: String(formData.get("icon") || ""),
      image: String(formData.get("image") || ""),
      featured: formData.get("featured") === "on",
    },
  });

  redirect("/admin/categories");
}

export async function deleteCategory(id: number) {
  await prisma.category.delete({
    where: { id },
  });

  redirect("/admin/categories");
}