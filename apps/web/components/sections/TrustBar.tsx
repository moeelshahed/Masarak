const items = [
  {
    icon: "🤖",
    title: "AI Career Guidance",
  },
  {
    icon: "📄",
    title: "CV Builder",
  },
  {
    icon: "🎤",
    title: "Interview Simulator",
  },
  {
    icon: "📚",
    title: "Learning Roadmaps",
  },
];

export default function TrustBar() {
  return (
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-10 px-6 py-8">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3"
          >
            <span className="text-2xl">
              {item.icon}
            </span>

            <span className="font-semibold text-slate-700">
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}