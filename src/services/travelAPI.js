import axios from "axios";

const API_KEY = "YOUR_RAPIDAPI_KEY";
const BASE_URL = "https://travel-advisor.p.rapidapi.com/locations/search";

export const searchDestinations = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { query, limit: "10" },
      headers: { "X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": "travel-advisor.p.rapidapi.com" },
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Travel API error:", error);
    return [];
  }
};
