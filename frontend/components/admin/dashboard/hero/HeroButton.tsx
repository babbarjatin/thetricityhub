import { Plus } from "lucide-react";

export default function HeroButton() {
  return (
    <button
      className="
      group
      inline-flex
      items-center
      gap-3
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      to-indigo-600
      px-8
      py-4
      text-white
      font-semibold
      shadow-xl
      transition-all
      duration-300
      hover:-translate-y-1
      hover:scale-105
      hover:shadow-blue-500/40
      "
    >
      <Plus
        size={20}
        className="transition-transform duration-300 group-hover:rotate-90"
      />

      New Business
    </button>
  );
}