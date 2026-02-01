import React, { useState } from "react";
import { getWeatherByCity } from "../../services/weatherAPI";

export default function WeatherDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city) return;
    setLoading(true);
    const data = await getWeatherByCity(city);
    setWeather(data);
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Weather Dashboard</h1>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-3 py-2 rounded">
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {weather && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold">{weather.name}, {weather.sys.country}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
        </div>
      )}
    </div>
  );
}
