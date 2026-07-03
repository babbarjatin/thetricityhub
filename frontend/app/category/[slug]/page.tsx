import { notFound } from "next/navigation";
import { getBusinessesByCategory, getCategory } from "@/lib/business";
import BusinessCard from "@/components/business/BusinessCard";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  const businesses = await getBusinessesByCategory(slug);
  console.log(JSON.stringify(businesses, null, 2));

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">{category.name}</h1>

        <p className="mt-2 text-gray-600">
          {businesses.length} Businesses Found
        </p>
      </div>

      {businesses.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          No businesses found in this category.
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
