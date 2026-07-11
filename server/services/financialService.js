const axios = require("axios");

const getFinancialData = async (symbol) => {
  const apiKey = process.env.FINNHUB_API_KEY;

  try {
    const response = await axios.get(
      "https://finnhub.io/api/v1/quote",
      {
        params: {
          symbol,
          token: apiKey,
        },
      }
    );

    return {
      currentPrice: response.data.c,
      high: response.data.h,
      low: response.data.l,
      open: response.data.o,
      previousClose: response.data.pc,
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getFinancialData,
};