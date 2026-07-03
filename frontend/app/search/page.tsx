import { searchBusinesses } from "@/lib/business";
import BusinessCard from "@/components/business/BusinessCard";

interface Props {
  searchParams: Promise<{
    q?: string;
    category?: string;
    location?: string;
  }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;

  const query = params.q || "";
  const category = params.category || "";
  const location = params.location || "";

  const businesses = await searchBusinesses(query, category, location);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="mb-3 text-4xl font-bold">Search Results</h1>

      <p className="mb-8 text-gray-600">{businesses.length} Businesses Found</p>

      {businesses.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          No businesses found.
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      )}
    </main>
  );
}
