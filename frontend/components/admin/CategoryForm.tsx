"use client";

import { createCategory, updateCategory } from "@/app/admin/categories/actions";

interface Props {
  category?: {
    id: number;
    name: string;
    slug: string;
    icon: string | null;
    image: string | null;
    featured: boolean;
  };
}

export default function CategoryForm({ category }: Props) {
  async function action(formData: FormData) {
    if (category) {
      await updateCategory(category.id, formData);
    } else {
      await createCategory(formData);
    }
  }

  return (
    <form
      action={action}
      className="bg-white rounded-xl shadow p-8 space-y-6"
    >
      <div>
        <label className="font-medium">Category Name</label>

        <input
          name="name"
          defaultValue={category?.name}
          className="w-full border rounded-lg p-3 mt-2"
          required
        />
      </div>

      <div>
        <label className="font-medium">Slug</label>

        <input
          name="slug"
          defaultValue={category?.slug}
          className="w-full border rounded-lg p-3 mt-2"
          required
        />
      </div>

      <div>
        <label className="font-medium">Icon</label>

        <input
          name="icon"
          defaultValue={category?.icon ?? ""}
          className="w-full border rounded-lg p-3 mt-2"
          placeholder="chair, utensils, hotel..."
        />
      </div>

      <div>
        <label className="font-medium">Image URL</label>

        <input
          name="image"
          defaultValue={category?.image ?? ""}
          className="w-full border rounded-lg p-3 mt-2"
        />
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={category?.featured}
        />

        Featured Category
      </label>

      <button
        className="bg-blue-600 text-white px-8 py-3 rounded-lg"
      >
        {category ? "Update Category" : "Create Category"}
      </button>
    </form>
  );
}