import ImageUpload from "./ImageUpload";

export default function BusinessImages() {
  return (
    <div className="space-y-6 rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-semibold">Images</h2>

      <ImageUpload label="Business Logo" name="image" />

      <ImageUpload label="Cover Image" name="cover" />
    </div>
  );
}
