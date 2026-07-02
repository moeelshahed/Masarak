type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "rounded-full px-6 py-3 font-semibold transition duration-200";

  const variants = {
    primary:
      "bg-amber-500 text-white hover:bg-amber-600",

    secondary:
      "border border-slate-300 text-slate-800 hover:bg-slate-100",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}