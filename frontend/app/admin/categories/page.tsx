import Link from "next/link";
import { getCategories } from "@/lib/category";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">
            Categories
          </h1>

          <p className="text-gray-500">
            Manage Business Categories
          </p>
        </div>

        <Link
          href="/admin/categories/new"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          + Add Category
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">Name</th>

              <th className="p-4 text-left">Slug</th>

              <th className="p-4 text-left">Businesses</th>

              <th className="p-4 text-left">Featured</th>

              <th className="p-4 text-right">Actions</th>

            </tr>

          </thead>

          <tbody>

            {categories.map((category) => (

              <tr
                key={category.id}
                className="border-t"
              >

                <td className="p-4 font-semibold">
                  {category.name}
                </td>

                <td className="p-4">
                  {category.slug}
                </td>

                <td className="p-4">
                  {category._count.businesses}
                </td>

                <td className="p-4">
                  {category.featured ? "⭐ Yes" : "No"}
                </td>

                <td className="p-4 text-right">

                  <Link
                    href={`/admin/categories/${category.id}/edit`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}