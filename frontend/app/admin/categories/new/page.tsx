import CategoryForm from "@/components/admin/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Create Category
      </h1>

      <CategoryForm />
    </div>
  );
}