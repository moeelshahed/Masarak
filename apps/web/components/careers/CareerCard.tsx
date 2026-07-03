import { Career } from "@/types/career";

interface CareerCardProps {
  career: Career;
}

export default function CareerCard({ career }: CareerCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-4">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {career.category}
        </span>
      </div>

      <h3 className="mb-2 text-2xl font-bold">
        {career.title}
      </h3>

      <p className="mb-6 text-gray-600">
        {career.description}
      </p>

      <div className="space-y-2 text-sm text-gray-700">
        <p>
          <strong>Level:</strong> {career.level}
        </p>

        <p>
          <strong>Duration:</strong> {career.duration}
        </p>

        <p>
          <strong>Salary:</strong> {career.averageSalary}
        </p>

        <p>
          <strong>Demand:</strong> {career.demand}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {career.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs"
          >
            {skill}
          </span>
        ))}
      </div>

      <button className="mt-6 w-full rounded-xl bg-black py-3 text-white transition hover:bg-gray-800">
        Explore Career
      </button>
    </div>
  );
}