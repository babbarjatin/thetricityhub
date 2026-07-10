
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import AnalyticsCard from "@/components/owner/AnalyticsCard";

import {
  Eye,
  Phone,
  MessageCircle,
  Globe,
  MapPin,
}  from "lucide-react";



export default async function OwnerBusinessesPage() {
  const session = await auth();
  console.log("SESSION USER:", session?.user);

  if (!session) {
    redirect("/login");
  }

  const businesses = await prisma.business.findMany({
    where: {
      ownerId: session.user.id,
    },
    include: {
      category: true,
      analytics: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  console.log(JSON.stringify(businesses, null, 2));
  return (
    <div>

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            My Businesses
          </h1>

          <p className="text-slate-500">
            Businesses assigned to your account
          </p>
        </div>

      </div>

      {businesses.length === 0 ? (

        <div className="bg-white rounded-2xl p-12 text-center shadow">

          <h2 className="text-2xl font-semibold">
            No Businesses Yet
          </h2>

          <p className="text-slate-500 mt-2">
            Your account isn't connected to any business.
          </p>

        </div>
        
      ) : (

        

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {businesses.map((business) => (

            <div
              key={business.id}
              className="bg-white rounded-2xl shadow overflow-hidden"
            >

              <img
                src={
                  business.cover ??
                  "/business/default-cover.jpg"
                }
                className="w-full h-44 object-cover"
              />

              <div className="p-5">

                <h2 className="text-xl font-bold">
                  {business.name}
                </h2>

                <p className="text-slate-500 mt-1">
                  {business.category.name}
                </p>

                <Link
                  href={`/owner/businesses/${business.id}/edit`}
                  className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                  Edit Business
                </Link>
              


<div className="border-t mt-8 pt-6">

  <div className="grid
    gap-5
    [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">

    <AnalyticsCard
      title="Views"
      value={business.analytics?.profileViews ?? 0}
      icon={Eye}
      color="blue"
    />

    <AnalyticsCard
      title="Calls"
      value={business.analytics?.phoneClicks ?? 0}
      icon={Phone}
      color="green"
    />

    <AnalyticsCard
      title="WhatsApp"
      value={business.analytics?.whatsappClicks ?? 0}
      icon={MessageCircle}
      color="emerald"
    />

    <AnalyticsCard
      title="Website"
      value={business.analytics?.websiteClicks ?? 0}
      icon={Globe}
      color="yellow"
    />

    <AnalyticsCard
      title="Directions"
      value={business.analytics?.directionClicks ?? 0}
      icon={MapPin}
      color="red"
    />

  </div>

</div>





              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

