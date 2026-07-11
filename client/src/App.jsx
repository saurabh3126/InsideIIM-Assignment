import { useState } from "react";

import Header from "./components/layout/Header";
import SearchBar from "./components/search/SearchBar";
import ResearchProgress from "./components/progress/ResearchProgress";
import CompanyCard from "./components/dashboard/CompanyCard";

function App() {
  const [analysis, setAnalysis] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <SearchBar setAnalysis={setAnalysis} />

      <ResearchProgress />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {!analysis ? (
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-center text-slate-400">
            Search for a company to view the analysis.
          </div>
        ) : (
          <CompanyCard company={analysis.company} />
        )}
      </div>
    </div>
  );
}

export default App;