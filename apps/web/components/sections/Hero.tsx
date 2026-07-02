import Button from "@/components/ui/Button";
import { site } from "@/constants/site";

export default function Hero() {
  return (
    <section className="animate-fade-up mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 py-20">
      <div className="grid w-full items-center gap-16 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-700">
            🚀 AI Career Platform
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-7xl">
            Find Your Path.
            <br />

            <span className="text-amber-500">
              Build Your Future.
            </span>

          </h1>

          <p className="mt-8 max-w-xl text-xl leading-8 text-gray-600">
            {site.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Button>
              Start Free
            </Button>

            <Button variant="secondary">
              Watch Demo
            </Button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex justify-center">

          <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  AI Career Assistant
                </p>

                <h3 className="text-lg font-bold text-slate-900">
                  Mohamed 👋
                </h3>

              </div>

              <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Online
              </div>

            </div>

            <div className="mt-8">

              <div className="flex items-center justify-between">

                <span className="text-sm text-gray-500">
                  CV Completion
                </span>

                <span className="font-bold">
                  82%
                </span>

              </div>

              <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-200">

                <div className="h-full w-[82%] rounded-full bg-amber-500"></div>

              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-gray-50 p-5">

              <p className="text-sm font-semibold text-gray-500">
                Career Goal
              </p>

              <p className="mt-2 font-bold text-slate-900">
                Frontend Developer
              </p>

            </div>

            <div className="mt-8">

              <p className="mb-4 text-sm font-semibold text-gray-500">
                Next Steps
              </p>

              <div className="space-y-3">

                <div className="flex items-center gap-3 rounded-xl bg-green-50 p-3">

                  <span>✅</span>

                  <span>
                    Finish React Basics
                  </span>

                </div>

                <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-3">

                  <span>📄</span>

                  <span>
                    Build your CV
                  </span>

                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-100 p-3">

                  <span>🎤</span>

                  <span>
                    Mock Interview
                  </span>

                </div>

              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-slate-900 p-5 text-white">

              <p className="text-sm text-gray-300">
                AI Recommendation
              </p>

              <p className="mt-2 font-medium">
                You're ready to start applying for Junior Frontend positions.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}