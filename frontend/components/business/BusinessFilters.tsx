import { getCategories, getLocations } from "@/lib/business";

interface Props {
  search?: string;
  category?: string;
  location?: string;
  sort?: string;
}

export default async function BusinessFilters({
  search,
  category,
  location,
  sort,
}: Props) {
  const categories = await getCategories();
  const locations = await getLocations();

  return (
    <form
      action="/businesses"
      method="GET"
      className="mb-10 rounded-2xl bg-white p-6 shadow-md"
    >
      <div className="grid gap-4 md:grid-cols-4">
        <input
          type="text"
          name="search"
          defaultValue={search}
          placeholder="🔍 Search businesses..."
          className="rounded-xl border px-4 py-3"
        />

        <select
          name="category"
          defaultValue={category}
          className="rounded-xl border px-4 py-3"
        >
          <option value="">All Categories</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          name="location"
          defaultValue={location}
          className="rounded-xl border px-4 py-3"
        >
          <option value="">All Locations</option>

          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          name="sort"
          defaultValue={sort}
          className="rounded-xl border px-4 py-3"
        >
          <option value="rating">Highest Rating</option>
          <option value="newest">Newest</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>
    </form>
  );
}
