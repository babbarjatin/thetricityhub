import Link from "next/link";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import DeleteButton from "./DeleteButton";

async function deleteBusiness(id: number) {
  "use server";

  await prisma.business.delete({
    where: {
      id,
    },
  });

  revalidatePath("/admin/businesses");
}

export default async function BusinessesPage() {
  const businesses = await prisma.business.findMany({
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div>

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Businesses
          </h1>

          <p className="text-gray-500">
            Manage all registered businesses
          </p>

        </div>

        <Link
          href="/admin/businesses/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Business
        </Link>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="text-left p-4">Business</th>

              <th className="text-left p-4">Category</th>

              <th className="text-left p-4">City</th>

              <th className="text-left p-4">Rating</th>

              <th className="text-left p-4">Status</th>

              <th className="text-right p-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {businesses.map((business) => (

              <tr
                key={business.id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        business.image ??
                        "/business/default.jpg"
                      }
                      alt={business.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />

                    <div>

                      <div className="font-semibold">
                        {business.name}
                      </div>

                      <div className="text-sm text-gray-500">
                        {business.location}
                      </div>

                    </div>

                  </div>

                </td>

                <td className="p-4">
                  {business.category.name}
                </td>

                <td className="p-4">
                  {business.city ?? "-"}
                </td>

                <td className="p-4">
                  ⭐ {business.rating.toFixed(1)}
                </td>

                <td className="p-4">

                  <div className="flex gap-2">

                    {business.featured && (
                      <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">
                        Featured
                      </span>
                    )}

                    {business.verified && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                        Verified
                      </span>
                    )}

                  </div>

                </td>

                <td className="p-4">

                  <div className="flex justify-end gap-3">

                    <Link
                      href={`/admin/businesses/${business.id}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>

                    <DeleteButton
                      id={business.id}
                      action={deleteBusiness}
                    />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}