import Link from "next/link";

interface Props {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {currentPage > 1 && (
        <Link
          href={`/businesses?page=${currentPage - 1}`}
          className="rounded-lg border px-4 py-2 transition hover:bg-blue-600 hover:text-white"
        >
          Previous
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => (
        <Link
          key={i + 1}
          href={`/businesses?page=${i + 1}`}
          className={`rounded-lg border px-4 py-2 ${
            currentPage === i + 1
              ? "bg-blue-600 text-white"
              : "hover:bg-gray-100"
          }`}
        >
          {i + 1}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={`/businesses?page=${currentPage + 1}`}
          className="rounded-lg border px-4 py-2 transition hover:bg-blue-600 hover:text-white"
        >
          Next
        </Link>
      )}
    </div>
  );
}
