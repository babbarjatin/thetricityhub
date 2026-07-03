import { getFilteredBusinesses } from "@/lib/business";

import BusinessCard from "@/components/business/BusinessCard";
import BusinessFilters from "@/components/business/BusinessFilters";
import Pagination from "@/components/business/Pagination";

interface Props {
  searchParams: Promise<{
    search?: string;
    category?: string;
    location?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function BusinessesPage({ searchParams }: Props) {
  const params = await searchParams;

  const currentPage = Number(params.page || "1");

  const result = await getFilteredBusinesses({
    search: params.search,
    category: params.category,
    location: params.location,
    sort: params.sort,
    page: currentPage,
  });

  const businesses = result.businesses;

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">All Businesses</h1>

        <p className="mt-2 text-gray-600">{result.total} Businesses Found</p>
      </div>

      <BusinessFilters
        search={params.search}
        category={params.category}
        location={params.location}
        sort={params.sort}
      />

      {businesses.length === 0 ? (
        <div className="py-20 text-center text-xl text-gray-500">
          No businesses found.
        </div>
      ) : (
        <>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={result.totalPages}
          />
        </>
      )}
    </main>
  );
}
