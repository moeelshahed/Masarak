export default function ActivityCard() {
  const activities = [
    {
      title: "Completed HTML Basics",
      time: "2 hours ago",
      icon: "✅",
    },
    {
      title: "Finished CSS Flexbox",
      time: "Yesterday",
      icon: "🎨",
    },
    {
      title: "AI Career Test Completed",
      time: "2 days ago",
      icon: "🤖",
    },
    {
      title: "Resume Updated",
      time: "Last week",
      icon: "📄",
    },
  ];

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-xl">
      <h2 className="text-2xl font-bold text-slate-900">
        Recent Activity
      </h2>

      <div className="mt-8 space-y-6">
        {activities.map((activity) => (
          <div
            key={activity.title}
            className="flex items-start gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              {activity.icon}
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                {activity.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}