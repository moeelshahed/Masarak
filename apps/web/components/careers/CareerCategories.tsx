import { categories } from "@/constants/categories";

export default function CareerCategories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold">
          Browse by Category
        </h2>

        <p className="mt-4 text-gray-600">
          Explore the most popular career fields.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">
              {category.icon}
            </div>

            <h3 className="text-xl font-bold">
              {category.title}
            </h3>

            <p className="mt-2 text-gray-500">
              {category.careers} Career Paths
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}