import Card from "@/components/ui/Card";
interface Props {
  enquiries: any[];
}

export default function RecentEnquiries({
  enquiries,
}: Props) {
  return (
    <Card accent="blue">

      <h2 className="text-xl font-bold mb-6">
        Recent Enquiries
      </h2>

      <div className="space-y-4">

        {enquiries.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4"
          >
            <h3 className="font-semibold">
              {item.name}
            </h3>

            <p className="text-sm text-gray-500">
              {item.business.name}
            </p>

            <p className="text-sm mt-2">
              {item.message}
            </p>
          </div>
        ))}

      </div>

    </Card>
  );
}

