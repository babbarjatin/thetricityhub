"use client";

import { useParams } from "next/navigation";
import { businesses } from "@/data/businesses";

export default function BusinessPage() {
  const params = useParams();

  const business = businesses.find(
    (b) => b.id.toString() === params.id
  );

  if (!business) {
    return (
      <div className="max-w-7xl mx-auto p-10">
        <h1 className="text-3xl font-bold">
          Business not found
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-10">

      <h1 className="text-5xl font-bold">
        {business.name}
      </h1>

      <p className="mt-6 text-xl text-gray-600">
        Category: {business.category}
      </p>

      <p className="mt-2 text-lg text-gray-500">
        📍 {business.location}
      </p>

    </div>
  );
}