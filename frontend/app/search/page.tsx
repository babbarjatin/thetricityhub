"use client";

import { useSearchParams } from "next/navigation";

export default function SearchPage() {
  const searchParams = useSearchParams();

  const query = searchParams.get("q");
  const category = searchParams.get("category");
  const location = searchParams.get("location");

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-6">
        Search Results
      </h1>

      <div className="bg-gray-100 rounded-xl p-6 mb-8">

        <p>
          <strong>Search:</strong> {query || "All"}
        </p>

        <p>
          <strong>Category:</strong> {category || "All"}
        </p>

        <p>
          <strong>Location:</strong> {location || "All"}
        </p>

      </div>

    </div>
  );
}