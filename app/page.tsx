import { loadScenarios, toPublicScenario } from "@/lib/scenarios/load";

const difficultyLabel = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
} as const;

export default async function HomePage() {
  const scenarios = (await loadScenarios()).map(toPublicScenario);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-2xl font-medium tracking-tight text-slate-900">FDE Sim</h1>
        <p className="mt-2 text-slate-600">
          A mock customer interview. The real problem stays hidden until you ask.
        </p>
      </header>
      <ul className="flex flex-col gap-4">
        {scenarios.map((scenario) => (
          <li key={scenario.id}>
            <article className="rounded-xl border border-slate-200 bg-white px-5 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-sm text-slate-500">{scenario.company}</p>
                <p className="text-sm text-[#3d5a73]">{difficultyLabel[scenario.difficulty]}</p>
              </div>
              <h2 className="mt-2 text-lg font-medium text-slate-900">{scenario.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{scenario.personaRole}</p>
              <p className="mt-4 text-sm leading-6 text-slate-700">{scenario.statedProblem}</p>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
