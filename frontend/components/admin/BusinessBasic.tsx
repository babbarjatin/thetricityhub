interface Props {
  categories: {
    id: number;
    name: string;
  }[];
}

export default function BusinessBasic({ categories }: Props) {
  return (
    <div className="space-y-6 rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-semibold">Basic Information</h2>

      <div>
        <label className="font-medium">Business Name</label>

        <input
          name="name"
          required
          className="mt-2 w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="font-medium">Category</label>

        <select
          name="category"
          required
          className="mt-2 w-full rounded-lg border p-3"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="font-medium">Description</label>

        <textarea
          rows={5}
          name="description"
          className="mt-2 w-full rounded-lg border p-3"
        />
      </div>
    </div>
  );
}
