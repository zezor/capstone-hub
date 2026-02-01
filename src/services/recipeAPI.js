import axios from "axios";

const APP_ID = "YOUR_EDAMAM_APP_ID";
const APP_KEY = "YOUR_EDAMAM_APP_KEY";
const BASE_URL = "https://api.edamam.com/search";

export const searchRecipes = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { q: query, app_id: APP_ID, app_key: APP_KEY, to: 20 },
    });
    return response.data.hits.map(hit => hit.recipe);
  } catch (error) {
    console.error("Recipe API error:", error);
    return [];
  }
};
