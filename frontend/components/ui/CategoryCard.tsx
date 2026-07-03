import { IconType } from "react-icons";

interface CategoryCardProps {
  icon: IconType;
  title: string;
}

export default function CategoryCard({ icon: Icon, title }: CategoryCardProps) {
  return (
    <div className="cursor-pointer rounded-2xl border bg-white p-6 text-center shadow-md transition hover:shadow-xl">
      <Icon className="mx-auto mb-4 text-5xl text-blue-600" />

      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  );
}
