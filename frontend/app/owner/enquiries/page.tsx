
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function OwnerEnquiriesPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const businesses = await prisma.business.findMany({
    where: {
      ownerId: session.user.id,
    },
    include: {
      enquiries: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Customer Enquiries
      </h1>

      {businesses.map((business) => (

        <div
          key={business.id}
          className="mb-10"
        >

          <h2 className="text-xl font-semibold mb-5">
            {business.name}
          </h2>

          {business.enquiries.length === 0 ? (

            <div className="bg-white rounded-xl shadow p-6 text-gray-500">
              No enquiries yet.
            </div>

          ) : (

            <div className="space-y-4">

              {business.enquiries.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow p-6"
                >

                  <div className="flex justify-between">

                    <div>

                      <h3 className="font-bold text-lg">
                        {item.name}
                      </h3>

                      <p>📞 {item.phone}</p>

                      {item.email && (
                        <p>📧 {item.email}</p>
                      )}

                    </div>

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {item.status}
                    </span>

                  </div>

                  <p className="mt-4 text-gray-700">
                    {item.message}
                  </p>

                  <p className="text-sm text-gray-400 mt-4">
                    {item.createdAt.toLocaleString()}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      ))}

    </div>
  );
}

