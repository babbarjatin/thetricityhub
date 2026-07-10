
import SmartSearch from "@/components/search/SmartSearch";
export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="text-5xl font-bold">Everything Local.</h1>

        <h2 className="mt-3 text-5xl font-bold text-orange-400">One Search.</h2>

        <p className="mt-8 text-xl text-blue-100">
          Find trusted businesses, restaurants, hospitals, furniture stores,
          hotels, real estate and more across the Tricity.
        </p>

        <div className="mt-10">
         <SmartSearch />
        </div>
      </div>
    </section>
  );
}
