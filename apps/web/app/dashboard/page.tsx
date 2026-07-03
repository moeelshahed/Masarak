import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import ActivityCard from "@/components/dashboard/ActivityCard";

export default function DashboardPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background Blobs */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>

      <div className="absolute right-0 top-64 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-3xl"></div>

      <div className="absolute bottom-0 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <WelcomeCard />

        <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Active Courses"
            value="4"
            icon="📚"
          />

          <StatsCard
            title="Daily Streak"
            value="12 Days"
            icon="🔥"
          />

          <StatsCard
            title="XP Points"
            value="1,250"
            icon="🏆"
          />

          <StatsCard
            title="AI Mentor"
            value="Ready"
            icon="🤖"
          />
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContinueLearning />
          </div>

          <ActivityCard />
        </section>
      </div>
    </main>
  );
}