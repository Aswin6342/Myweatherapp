import React, { useEffect, useState } from "react";
import axios from "axios";
import * as THREE from "three";
import EARTHT from "vanta/dist/vanta.globe.min"; 

const Weather = () => {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        EARTHT({
          el: "#vanta-bg",
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x1e90ff,
          backgroundColor: 0x000000,
          size: 1.4,
          points: 12.0,
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  const handleSearch = (e) => setSearch(e.target.value);

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=0cf3d05c6cb443424f42856d18e090b3`
      );
      setData(res.data);
    } catch {
      setError("City not found.");
      setData(null);
    }
  };

  // ---- CARD COLOR + TEXT COLOR ----
  const getCardStyle = () => {
    if (!data) return {};
    const t = data.main.temp;

    if (t <= 10)
      return { backgroundColor: "rgba(0,120,255,0.4)", color: "white" };

    if (t <= 25)
      return { backgroundColor: "rgba(255,220,100,0.6)", color: "black" };

    return { backgroundColor: "rgba(255,80,50,0.6)", color: "white" };
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">

      {/* VANTA BACKGROUND */}
      <div
        id="vanta-bg"
        className="absolute inset-0 w-full h-full -z-10"
      ></div>

      <div className="relative z-10 flex items-center justify-center px-6 py-12 text-white">
        <div className="w-full max-w-xl text-center">

          <h1 className="text-5xl font-extrabold mb-10">Weather App</h1>

          {/* Search */}
          <form
            onSubmit={fetchWeather}
            className="flex bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg"
          >
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search city..."
              className="flex-grow px-4 py-3 text-white bg-transparent placeholder-white/70 outline-none text-lg"
            />
            <button
              type="submit"
              className="bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition text-white"
            >
              Search
            </button>
          </form>

          {error && <p className="text-red-300 mt-4">{error}</p>}

          {/* Weather Card */}
          {data && (
            <div
              style={getCardStyle()}
              className="mt-10 shadow-xl p-8 rounded-2xl space-y-6 transition-all duration-500"
            >
              <h2 className="text-3xl font-bold">{data.name}</h2>
              <p className="opacity-70">{data.sys.country}</p>
              <p className="text-6xl font-extrabold">{data.main.temp}°C</p>
              <p className="opacity-70">
                Feels like {data.main.feels_like}°C
              </p>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold">
                    {data.main.humidity}%
                  </p>
                  <p className="opacity-70 text-sm">Humidity</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold">{data.wind.speed} m/s</p>
                  <p className="opacity-70 text-sm">Wind</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold">
                    {data.weather[0].main}
                  </p>
                  <p className="opacity-70 text-sm">Condition</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Weather;
