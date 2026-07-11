const { getCompanyProfile } = require("./companyService");

const analyzeCompany = async (companyName) => {
  // Fetch real company profile
  const profile = await getCompanyProfile(companyName);

  return {
    company: {
      name: profile.name,
      ticker: profile.ticker,
      country: profile.country,
      currency: profile.currency,
      exchange: profile.exchange,
      industry: profile.finnhubIndustry,
      ipo: profile.ipo,
      logo: profile.logo,
      marketCap: profile.marketCapitalization,
      website: profile.weburl,
    },

    // Mock data for now
    financial: {
      score: 91,
      summary: "Strong financial performance with healthy revenue growth.",
    },

    news: {
      sentiment: "Positive",
      summary: "Recent news coverage is largely positive.",
    },

    risk: {
      level: "Medium",
      summary: "Competition remains the primary business risk.",
    },

    recommendation: {
      decision: "BUY",
      confidence: 90,
      reasoning:
        "Strong fundamentals, positive news sentiment, and stable financial growth.",
    },
  };
};

module.exports = {
  analyzeCompany,
};