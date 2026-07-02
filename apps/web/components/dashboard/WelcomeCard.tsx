export default function WelcomeCard() {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-xl">
      <p className="text-sm uppercase tracking-widest text-blue-100">
        Welcome Back 👋
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Mohamed,
        <br />
        Ready to build your future?
      </h1>

      <p className="mt-4 max-w-xl text-blue-100">
        Continue learning, improve your skills, and stay on track toward your
        dream career.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <button className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:scale-105">
          Continue Learning
        </button>

        <button className="rounded-xl border border-white/30 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10">
          Explore AI Mentor
        </button>
      </div>
    </section>
  );
}