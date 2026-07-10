interface Props {
tasks: {
pendingBusinesses: number;
pendingReviews: number;
pendingEnquiries: number;
expiringSubscriptions: number;
};
}

export default function PendingTasks({
tasks,
}: Props) {
return ( <div className="bg-white rounded-2xl shadow-lg p-6">


  <h2 className="text-xl font-bold mb-6">
    📋 Pending Tasks
  </h2>

  <div className="space-y-4">

    <div className="flex justify-between">
      <span>🏢 Businesses Awaiting Approval</span>
      <span className="font-bold text-red-600">
        {tasks.pendingBusinesses}
      </span>
    </div>

    <div className="flex justify-between">
      <span>⭐ Reviews Awaiting Approval</span>
      <span className="font-bold text-orange-600">
        {tasks.pendingReviews}
      </span>
    </div>

    <div className="flex justify-between">
      <span>📨 New Enquiries</span>
      <span className="font-bold text-blue-600">
        {tasks.pendingEnquiries}
      </span>
    </div>

    <div className="flex justify-between">
      <span>💎 Expiring Subscriptions</span>
      <span className="font-bold text-purple-600">
        {tasks.expiringSubscriptions}
      </span>
    </div>

  </div>

</div>


);
}
