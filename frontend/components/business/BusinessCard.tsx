import Link from "next/link";
import Image from "next/image";
import { Category, Business } from "@prisma/client";

type BusinessWithCategory = Business & {
  category: Category;
};

interface Props {
  business: BusinessWithCategory;
}
export default function BusinessCard({ business }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:shadow-2xl">
      <div className="relative h-56 w-full">
        <Image
          src={business.image || "/business/default.jpg"}
          alt={business.name}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-bold">{business.name}</h2>

        <p className="mt-2 text-blue-600">{business.category.name}</p>

        <p className="mt-2 text-gray-500">📍 {business.location}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold text-yellow-500">
            ⭐ {business.rating}
          </span>

          <span className="text-gray-500">({business.reviews} Reviews)</span>
        </div>

        <div className="mt-6">
          <Link
            href={`/business/${business.id}`}
            className="inline-block w-full rounded-xl bg-blue-600 py-3 text-center text-white transition hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
