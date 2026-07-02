import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import ActivityCard from "@/components/dashboard/ActivityCard";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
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

          <div>
            <ActivityCard />
          </div>
        </section>
      </div>
    </main>
  );
}