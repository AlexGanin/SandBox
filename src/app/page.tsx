import { TypePlayground } from "@/components/type-playground";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-6 text-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium uppercase tracking-wide text-cyan-700">
            Next.js / TypeScript
          </p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-zinc-950 sm:text-5xl">
                Sandbox
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-600">
                Место для коротких экспериментов, типовых паттернов и рабочих
                заметок по коду.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
              <span className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-medium text-zinc-700">
                App Router
              </span>
              <span className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-medium text-zinc-700">
                Tailwind
              </span>
              <span className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-medium text-zinc-700">
                pnpm
              </span>
            </div>
          </div>
        </header>

        <TypePlayground />
      </div>
    </main>
  );
}
