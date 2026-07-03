import { businesses } from "@/data/businesses";
import BusinessCard from "@/components/business/BusinessCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function TopRatedBusinesses() {
  const topRated = [...businesses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title="Top Rated Businesses"
          subtitle="Highly rated by customers"
        />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {topRated.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      </div>
    </section>
  );
}
