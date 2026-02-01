import axios from "axios";

const API_KEY = "YOUR_EXCHANGERATE_API_KEY";
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest`;

export const convertCurrency = async (from, to) => {
  try {
    const response = await axios.get(`${BASE_URL}/${from}`);
    const rate = response.data.conversion_rates[to];
    return rate || null;
  } catch (error) {
    console.error("Currency API error:", error);
    return null;
  }
};
