import axios from "axios";

const BASE_URL = "https://opentdb.com/api.php";

export const getQuizQuestions = async (amount = 10, category = "", difficulty = "") => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { amount, category, difficulty, type: "multiple" },
    });
    return response.data.results || [];
  } catch (error) {
    console.error("Quiz API error:", error);
    return [];
  }
};
