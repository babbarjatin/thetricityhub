import BusinessForm from "@/components/admin/BusinessForm";
import { getCategories } from "@/lib/business";

export default async function AddBusinessPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Business</h1>

        <p className="text-gray-500">Create a new listing.</p>
      </div>

      <BusinessForm categories={categories} />
    </div>
  );
}
