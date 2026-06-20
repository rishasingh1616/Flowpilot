const activities = [
  {
    user: "Riya Sharma",
    action: "purchased Pro Plan",
    time: "2 min ago",
  },
  {
    user: "Aman Verma",
    action: "joined the platform",
    time: "10 min ago",
  },
  {
    user: "Priya Singh",
    action: "updated profile",
    time: "25 min ago",
  },
  {
    user: "Rahul Jain",
    action: "completed payment",
    time: "1 hour ago",
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl h-full">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          Recent Activity
        </h2>

        <button className="text-sm text-blue-400">
          View All
        </button>
      </div>

      <div className="space-y-5">

        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
          >

            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
              {activity.user.charAt(0)}
            </div>

            <div>
              <p className="font-medium">
                {activity.user}
              </p>

              <p className="text-slate-400 text-sm">
                {activity.action}
              </p>

              <p className="text-slate-500 text-xs mt-1">
                {activity.time}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default RecentActivity;