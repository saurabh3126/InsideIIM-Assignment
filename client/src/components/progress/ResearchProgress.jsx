function ResearchProgress() {
  const steps = [
    "Company Analysis",
    "Financial Analysis",
    "News Analysis",
    "Risk Assessment",
    "Investment Decision",
  ];

  return (
    <section className="max-w-3xl mx-auto px-6 py-8">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="text-2xl font-semibold text-white">
          Research Progress
        </h2>

        <p className="mt-2 text-slate-400">
          The AI research workflow will appear here.
        </p>

        <div className="mt-6 space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3"
            >
              <div className="h-3 w-3 rounded-full bg-slate-600"></div>

              <span className="text-slate-300">
                {step}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ResearchProgress;