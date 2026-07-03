import Header from "@/components/layout/Header";
import Hero from "@/components/Home/Hero";
import Categories from "@/components/Home/Categories";
import FeaturedBusinesses from "@/components/Home/FeaturedBusinesses";
import { getBusinesses } from "@/lib/business";

export default async function Home() {
  const businesses = await getBusinesses();

  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <FeaturedBusinesses businesses={businesses} />
    </>
  );
}
