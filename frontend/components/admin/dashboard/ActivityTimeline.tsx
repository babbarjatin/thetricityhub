
import Card from "@/components/ui/Card";

interface Props {
  activities: any[];
}

export default function ActivityTimeline({
  activities,
}: Props) {
  return (
    <Card accent="purple">

      <h2 className="text-xl font-bold mb-6">
        ⚡ Platform Activity
      </h2>

      <div className="space-y-5 max-h-[500px] overflow-y-auto">

        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex gap-4 items-start"
          >
            <div
              className={`${activity.color} w-10 h-10 rounded-full flex items-center justify-center text-white shadow`}
            >
              {activity.icon}
            </div>

            <div className="flex-1">

              <h3 className="font-semibold">
                {activity.title}
              </h3>

              <p className="text-sm text-slate-500">
                {activity.description}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                {activity.createdAt.toLocaleString()}
              </p>

            </div>

          </div>
        ))}

      </div>

    </Card>
  );
}

