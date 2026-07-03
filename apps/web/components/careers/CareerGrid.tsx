import { careers } from "@/constants/careers";
import CareerCard from "./CareerCard";

export default function CareerGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {careers.map((career) => (
          <CareerCard
            key={career.id}
            career={career}
          />
        ))}
      </div>
    </section>
  );
}