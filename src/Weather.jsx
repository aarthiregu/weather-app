import React, { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temperature, setTemp] = useState("");
  const [description, setDesc] = useState("");
  const [icon, setIcon] = useState("");
  const [error, setError] = useState("");
  const [bg, setBg] = useState("bg-green-200/70");

  const handleCity = (e) => setCity(e.target.value);

  const getWeather = async () => {
    if (!city.trim()) return setError("Please enter a city");

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3019bed0fb62adf5d5addcbbbaf6beb8
&units=metric`
      );

      const w = res.data.weather[0].main.toLowerCase();
      setWeather(res.data.weather[0].main);
      setDesc(res.data.weather[0].description);
      setTemp(res.data.main.temp);
      setIcon(
        `http://openweathermap.org/img/wn/${res.data.weather[0].icon}@2x.png`
      );
      setError("");

      let bgClass = "bg-green-200/70";
      if (w.includes("clear")) bgClass = "bg-yellow-300/70";
      if (w.includes("rain")) bgClass = "bg-blue-400/50";
      if (w.includes("cloud")) bgClass = "bg-gray-400/50";
      if (w.includes("snow")) bgClass = "bg-white/50";
      if (w.includes("thunderstorm")) bgClass = "bg-purple-500/50";
      setBg(bgClass);
    } catch (err) {
      setError("City not found");
      setWeather("");
      setDesc("");
      setTemp("");
      setIcon("");
      setBg("bg-green-200/70");
    }
  };

  return (
    <div className={`w-full max-w-md p-6 rounded-xl ${bg} backdrop-blur-md shadow-xl flex flex-col items-center gap-4 sm:p-8 transition-colors duration-1000`}>
  <h1 className="text-3xl font-bold text-white mb-4">Weather App</h1>
      <div className="flex gap-2 w-full flex-col sm:flex-row">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={handleCity}
          className="flex-1 p-3 rounded-lg border-2 border-white/50 text-white placeholder-white bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
        />
        <button
  onClick={getWeather}
  className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300"
>
  Get Weather
</button>
         </div>

      {error && <p className="text-red-300 font-semibold text-center">{error}</p>}

      {weather && (
        <div className="bg-white/40 p-6 rounded-xl shadow-xl flex flex-col items-center gap-3 w-full">
          {icon && <img src={icon} alt="weather icon" className="w-20 h-20" />}
          <h2 className="text-2xl font-bold">{weather}</h2>
          <p className="text-lg capitalize">{description}</p>
          <p className="text-xl font-semibold">{temperature}°C</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
