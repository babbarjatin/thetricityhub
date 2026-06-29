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
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="h-40 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">Business Image</span>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold">{name}</h3>

        <p className="text-blue-600 text-sm mt-1">
          {category}
        </p>

        <div className="flex items-center gap-2 mt-3 text-gray-600 text-sm">
          <FaMapMarkerAlt />
          {address}
        </div>

        <div className="flex items-center gap-2 mt-4">
          <FaStar className="text-yellow-500" />
          <span>{rating}</span>
        </div>

        <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          View Details
        </button>
      </div>
    </div>
  );
}