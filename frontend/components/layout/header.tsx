import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div>
          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            <span className="text-gray-500">The</span>
            <span className="text-blue-600">TriCity</span>
            <span className="ml-2 rounded-md bg-red-600 px-2 py-1 text-xl text-white">
              HUB
            </span>
          </Link>

          <p className="mt-1 text-xs text-gray-800">
            Everything Local. One Search.
          </p>
        </div>

        {/* Navigation */}
        <nav className="hidden gap-8 font-medium text-gray-700 md:flex">
          <Link href="/" className="transition hover:text-blue-600">
            Home
          </Link>

          <Link href="/categories" className="transition hover:text-blue-600">
            Categories
          </Link>

          <Link href="/businesses" className="transition hover:text-blue-600">
            Businesses
          </Link>

          <Link href="/about" className="transition hover:text-blue-600">
            About
          </Link>

          <Link href="/contact" className="transition hover:text-blue-600">
            Contact
          </Link>
        </nav>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="rounded-lg border border-gray-300 px-4 py-2 transition hover:bg-gray-100">
            Login
          </button>

          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
            Add Business
          </button>
        </div>
      </div>
    </header>
  );
}
