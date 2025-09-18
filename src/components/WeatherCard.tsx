import type { CurrentWeather } from "../types/currentWeather";

export default function WeatherCard({ weather }: { weather: CurrentWeather }) {
  console.log(weather);

  return (
    <div className="weather-card">
      <h2 className="city">{weather.name}</h2>

      <div className="main-info">
        <span className="temp">{weather.temperature_2m}°C</span>
        <span className="icon">{weather.is_day ? "☀️" : "🌙"}</span>
      </div>

      <p className="feels-like">Feels like {weather.apparent_temperature}°C</p>

      <div className="extra-info">
        <p>💧 {weather.relative_humidity_2m}%</p>
        <p>💨 {weather.wind_speed_10m} km/h</p>
      </div>
    </div>
  );
}
