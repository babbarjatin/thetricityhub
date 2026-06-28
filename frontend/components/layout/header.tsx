export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div>
          <h1 className="text-2xl font-bold text-blue-700">
            TheTriCityHub
          </h1>
          <p className="text-xs text-gray-500">
            Everything Local. One Search.
          </p>
        </div>

        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#" className="hover:text-blue-600">
            Home
          </a>

          <a href="#" className="hover:text-blue-600">
            Categories
          </a>

          <a href="#" className="hover:text-blue-600">
            Businesses
          </a>

          <a href="#" className="hover:text-blue-600">
            About
          </a>

          <a href="#" className="hover:text-blue-600">
            Contact
          </a>
        </nav>

        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg border">
            Login
          </button>

          <button className="px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            Add Business
          </button>
        </div>

      </div>
    </header>
  );
}
