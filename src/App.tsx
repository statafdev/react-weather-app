import { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import Navbar from "./components/Navbar";
import WeatherCard from "./components/WeatherCard";
import type { CurrentWeather } from "./types/currentWeather";
import { initialWeather } from "./types/currentWeather";
import { getDate } from "./helpers/getDate";

type coordinatesType = { latitude: number; longitude: number; name: string };

function App() {
  const [data, setData] = useState<CurrentWeather>(initialWeather);
  const [coordinates, setCoordinates] = useState<coordinatesType>({
    latitude: 36.73225,
    longitude: 3.08746,
    name: "Algiers",
  });
  const [city, setCity] = useState<string>("algiers");

  const fetchCoordinates = async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const coor = await res.json();
      // console.log(coor);
      const result: coordinatesType = coor.results[0];
      setCoordinates({
        latitude: result.latitude,
        longitude: result.longitude,
        name: result.name,
      });
      setCity(result.name);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchUrl = async () => {
    try {
      const res = await fetch(
        getDate(coordinates.latitude, coordinates.longitude)
      );
      const weather = await res.json();
      console.log(": ", { ...weather.current, name: city });

      setData({ ...weather.current, name: city });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCoordinates();
  }, [city]);

  useEffect(() => {
    fetchUrl();
  }, [coordinates]);

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section id="input">
          <Input setCity={setCity} setCoordinates={setCoordinates} />
        </section>
        <section id="weather-card">
          <WeatherCard weather={data} />
        </section>
      </main>
    </>
  );
}

export default App;
