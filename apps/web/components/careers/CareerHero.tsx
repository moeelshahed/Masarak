export default function CareerHero() {
  return (
    <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">

        <span className="rounded-full bg-white/10 px-5 py-2 text-sm">
          🚀 500+ Career Paths
        </span>

        <h1 className="mt-8 text-6xl font-bold leading-tight">
          Find Your Dream Career
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl text-gray-300">
          Explore the world's fastest-growing careers, discover learning
          roadmaps, salaries, required skills and free courses powered by AI.
        </p>

        <div className="mx-auto mt-12 flex max-w-2xl rounded-2xl bg-white p-2 shadow-2xl">

          <input
            className="flex-1 rounded-xl px-6 py-4 text-black outline-none"
            placeholder="Search AI Engineer, Cybersecurity, Data Science..."
          />

          <button className="rounded-xl bg-black px-8 font-semibold text-white hover:bg-gray-800">
            Search
          </button>

        </div>

      </div>
    </section>
  );
}