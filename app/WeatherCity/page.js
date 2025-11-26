"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import WeatherLeftSection from "@/components/WeatherLeftSection";
import WeatherRightSection from "@/components/WeatherRightSection";

export default function WeatherCityPage() {
  const searchParams = useSearchParams();
  const city = searchParams.get("city");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/weather/city?city=${encodeURIComponent(city)}`);
        if (res.data.error) {
          console.log("res.data.error", res.data.error);
          alert("City not found!");
        } else {
          setData(res.data);
          console.log('Weather data:', res.data);
        }
      } catch (err) {
        console.error("API error:", err);
        alert("Error fetching weather data");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  return (
    <div className="min-h-screen bg-[#0E0E13] text-white p-6 flex justify-center">
      <div className="w-full max-w-[1400px] flex flex-col lg:flex-row gap-6">
        {/* LEFT SECTION */}
        <WeatherLeftSection weatherData={data} loading={loading} />

        {/* RIGHT SECTION */}
        <WeatherRightSection weatherData={data} loading={loading} />
      </div>
    </div>
  );
}

