
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

interface Props {
owners: any[];
}

export default function RecentOwners({ owners }: Props) {
  return (
    <Card>
      <h2 className="text-xl font-bold mb-6">
        👤 Recent Owners
      </h2>

      <div className="space-y-4">
        {owners.map((owner) => (
          <div
            key={owner.id}
            className="flex items-center justify-between border-b pb-4 last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold">
                {owner.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="font-semibold">
                  {owner.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {owner.email}
                </p>
              </div>
            </div>

            <Badge>
              {owner.businesses.length} Businesses
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}