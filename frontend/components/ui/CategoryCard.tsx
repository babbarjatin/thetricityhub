import { IconType } from "react-icons";

interface CategoryCardProps {
  icon: IconType;
  title: string;
}

export default function CategoryCard({
  icon: Icon,
  title,
}: CategoryCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition cursor-pointer text-center border">
      <Icon className="text-5xl text-blue-600 mx-auto mb-4" />

      <h3 className="font-semibold text-lg">
        {title}
      </h3>
    </div>
  );
}