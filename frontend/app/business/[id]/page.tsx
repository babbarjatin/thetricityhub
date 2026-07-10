import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ReviewForm from "@/components/business/ReviewForm";
import Reviews from "@/components/business/Reviews";
import { trackProfileView } from "@/lib/analytics";
import BusinessActionButton from "@/components/business/BusinessActionButton";
import EnquiryForm from "@/components/business/EnquiryForm";

import {
  getBusiness,
  getSimilarBusinesses,
} from "@/lib/business";


import GoogleMap from "@/components/business/GoogleMap";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BusinessPage({
  params,
}: Props) {
  const { id } = await params;

  const business = await getBusiness(Number(id));
  
  if (!business) {
    notFound();
  }
  await trackProfileView(business.id);
  
    const similarBusinesses = await getSimilarBusinesses(
  business!.categoryId,
  business!.id
);

  return (
    <div className="bg-slate-100 min-h-screen">

      {/* Cover Image */}

      <div className="relative h-[420px] rounded-3xl overflow-hidden">

  <img
    src={business.cover || business.image}
    alt={business.name}
    className="w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-black/50" />

  <div className="absolute bottom-10 left-10 text-white">

    <h1 className="text-5xl font-bold">
      {business.name}
    </h1>

    <p className="text-xl mt-2">
      {business.category.name}
    </p>

  </div>

</div>

      {/* Main Container */}

      <div className="max-w-7xl mx-auto px-6">

        {/* Business Hero */}

        <div className="bg-white rounded-2xl shadow-xl -mt-20 relative p-8">

          <div className="flex flex-col md:flex-row gap-8">

            {/* Logo */}

            <img
              src={business.logo || business.image || "/business/default.jpg"}
              alt={business.name}
              className="w-40 h-40 rounded-2xl object-cover border-4 border-white shadow-lg"
            />

            {/* Details */}

            <div className="flex-1">

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-4xl font-bold">
                  {business.name}
                </h1>

                {business.verified && (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    ✔ Verified
                  </span>
                )}

                {business.featured && (
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                    ⭐ Featured
                  </span>
                )}

              </div>

              <p className="text-blue-600 text-lg mt-2">
                {business.category.name}
              </p>

              <p className="text-gray-500 mt-2">
                📍 {business.location}
              </p>

              <div className="flex items-center gap-6 mt-6">

                <div className="text-yellow-500 font-bold text-xl">
                  ⭐ {business.rating.toFixed(1)}
                </div>

                <div className="text-gray-500">
                  {business.reviews} Reviews
                </div>

              </div>

            </div>

          </div>

          {/* Action Buttons */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

            {business.phone && (
              <BusinessActionButton businessId={business.id} type="phone" href={`tel:${business.phone}`} className="bg-blue-600 text-white text-center rounded-xl py-3 font-semibold hover:bg-blue-700" > 📞 Call </BusinessActionButton>
            )}

            {business.whatsapp && (
              <BusinessActionButton businessId={business.id} type="whatsapp" href={`https://wa.me/${business.whatsapp}`} className="bg-green-600 text-white text-center rounded-xl py-3 font-semibold hover:bg-green-700" > 💬 WhatsApp </BusinessActionButton>
            )}

            {business.website && (
              <BusinessActionButton businessId={business.id} type="website" href={business.website} className="bg-slate-800 text-white text-center rounded-xl py-3 font-semibold hover:bg-black" > 🌐 Website </BusinessActionButton>
            )}

            {business.ownerName && (
  <div>
    <strong>👤 Owner</strong>
    <p>{business.ownerName}</p>
  </div>
)}

{business.establishedYear && (
  <div>
    <strong>📅 Established</strong>
    <p>{business.establishedYear}</p>
  </div>
)}

{business.gstNumber && (
  <div>
    <strong>🧾 GST Number</strong>
    <p>{business.gstNumber}</p>
  </div>
)}

{business.employees && (
  <div>
    <strong>👥 Employees</strong>
    <p>{business.employees}</p>
  </div>
)}

{business.priceRange && (
  <div>
    <strong>💰 Price Range</strong>
    <p>{business.priceRange}</p>
  </div>
)}

{business.languages && (
  <div>
    <strong>🌍 Languages</strong>
    <p>{business.languages}</p>
  </div>
)}
    <div className="border-t pt-6 mt-6">

  <h3 className="font-bold text-lg mb-4">
    Amenities
  </h3>

  <div className="space-y-2">

    {business.parking && (
      <div>🚗 Parking Available</div>
    )}

    {business.homeDelivery && (
      <div>🚚 Home Delivery</div>
    )}

    {business.wheelchairAccess && (
      <div>♿ Wheelchair Accessible</div>
    )}

  </div>

</div>

            {/*business.googleMapLink && (
              <a
                href={business.googleMapLink}
                target="_blank"
                className="bg-red-600 text-white text-center rounded-xl py-3 font-semibold hover:bg-red-700"
              >
                📍 Directions
              </a>
            )*/}

          </div>

        </div>

        {/* About Section */}

<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

  {/* Left Column */}
  <div className="lg:col-span-2">

    <h2 className="text-3xl font-bold mb-4">
      About Business
    </h2>

    <p className="text-gray-700 leading-8">
      {business.description}
    </p>

  </div>
    
  {/* Right Column */}
  <div className="bg-white rounded-2xl shadow-lg p-6">

    <h3 className="text-2xl font-semibold mb-6">
      Business Info
    </h3>

    <div className="space-y-4">

      <div>
        <strong>📍 Address</strong>
        <p>{business.location}</p>
      </div>

      {business.phone && (
        <div>
          <strong>📞 Phone</strong>
          <p>{business.phone}</p>
        </div>
      )}

      {business.whatsapp && (
        <div>
          <strong>💬 WhatsApp</strong>
          <p>{business.whatsapp}</p>
        </div>
      )}

      {business.email && (
        <div>
          <strong>📧 Email</strong>
          <p>{business.email}</p>
        </div>
      )}

      {business.website && (
        <div className="flex flex-col gap-2"> <p className="text-sm text-gray-500"> 🌐 Website </p> <BusinessActionButton businessId={business.id} type="website" href={business.website} className="text-blue-600 hover:underline font-semibold text-left" > 🔗 Visit Website </BusinessActionButton> </div>

      )}
      <div>
           {/* GET DIRECTIONS GOES HERE */}
          <BusinessActionButton businessId={business.id} type="direction" href={ business.googleMapLink ? business.googleMapLink : `https://www.google.com/maps/dir/?api=1&destination=${business.latitude},${business.longitude}` } className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 font-semibold transition duration-200 shadow-md" > 🧭 Get Directions </BusinessActionButton>
        </div>

    </div>

  </div>

</div>
<EnquiryForm businessId={business.id} />
{/* Google Map */}

<div className="mt-16">

  <h2 className="text-3xl font-bold mb-6">
    📍 Location
  </h2>

  <GoogleMap
    latitude={business.latitude}
    longitude={business.longitude}
  />
<Reviews reviews={business.reviewsList} />

<ReviewForm businessId={business.id} />
</div>


{/* Similar Businesses */}

<div className="mt-20">

  <h2 className="text-3xl font-bold mb-8">
    Similar Businesses
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    {similarBusinesses.map((item) => (

      <Link
        key={item.id}
        href={`/business/${item.id}`}
        className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
      >

        <img
          src={item.image || "/business/default.jpg"}
          alt={item.name}
          className="w-full h-48 object-cover"
        />

        <div className="p-5">

          <h3 className="font-bold text-lg">
            {item.name}
          </h3>

          <p className="text-gray-500 mt-1">
            {item.location}
          </p>

          <div className="mt-3 text-yellow-500">
            ⭐ {item.rating.toFixed(1)}
          </div>

        </div>

      </Link>

    ))}

  </div>
    
</div>

      </div>

    </div>
  );
}
