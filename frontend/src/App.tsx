
import KobalteTest from "./components/shared/KobalteTest";

function App() {
  return (
    <main class="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4">
      <h1 class="text-5xl font-bold tracking-tight">
        DataPilot
      </h1>

      <p class="mt-4 text-slate-400 text-lg text-center">
        Intelligent Data Exploration & Machine Learning
      </p>

      <div class="mt-8 rounded-xl border border-slate-700 bg-slate-900 px-6 py-5">
        <p class="text-emerald-400 font-medium">
          Frontend initialized successfully!
        </p>

        <p class="mt-2 text-sm text-slate-400">
          SolidJS 2 + TypeScript + Tailwind CSS 4
        </p>
      </div>

      <div class="mt-8">
        <KobalteTest />
      </div>
    </main>
  );
}

export default App;
