import Card from "@/components/ui/Card";
interface Props {
  businesses: any[];
}

export default function TopBusinesses({ businesses }: Props) {
  return (
    <Card accent="green">

      <h2 className="text-xl font-bold mb-6">
        🏆 Top Performing Businesses
      </h2>

      <div className="space-y-5">

        {businesses.map((business, index) => (
          <div
            key={business.id}
            className="flex items-center justify-between border rounded-xl p-4 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-4">

              <div className="text-2xl w-8 text-center">
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : index + 1}
              </div>

              <img
                src={
                  business.logo ||
                  business.image ||
                  "/business/default.jpg"
                }
                alt={business.name}
                className="w-14 h-14 rounded-xl object-cover"
              />

              <div>

                <h3 className="font-semibold">
                  {business.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {business.category.name}
                </p>

                <div className="flex gap-4 mt-2 text-xs text-gray-500">

                  <span>
                    👀 {business.analytics?.profileViews ?? 0}
                  </span>

                  <span>
                    📞 {business.analytics?.phoneClicks ?? 0}
                  </span>

                  <span>
                    💬 {business.analytics?.whatsappClicks ?? 0}
                  </span>

                </div>

              </div>

            </div>

            <div className="text-right">

              <div className="text-xl font-bold text-blue-600">
                {business.score.toLocaleString()}
              </div>

              <div className="text-xs text-gray-500">
                Performance Score
              </div>

            </div>

          </div>
        ))}

      </div>

    </Card>
  );
}

