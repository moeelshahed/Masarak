export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-lg font-bold text-white shadow-md">
        M
      </div>

      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Masarak
        </h1>

        <p className="text-xs text-gray-500">
          AI Career Platform
        </p>
      </div>
    </div>
  );
}
