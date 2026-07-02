type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={
        variant === "primary"
          ? "px-6 py-3 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition"
          : "px-6 py-3 rounded-full border border-slate-800 text-slate-800 hover:bg-slate-100 transition"
      }
    >
      {children}
    </button>
  );
}