import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  href: string;
  children: ReactNode;
}

export default function LinkButton({
  href,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className="
      inline-flex
      items-center
      justify-center
      rounded-xl
      bg-blue-600
      px-5
      py-3
      text-white
      font-semibold
      shadow-md
      hover:bg-blue-700
      hover:scale-105
      transition-all
      duration-300
      "
    >
      {children}
    </Link>
  );
}