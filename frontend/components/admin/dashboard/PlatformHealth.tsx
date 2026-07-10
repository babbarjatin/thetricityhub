import Card from "@/components/ui/Card";
interface Props {
  health: {
    newEnquiries: number;
    businessesWithoutOwner: number;
    businessesWithoutLogo: number;
    businessesWithoutDescription: number;
    businessesWithoutMap: number;
    expiringSubscriptions: number;
  };
}

export default function PlatformHealth({ health }: Props) {
  const items = [
    {
      icon: "📨",
      title: "New Enquiries",
      value: health.newEnquiries,
      color: "text-blue-600",
    },
    {
      icon: "👤",
      title: "No Owner",
      value: health.businessesWithoutOwner,
      color: "text-red-600",
    },
    {
      icon: "🖼️",
      title: "Missing Logo",
      value: health.businessesWithoutLogo,
      color: "text-orange-600",
    },
    {
      icon: "📝",
      title: "Missing Description",
      value: health.businessesWithoutDescription,
      color: "text-purple-600",
    },
    {
      icon: "📍",
      title: "Missing Google Map",
      value: health.businessesWithoutMap,
      color: "text-green-600",
    },
    {
      icon: "💎",
      title: "Subscriptions Expiring",
      value: health.expiringSubscriptions,
      color: "text-pink-600",
    },
  ];

  return (
    <Card accent="red">

      <h2 className="text-xl font-bold mb-6">
        🎯 Platform Health
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        {items.map((item) => (
          <div
            key={item.title}
            className="border rounded-xl p-4 hover:bg-slate-50 transition"
          >
            <div className="flex justify-between items-center">

              <div>

                <div className="text-sm text-gray-500">
                  {item.title}
                </div>

                <div className={`text-2xl font-bold ${item.color}`}>
                  {item.value}
                </div>

              </div>

              <div className="text-3xl">
                {item.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

    </Card>
  );
}

