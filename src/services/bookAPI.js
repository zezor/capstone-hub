import axios from "axios";

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const searchBooks = async (query) => {
  try {
    const response = await axios.get(BASE_URL, { params: { q: query, maxResults: 20 } });
    return response.data.items || [];
  } catch (error) {
    console.error("Book API error:", error);
    return [];
  }
};
