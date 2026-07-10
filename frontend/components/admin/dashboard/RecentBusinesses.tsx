
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

interface Props {
  businesses: any[];
}

export default function RecentBusinesses({
  businesses,
}: Props) {
  return (
    <Card>

      <h2 className="text-xl font-bold mb-6">
        🏢 Recently Added Businesses
      </h2>

      <div className="space-y-4">

        {businesses.map((business) => (
          <div
            key={business.id}
            className="flex items-center justify-between border-b pb-4 last:border-0"
          >
            <div>
              <h3 className="font-semibold">
                {business.name}
              </h3>

              <p className="text-sm text-slate-500">
                {business.category.name}
              </p>
            </div>

            <Badge
              color={
                business.subscription?.plan === "GOLD"
                  ? "bg-yellow-100 text-yellow-700"
                  : business.subscription?.plan === "PREMIUM"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-600"
              }
            >
              {business.subscription?.plan ?? "FREE"}
            </Badge>
          </div>
        ))}

      </div>

    </Card>
  );
}

