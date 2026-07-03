"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

import { businesses } from "@/data/businesses";
import { categories } from "@/data/categories";

export default function SearchBar() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [location, setLocation] = useState("");

  const filteredBusinesses = businesses.filter((business) =>
    business.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search) params.append("q", search);
    if (selectedCategory) params.append("category", selectedCategory);
    if (location) params.append("location", location);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white p-4 shadow-xl">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {/* Search Input */}
        <div className="relative md:col-span-2">
          <input
            type="text"
            placeholder="Search businesses, products or services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {search.length > 0 && (
            <div className="absolute top-full right-0 left-0 z-50 mt-2 max-h-72 overflow-y-auto rounded-xl border bg-white shadow-xl">
              {filteredBusinesses.length > 0 && (
                <>
                  <div className="bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-500">
                    Businesses
                  </div>

                  {filteredBusinesses.map((business) => (
                    <div
                      key={business.id}
                      onClick={() => {
                        setSearch(business.name);
                        router.push(`/business/${business.id}`);
                      }}
                      className="cursor-pointer px-4 py-3 text-gray-800 hover:bg-gray-100"
                    >
                      🏢 {business.name}
                    </div>
                  ))}
                </>
              )}

              {filteredCategories.length > 0 && (
                <>
                  <div className="bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-500">
                    Categories
                  </div>

                  {filteredCategories.map((category) => (
                    <div
                      key={category.id}
                      onClick={() => setSearch(category.title)}
                      className="cursor-pointer px-4 py-3 text-gray-800 hover:bg-gray-100"
                    >
                      📂 {category.title}
                    </div>
                  ))}
                </>
              )}

              {filteredBusinesses.length === 0 &&
                filteredCategories.length === 0 && (
                  <div className="px-4 py-3 text-gray-500">
                    No results found.
                  </div>
                )}
            </div>
          )}
        </div>

        {/* Category */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-lg border bg-white px-4 py-3 text-gray-900"
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category.id} value={category.title}>
              {category.title}
            </option>
          ))}
        </select>

        {/* Location */}
        <div className="flex gap-2">
          <div className="flex flex-1 items-center rounded-lg border px-3">
            <FaMapMarkerAlt className="mr-2 text-red-500" />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-white py-3 text-gray-900 outline-none"
            />
          </div>

          <button
            onClick={handleSearch}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 text-white hover:bg-blue-700"
          >
            <FaSearch />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
