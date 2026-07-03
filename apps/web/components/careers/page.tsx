import CareerGrid from "@/components/careers/CareerGrid";

export default function CareersPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      <div className="mb-14">

        <h1 className="text-5xl font-bold">
          Explore Careers
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-500">
          Choose your future career and let AI guide your complete learning journey.
        </p>

      </div>

      <CareerGrid />

    </main>
  );
}