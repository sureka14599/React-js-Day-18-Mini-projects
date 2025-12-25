import { useState } from "react";
import axios from "axios";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current_weather=true`
      );
      setWeather(res.data.current_weather);
      setError("");
    } catch {
      setError("Failed to fetch weather");
    }
  };

  return (
    <div className="card">
      <h2>Mini Project 3: Weather App</h2>

      <button onClick={fetchWeather}>Get Weather</button>

      {error && <p className="error">{error}</p>}
      {weather && (
        <p>Temperature: {weather.temperature}°C</p>
      )}
    </div>
  );
};

export default WeatherApp;
