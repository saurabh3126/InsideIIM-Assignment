const axios = require("axios");

const getCompanyProfile = async (company) => {
  const apiKey = process.env.FINNHUB_API_KEY;

  try {
    const searchResponse = await axios.get(
      "https://finnhub.io/api/v1/search",
      {
        params: {
          q: company,
          token: apiKey,
        },
      }
    );

    if (!searchResponse.data.result.length) {
      throw new Error("Company not found");
    }

    const symbol = searchResponse.data.result[0].symbol;

    const profileResponse = await axios.get(
      "https://finnhub.io/api/v1/stock/profile2",
      {
        params: {
          symbol,
          token: apiKey,
        },
      }
    );

    return profileResponse.data;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getCompanyProfile,
};