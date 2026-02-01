import axios from "axios";

const BASE_URL = "https://wger.de/api/v2/exercise/";

export const getExercises = async (language = 2, limit = 20) => {
  try {
    const response = await axios.get(BASE_URL, { params: { language, limit } });
    return response.data.results || [];
  } catch (error) {
    console.error("Fitness API error:", error);
    return [];
  }
};
