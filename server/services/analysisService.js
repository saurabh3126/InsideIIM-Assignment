const analyzeCompany = async (companyName) => {
  return {
    company: {
      name: companyName,
      sector: "Technology",
      industry: "Consumer Electronics",
      description: "This is a dummy company description.",
      marketCap: "$3.2T",
    },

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