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
    <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* Search Input */}
        <div className="relative md:col-span-2">

          <input
            type="text"
            placeholder="Search businesses, products or services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          />

          {search.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border z-50 max-h-72 overflow-y-auto">

              {filteredBusinesses.length > 0 && (
                <>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-100">
                    Businesses
                  </div>

                  {filteredBusinesses.map((business) => (
                    <div
                      key={business.id}
                      onClick={() => {
  setSearch(business.name);
  router.push(`/business/${business.id}`);
}}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800"
                    >
                      🏢 {business.name}
                    </div>
                  ))}
                </>
              )}

              {filteredCategories.length > 0 && (
                <>
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-100">
                    Categories
                  </div>

                  {filteredCategories.map((category) => (
                    <div
                      key={category.id}
                      onClick={() => setSearch(category.title)}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800"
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
          className="border rounded-lg px-4 py-3 text-gray-900 bg-white"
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
          <div className="flex items-center border rounded-lg px-3 flex-1">
            <FaMapMarkerAlt className="text-red-500 mr-2" />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full py-3 text-gray-900 bg-white outline-none"
            />
          </div>

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg flex items-center gap-2"
          >
            <FaSearch />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}