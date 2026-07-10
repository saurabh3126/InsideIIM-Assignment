function Header() {
  return (
    <header className="w-full border-b border-slate-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">

        <h1 className="text-5xl font-bold tracking-tight text-white">
          AI Investment Research Agent
        </h1>

        <p className="mt-4 text-lg text-slate-300">
          Multi-Agent Investment Analysis using LangGraph & Gemini
        </p>

        <p className="mt-2 text-sm text-slate-500 max-w-2xl mx-auto">
          Analyze companies using AI-powered financial research,
          news intelligence, and risk assessment to generate
          transparent investment recommendations.
        </p>

      </div>
    </header>
  );
}

export default Header;