function SearchBar() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-12 text-center">

      <h2 className="text-3xl font-semibold text-white">
        Search Company
      </h2>

      <p className="mt-3 text-slate-400">
        Research any publicly listed company using our AI-powered
        investment research engine.
      </p>

      <div className="mt-8 flex gap-4">

        <input
          type="text"
          placeholder="Enter company name..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-cyan-500"
        />

        <button
          className="rounded-lg bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
        >
          Start Research
        </button>

      </div>

    </section>
  );
}

export default SearchBar;