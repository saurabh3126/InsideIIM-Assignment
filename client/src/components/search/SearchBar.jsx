import { useState } from "react";
import { analyzeCompany } from "../../services/api";

function SearchBar({ setAnalysis }) {
  const [company, setCompany] = useState("");

  const handleResearch = async () => {
    if (!company.trim()) {
      alert("Please enter a company name.");
      return;
    }

    try {
      const response = await analyzeCompany(company);

      console.log("========== SUCCESS ==========");
      console.log(response);
      console.log("=============================");

      setAnalysis(response.data);
    } catch (error) {
      console.log("========== ERROR ==========");
      console.log("Full Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
      } else if (error.request) {
        console.log("No response received from server.");
        console.log(error.request);
      } else {
        console.log("Request Error:", error.message);
      }

      console.log("===========================");
    }
  };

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
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-cyan-500"
        />

        <button
          onClick={handleResearch}
          className="rounded-lg bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
        >
          Start Research
        </button>
      </div>
    </section>
  );
}

export default SearchBar;