import { notFound } from "next/navigation";

import CategoryForm from "@/components/admin/CategoryForm";
import { getCategory } from "@/lib/category";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditCategoryPage({
  params,
}: Props) {
  const { id } = await params;

  const category = await getCategory(Number(id));

  if (!category) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Edit Category
      </h1>

      <CategoryForm category={category} />
    </div>
  );
}