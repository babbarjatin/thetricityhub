import Image from "next/image";
import Link from "next/link";
import { Business, Category } from "@prisma/client";

import {
  FaPhone,
  FaWhatsapp,
  FaGlobe,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
} from "react-icons/fa";

type BusinessWithCategory = Business & {
  category: Category;
};

interface Props {
  business: BusinessWithCategory;
}

export default function BusinessHero({ business }: Props) {
  return (
    <section className="overflow-hidden rounded-3xl bg-white shadow-xl">
      {/* Cover Image */}
      <div className="relative h-80 w-full">
        <Image
          src={business.cover || "/business/default-cover.jpg"}
          alt={business.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="p-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Logo */}
          <div className="relative -mt-24 h-36 w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg">
            <Image
              src={
                business.logo || business.image || "/business/default-logo.jpg"
              }
              alt={business.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Business Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold">{business.name}</h1>

            <p className="mt-2 text-lg text-blue-600">
              {business.category.name}
            </p>

            <div className="mt-4 flex flex-wrap gap-6 text-gray-600">
              <span className="flex items-center gap-2">
                <FaStar className="text-yellow-500" />
                {business.rating}
              </span>

              <span>({business.reviews} Reviews)</span>

              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500" />
                {business.location}
              </span>

              <span className="flex items-center gap-2">
                <FaClock />
                {business.openNow ? (
                  <span className="font-semibold text-green-600">Open Now</span>
                ) : (
                  <span className="font-semibold text-red-600">Closed</span>
                )}
              </span>
            </div>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4">
              {business.phone && (
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                >
                  <FaPhone />
                  Call
                </a>
              )}

              {business.whatsapp && (
                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>
              )}

              {business.website && (
                <a
                  href={business.website}
                  target="_blank"
                  className="flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-white hover:bg-black"
                >
                  <FaGlobe />
                  Website
                </a>
              )}

              <Link
                href={`https://maps.google.com/?q=${business.location}`}
                target="_blank"
                className="flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-white hover:bg-red-600"
              >
                <FaMapMarkerAlt />
                Directions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
