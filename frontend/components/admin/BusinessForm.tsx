"use client";

import { Category, Business } from "@prisma/client";
import { createBusiness } from "@/app/admin/businesses/actions";
import ImageUpload from "./ImageUpload";
import GalleryUpload from "./GalleryUpload";

interface Props {
  categories: Category[];
  business?: Business & {
    category: Category;
  };
}

export default function BusinessForm({ categories, business }: Props) {
  return (
    <form
      action={createBusiness}
      className="space-y-6 rounded-xl bg-white p-8 shadow-md"
    >
      {/* Hidden ID for Edit */}
      {business && <input type="hidden" name="id" defaultValue={business.id} />}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="font-medium">Business Name</label>

          <input
            name="name"
            defaultValue={business?.name}
            className="mt-2 w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="font-medium">Category</label>

          <select
            name="category"
            defaultValue={business?.category.id}
            className="mt-2 w-full rounded-lg border p-3"
            required
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-medium">Location</label>

          <input
            name="location"
            defaultValue={business?.location}
            className="mt-2 w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="font-medium">Phone</label>

          <input
            name="phone"
            defaultValue={business?.phone ?? ""}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="font-medium">WhatsApp</label>

          <input
            name="whatsapp"
            defaultValue={business?.whatsapp ?? ""}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="font-medium">Email</label>

          <input
            type="email"
            name="email"
            defaultValue={business?.email ?? ""}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="font-medium">Website</label>

          <input
            name="website"
            defaultValue={business?.website ?? ""}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="font-medium">Description</label>

          <textarea
            rows={5}
            name="description"
            defaultValue={business?.description ?? ""}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <ImageUpload label="Business Logo" name="image" />

          <ImageUpload label="Cover Image" name="cover" />
          <GalleryUpload />
        </div>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
      >
        {business ? "Update Business" : "Save Business"}
      </button>
    </form>
  );
}
