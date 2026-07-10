import Link from "next/link";

import { searchBusinesses } from "@/lib/business";


interface Props {
  searchParams: Promise<{
    q?: string;

  }>;
}

export default async function SearchPage({
  searchParams,
}: Props) {
  const { q = "" } = await searchParams;

  const businesses = await searchBusinesses(q);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-2">
        Search Results
      </h1>

      <p className="text-gray-500 mb-8">
        {businesses.length} result(s) found for "<strong>{q}</strong>"
      </p>

      {businesses.length === 0 && (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-semibold">
            No businesses found
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching with another keyword.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {businesses.map((business) => (

          <Link
            key={business.id}
            href={`/business/${business.id}`}
            className="block bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
          >

            <img
              src={business.image || "/business/default.jpg"}
              alt={business.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">

              <div className="flex items-center justify-between">

                <h2 className="text-xl font-bold">
                  {business.name}
                </h2>

                {business.verified && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    Verified
                  </span>
                )}

              </div>

              <p className="text-blue-600 mt-2">
                {business.category.name}
              </p>

              <p className="text-gray-500 mt-2">
                📍 {business.location}
              </p>

              {business.description && (
                <p className="mt-4 text-gray-600 line-clamp-3">
                  {business.description}
                </p>
              )}

              <div className="flex justify-between items-center mt-6">

                <span className="font-semibold text-yellow-500">
                  ⭐ {business.rating.toFixed(1)}
                </span>

                <span className="text-sm text-gray-500">
                  {business.reviews} Reviews
                </span>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}

