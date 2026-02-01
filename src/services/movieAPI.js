import axios from "axios";

const API_KEY = "YOUR_OMDB_API_KEY";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { s: query, apikey: API_KEY },
    });
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie API error:", error);
    return [];
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { i: id, apikey: API_KEY },
    });
    return response.data;
  } catch (error) {
    console.error("Movie details API error:", error);
    return null;
  }
};
