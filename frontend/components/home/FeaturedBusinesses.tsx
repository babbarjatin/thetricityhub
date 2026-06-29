import { businesses } from "@/data/businesses";
import BusinessCard from "@/components/ui/BusinessCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FeaturedBusinesses() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Featured Businesses"
          subtitle="Trusted local businesses in Tricity"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {businesses.map((business) => (
            <BusinessCard
              key={business.id}
              name={business.name}
              category={business.category}
              address={business.address}
              rating={business.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}