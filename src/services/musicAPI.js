import axios from "axios";

const TOKEN = "YOUR_SPOTIFY_BEARER_TOKEN";
const BASE_URL = "https://api.spotify.com/v1/search";

export const searchTracks = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      params: { q: query, type: "track", limit: 20 },
    });
    return response.data.tracks.items || [];
  } catch (error) {
    console.error("Spotify API error:", error);
    return [];
  }
};
