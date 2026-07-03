import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

interface BusinessCardProps {
  name: string;
  category: string;
  address: string;
  rating: number;
}

export default function BusinessCard({
  name,
  category,
  address,
  rating,
}: BusinessCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
      <div className="flex h-40 items-center justify-center bg-gray-200">
        <span className="text-gray-500">Business Image</span>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold">{name}</h3>

        <p className="mt-1 text-sm text-blue-600">{category}</p>

        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <FaMapMarkerAlt />
          {address}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <FaStar className="text-yellow-500" />
          <span>{rating}</span>
        </div>

        <button className="mt-5 w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
          View Details
        </button>
      </div>
    </div>
  );
}
