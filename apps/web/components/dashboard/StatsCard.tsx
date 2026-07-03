type StatsCardProps = {
  title: string;
  value: string;
  icon: string;
};

export default function StatsCard({
  title,
  value,
  icon,
}: StatsCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl">
      <div className="text-4xl">{icon}</div>

      <p className="mt-5 text-sm text-slate-300">
        {title}
      </p>

      <h3 className="mt-2 text-4xl font-bold text-white">
        {value}
      </h3>
    </div>
  );
}