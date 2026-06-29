import SearchBar from "@/components/ui/SearchBar";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">

        <h1 className="text-5xl font-bold">
          Everything Local.
        </h1>

        <h2 className="text-5xl font-bold mt-3 text-orange-400">
          One Search.
        </h2>

        <p className="mt-8 text-xl text-blue-100">
          Find trusted businesses, restaurants, hospitals, furniture stores,
          hotels, real estate and more across the Tricity.
        </p>

        <div className="mt-10">
          <SearchBar />
        </div>

      </div>
    </section>
  );
}