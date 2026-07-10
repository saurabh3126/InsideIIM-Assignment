function Dashboard() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          Company Overview
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          Financial Analysis
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          News Analysis
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          Risk Analysis
        </div>

      </div>

      <div className="mt-6 rounded-xl border border-cyan-700 bg-slate-900 p-6">
        Committee Verdict
      </div>

    </section>
  );
}

export default Dashboard;