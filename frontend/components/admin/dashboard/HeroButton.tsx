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
      font-semibold
      text-white
      shadow-xl
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-blue-500/30
      hover:from-blue-500
      hover:to-indigo-500
      active:scale-95
      "
    >
      <Plus
        size={20}
        className="transition-transform group-hover:rotate-90"
      />

       New Business
    </button>
  );
}