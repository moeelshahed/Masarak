const features = [
  {
    icon: "🤖",
    title: "AI Career Guidance",
    description:
      "Get personalized career recommendations powered by AI.",
  },
  {
    icon: "📄",
    title: "Professional CV Builder",
    description:
      "Create ATS-friendly resumes in minutes.",
  },
  {
    icon: "🎤",
    title: "Interview Simulator",
    description:
      "Practice real interview questions with AI feedback.",
  },
  {
    icon: "📚",
    title: "Learning Roadmaps",
    description:
      "Follow personalized learning paths to reach your goals.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Why Masarak?
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Everything you need to build your future in one place.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}