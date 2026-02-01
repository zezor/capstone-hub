import axios from "axios";

const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; // Sign up to get a free key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const getWeatherByCity = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data; // contains temperature, humidity, wind, etc.
  } catch (error) {
    console.error("Weather API error:", error);
    return null;
  }
};
