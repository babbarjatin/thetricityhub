import Link from "next/link";
import Image from "next/image";

import { getBusinesses } from "@/lib/business";
import DeleteBusinessButton from "@/components/admin/DeleteBusinessButton";
export default async function AdminBusinessesPage() {
  const businesses = await getBusinesses();

  return (
    <div>
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Businesses</h1>

          <p className="mt-1 text-gray-500">Manage all business listings</p>
        </div>

        <Link
          href="/admin/businesses/new"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          + Add Business
        </Link>
      </div>

      {/* Table */}

      <div className="overflow-x-auto rounded-2xl bg-white shadow">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr className="text-left">
              <th className="p-4">Logo</th>

              <th className="p-4">Business</th>

              <th className="p-4">Category</th>

              <th className="p-4">Location</th>

              <th className="p-4">Rating</th>

              <th className="p-4">Status</th>

              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {businesses.map((business) => (
              <tr key={business.id} className="border-t hover:bg-slate-50">
                {/* Logo */}

                <td className="p-4">
                  <Image
                    src={business.image || "/business/default.jpg"}
                    alt={business.name}
                    width={60}
                    height={60}
                    className="rounded-lg object-cover"
                  />
                </td>

                {/* Name */}

                <td className="p-4">
                  <div className="font-semibold">{business.name}</div>

                  <div className="text-sm text-gray-500">
                    ID : {business.id}
                  </div>
                </td>

                {/* Category */}

                <td className="p-4">{business.category.name}</td>

                {/* Location */}

                <td className="p-4">{business.location}</td>

                {/* Rating */}

                <td className="p-4">⭐ {business.rating}</td>

                {/* Status */}

                <td className="p-4">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                    Active
                  </span>
                </td>

                {/* Actions */}

                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/business/${business.id}`}
                      className="rounded-lg bg-slate-200 px-3 py-2 hover:bg-slate-300"
                    >
                      View
                    </Link>

                    <Link
                      href={`/admin/businesses/${business.id}/edit`}
                      className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                    >
                      Edit
                    </Link>

                    <DeleteBusinessButton id={business.id} />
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
