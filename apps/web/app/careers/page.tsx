import CareerHero from "@/components/careers/CareerHero";
import CareerCategories from "@/components/careers/CareerCategories";
import CareerGrid from "@/components/careers/CareerGrid";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <CareerHero />

      <CareerCategories />

      <CareerGrid />
    </main>
  );
}