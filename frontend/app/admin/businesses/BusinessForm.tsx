"use client";
import ImageUpload from "@/components/admin/ImageUpload";

interface BusinessFormProps {
  business?: any;
  categories: any[];
  action: (formData: FormData) => Promise<void>;
}

export default function BusinessForm({
  business,
  categories,
  action,
}: BusinessFormProps) {
  return (
    <form
      action={action}
      className="space-y-6 bg-white rounded-2xl shadow p-8"
    >
      {/* FORM FIELDS GO HERE */}
      
          <div className="grid md:grid-cols-2 gap-6">

          <input
            name="name"
            defaultValue={business?.name ?? ""}
            placeholder="Business Name"
            required
            className="border rounded-xl p-3"
          />

          <select
            name="categoryId"
            defaultValue={business?.categoryId}
            required
            className="border rounded-xl p-3"
          >
            <option value="">
              Select Category
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}

          </select>

          <input
            name="location"
            defaultValue={business?.location ?? ""}
            placeholder="Location"
            required
            className="border rounded-xl p-3"
          />

          <input
            name="address"
            defaultValue={business?.address ?? ""}
            placeholder="Address"
            className="border rounded-xl p-3"
          />

          <input
            name="city"
            defaultValue={business?.city ?? ""}
            placeholder="City"
            className="border rounded-xl p-3"
          />

          <input
            name="area"
            defaultValue={business?.area ?? ""}
            placeholder="Area"
            className="border rounded-xl p-3"
          />

          <input
            name="phone"
            defaultValue={business?.phone ?? ""}
            placeholder="Phone"
            className="border rounded-xl p-3"
          />

          <input
            name="whatsapp"
            defaultValue={business?.whatsapp ?? ""}
            placeholder="WhatsApp"
            className="border rounded-xl p-3"
          />

          <input
            name="email"
            defaultValue={business?.email ?? ""}
            placeholder="Email"
            className="border rounded-xl p-3"
          />

          <input
            name="website"
            defaultValue={business?.website ?? ""}
            placeholder="Website"
            className="border rounded-xl p-3"
          />

          <input
            name="keywords"
            defaultValue={business?.keywords ?? ""}
            placeholder="Keywords"
            className="border rounded-xl p-3"
          />

          <input
            name="latitude"
            defaultValue={business?.latitude ?? ""}
            placeholder="Latitude"
            className="border rounded-xl p-3"
          />

          <input
            name="longitude"
            defaultValue={business?.longitude ?? ""}
            placeholder="Longitude"
            className="border rounded-xl p-3"
          />

        </div>
        
            <div className="grid md:grid-cols-2 gap-8">

  <ImageUpload
  label="Business Logo"
  name="image"
  defaultValue={business?.image}
/>

<ImageUpload
  label="Cover Image"
  name="cover"
  defaultValue={business?.cover}
/>

</div>
        
        <textarea
          name="description"
          defaultValue={business?.description ?? ""}
          rows={5}
          placeholder="Business Description"
          className="border rounded-xl p-3 w-full"
        />

        <div className="grid md:grid-cols-2 gap-6">

  <input
    name="ownerName"
    defaultValue={business?.ownerName ?? ""}
    placeholder="Owner Name"
    className="border rounded-xl p-3"
  />

  <input
    name="establishedYear"
    type="number"
    defaultValue={business?.establishedYear ?? ""}
    placeholder="Established Year"
    className="border rounded-xl p-3"
  />

  <input
    name="gstNumber"
    defaultValue={business?.gstNumber ?? ""}
    placeholder="GST Number"
    className="border rounded-xl p-3"
  />

  <input
    name="employees"
    defaultValue={business?.employees ?? ""}
    placeholder="Number of Employees"
    className="border rounded-xl p-3"
  />

  <select
    name="priceRange"
    defaultValue={business?.priceRange ?? ""}
    className="border rounded-xl p-3"
  >
    <option value="">Price Range</option>
    <option value="₹">₹ Budget</option>
    <option value="₹₹">₹₹ Standard</option>
    <option value="₹₹₹">₹₹₹ Premium</option>
    <option value="₹₹₹₹">₹₹₹₹ Luxury</option>
  </select>

  <input
    name="languages"
    defaultValue={business?.languages ?? ""}
    placeholder="Languages Spoken"
    className="border rounded-xl p-3"
  />

</div>

        <div className="flex gap-8">
            
          <label className="flex items-center gap-2">

        <input type="checkbox" name="featured" defaultChecked={business?.featured}/>
            
            Featured
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" name="verified" defaultChecked={business?.verified}/>
            Verified
          </label>

        </div>

        <div className="flex flex-wrap gap-8 mt-4">

  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name="parking"
      defaultChecked={business?.parking}
    />
    Parking Available
  </label>

  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name="homeDelivery"
      defaultChecked={business?.homeDelivery}
    />
    Home Delivery
  </label>

  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name="wheelchairAccess"
      defaultChecked={business?.wheelchairAccess}
    />
    Wheelchair Access
  </label>

</div>
<hr className="my-8" />

<h2 className="text-2xl font-bold">
Working Hours
</h2>

<div className="grid md:grid-cols-2 gap-6 mt-6">

  <input
    name="mondayHours"
    defaultValue={business?.mondayHours ?? ""}
    placeholder="Monday (9 AM - 6 PM)"
    className="border rounded-xl p-3"
  />

  <input
    name="tuesdayHours"
    defaultValue={business?.tuesdayHours ?? ""}
    placeholder="Tuesday"
    className="border rounded-xl p-3"
  />

  <input
    name="wednesdayHours"
    defaultValue={business?.wednesdayHours ?? ""}
    placeholder="Wednesday"
    className="border rounded-xl p-3"
  />

  <input
    name="thursdayHours"
    defaultValue={business?.thursdayHours ?? ""}
    placeholder="Thursday"
    className="border rounded-xl p-3"
  />

  <input
    name="fridayHours"
    defaultValue={business?.fridayHours ?? ""}
    placeholder="Friday"
    className="border rounded-xl p-3"
  />

  <input
    name="saturdayHours"
    defaultValue={business?.saturdayHours ?? ""}
    placeholder="Saturday"
    className="border rounded-xl p-3"
  />

  <input
    name="sundayHours"
    defaultValue={business?.sundayHours ?? ""}
    placeholder="Sunday"
    className="border rounded-xl p-3"
  />

</div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
        >
          {business ? "Update Business" : "Save Business"}
        </button>
    </form>
  );
}