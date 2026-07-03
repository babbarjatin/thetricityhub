export default function BusinessContact() {
  return (
    <div className="space-y-6 rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-semibold">Contact Information</h2>

      <input
        name="phone"
        placeholder="Phone"
        className="w-full rounded-lg border p-3"
      />

      <input
        name="whatsapp"
        placeholder="WhatsApp"
        className="w-full rounded-lg border p-3"
      />

      <input
        name="email"
        placeholder="Email"
        className="w-full rounded-lg border p-3"
      />

      <input
        name="website"
        placeholder="Website"
        className="w-full rounded-lg border p-3"
      />

      <input
        name="location"
        placeholder="Location"
        className="w-full rounded-lg border p-3"
      />
    </div>
  );
}
