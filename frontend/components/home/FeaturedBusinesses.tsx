import BusinessCard from "@/components/business/BusinessCard";

interface Props {
  businesses: any[];
}

export default function FeaturedBusinesses({ businesses }: Props) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Featured Businesses
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      </div>
    </section>
  );
}
