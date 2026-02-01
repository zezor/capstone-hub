import axios from "axios";

const API_KEY = "YOUR_NEWSAPI_KEY";
const BASE_URL = "https://newsapi.org/v2/top-headlines";

export const getTopHeadlines = async (country = "us", category = "general") => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { country, category, apiKey: API_KEY },
    });
    return response.data.articles || [];
  } catch (error) {
    console.error("News API error:", error);
    return [];
  }
};
