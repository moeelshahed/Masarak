import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Logo />

        <nav className="hidden gap-8 font-medium text-slate-700 md:flex">
          <a href="#" className="hover:text-amber-500 transition">
            Features
          </a>

          <a href="#" className="hover:text-amber-500 transition">
            Roadmap
          </a>

          <a href="#" className="hover:text-amber-500 transition">
            AI
          </a>
        </nav>

        <Button>
          Start Free
        </Button>

      </div>
    </header>
  );
}