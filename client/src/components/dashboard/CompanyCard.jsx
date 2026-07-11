function CompanyCard({ company }) {
  if (!company) return null;

  return (
    <div className="mx-auto mt-8 max-w-5xl rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <div className="flex items-center gap-4">
        {company.logo && (
          <img
            src={company.logo}
            alt={company.name}
            className="h-16 w-16 rounded-lg bg-white p-2"
          />
        )}

        <div>
          <h2 className="text-2xl font-bold text-white">
            {company.name}
          </h2>

          <p className="text-slate-400">
            {company.ticker}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">Industry</p>
          <p className="text-white">{company.industry}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Exchange</p>
          <p className="text-white">{company.exchange}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Country</p>
          <p className="text-white">{company.country}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Market Cap</p>
          <p className="text-white">
            ${company.marketCap} B
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-sm text-slate-400">Website</p>

          <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline"
          >
            {company.website}
          </a>
        </div>
      </div>
    </div>
  );
}

export default CompanyCard;