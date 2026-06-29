import Header from "@/components/layout/Header";
import Hero from "@/components/Home/Hero";
import Categories from "@/components/Home/Categories";
import FeaturedBusinesses from "@/components/Home/FeaturedBusinesses";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <FeaturedBusinesses />
    </>
  );
}