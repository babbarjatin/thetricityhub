"use client";

import { useEffect, useState } from "react";
import { Search, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDebounce } from "use-debounce";

interface Business {
  id: number;
  name: string;
  location: string;
  image: string | null;

  category: {
    name: string;
  };
}

export default function SmartSearch() {
  const router = useRouter();

  const [keyword, setKeyword] = useState("");

  const [debounced] = useDebounce(keyword, 300);

  const [results, setResults] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function search() {
      if (debounced.length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);

      const res = await fetch(
        `/api/search?q=${encodeURIComponent(debounced)}`
      );

      const data = await res.json();

      setResults(data);

      setLoading(false);
    }

    search();
  }, [debounced]);

  function submit(e: React.FormEvent) {
    e.preventDefault();

    if (!keyword.trim()) return;

    router.push(`/search?q=${keyword}`);
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto">

      <form
        onSubmit={submit}
        className="flex bg-white rounded-xl shadow-lg overflow-hidden"
      >

        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search businesses, restaurants, hotels..."
          className="flex-1 px-6 py-4 outline-none text-black"
        />

        <button
          className="bg-blue-600 text-white px-6"
        >
          <Search size={22} />
        </button>

      </form>

      {loading && (
        <div className="absolute mt-2 bg-white shadow rounded-xl p-4 w-full">
          Searching...
        </div>
      )}

      {!loading && results.length > 0 && (

        <div className="absolute z-50 mt-2 bg-white rounded-xl shadow-xl w-full overflow-hidden">

          {results.map((business) => (

            <button
              key={business.id}
              onClick={() =>
                router.push(`/business/${business.id}`)
              }
              className="flex items-center gap-4 w-full px-5 py-4 hover:bg-gray-100 text-left"
            >

              <img
                src={business.image || "/business/default.jpg"}
                className="w-14 h-14 rounded-lg object-cover"
              />

              <div>

                <div className="font-semibold text-black">
                  {business.name}
                </div>

                <div className="text-sm text-blue-600">
                  {business.category.name}
                </div>

                <div className="flex items-center gap-1 text-sm text-gray-500">

                  <MapPin size={14} />

                  {business.location}

                </div>

              </div>

            </button>

          ))}

        </div>

      )}

    </div>
  );
}