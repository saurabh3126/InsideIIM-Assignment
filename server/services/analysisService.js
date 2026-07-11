const { getCompanyProfile } = require("./companyService");
const { getFinancialData } = require("./financialService");

const analyzeCompany = async (companyName) => {
  // Fetch company profile
  const company = await getCompanyProfile(companyName);

  // Fetch financial data using ticker
  const financial = await getFinancialData(company.ticker);

  return {
    company: {
      name: company.name,
      ticker: company.ticker,
      country: company.country,
      exchange: company.exchange,
      industry: company.finnhubIndustry,
      marketCap: company.marketCapitalization,
      website: company.weburl,
      logo: company.logo,
    },

    financial,

    news: {
      sentiment: "Positive",
      summary: "News integration coming next.",
    },

    recommendation: {
      decision: "Pending",
      confidence: null,
      reasoning: "AI analysis will be added after news integration.",
    },
  };
};

module.exports = {
  analyzeCompany,
};