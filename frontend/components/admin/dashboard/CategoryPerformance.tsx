
import Card from "@/components/ui/Card";
interface Props {
  categories: any[];
}

export default function CategoryPerformance({
  categories,
}: Props) {
  return (
    <Card accent="orange">

      <h2 className="text-xl font-bold mb-6">
        📂 Category Performance
      </h2>

      <div className="space-y-4">

        {categories.map((category) => (

          <div
            key={category.id}
            className="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50 transition"
          >

            <span className="font-medium">
              {category.name}
            </span>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
              {category._count.businesses}
            </span>

          </div>

        ))}

      </div>

    </Card>
  );
}