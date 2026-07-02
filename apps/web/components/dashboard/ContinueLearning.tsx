export default function ContinueLearning() {
  return (
    <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Continue Learning
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            UI / UX Design
          </h2>

          <p className="mt-2 text-slate-500">
            Lesson 12 • Responsive Design
          </p>
        </div>

        <div className="hidden h-24 w-24 items-center justify-center rounded-2xl bg-blue-100 text-5xl md:flex">
          🎨
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-2 flex justify-between text-sm font-medium">
          <span>Progress</span>
          <span>72%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-700"></div>
        </div>
      </div>

      <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-blue-700">
        Continue →
      </button>
    </section>
  );
}