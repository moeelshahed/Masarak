import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-5xl font-bold">
        Welcome to Masarak 🚀
      </h1>

      <div className="flex gap-4">
        <Button>Get Started</Button>
        <Button variant="secondary">
          Learn More
        </Button>
      </div>
    </main>
  );
}