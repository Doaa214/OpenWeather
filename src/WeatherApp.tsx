import { useState, useEffect } from "react";

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

function WeatherApp() {
  const [city, setCity] = useState("Cairo");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    if (!city) return;
   
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=e829fedc353e5bb1315aa9931e61bd87&units=metric&lang=ar`
      );
      if (!response.ok) {
        throw new Error("لم يتم العثور على المدينة");
      }
      const data = await response.json();
      setWeatherData(data);
    } catch {
      setError("حدث خطأ في الاتصال بالخدمة");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-50 p-20">
      
      <div className="w-full max-w-lg bg-gradient-to-b from-white to-blue-50 rounded-[2.5rem] shadow-2xl shadow-blue-200/50 border border-white p-8 relative">
        
        
        <form onSubmit={(e) => { e.preventDefault(); fetchWeather(); }} className="flex gap-2 mb-8 bg-white/50 p-2 rounded-2xl border border-blue-100 shadow-sm">
          <input
            type="text"
            className="flex-grow bg-transparent p-2 outline-none text-slate-600"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" className="bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600 transition flex items-center justify-center">
            <span className="material-symbols-outlined">search</span>
          </button>
        </form>

        {loading && <h2 className="text-center text-blue-400 animate-pulse font-medium">Loading...</h2>}
        {error && <h2 className="text-center text-red-400 font-medium mb-4">{error}</h2>}

        {weatherData && !error && (
          <div className="animate-in fade-in duration-700">
            <p className="text-blue-500 font-semibold text-lg mb-4 opacity-80">Current Weather</p>

            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{weatherData.name}</h2>
                </div>

                <div className="flex flex-col gap-1">
                  <h1 className="text-8xl font-medium text-slate-800 leading-tight">
                    {Math.round(weatherData.main.temp)}°
                  </h1>
                  <p className="text-2xl font-medium text-slate-500 capitalize">
                    {weatherData.weather[0].description}
                  </p>
                </div>
              </div>

              
              <div className="relative group">
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-300 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition"></div>
                <img
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
                  alt="weather icon"
                  className="w-48 h-48 object-contain relative z-10 drop-shadow-lg"
                />
              </div>
            </div>

            
            <div className="mt-10 pt-6 border-t border-blue-200/60 flex justify-between items-center text-slate-600 font-medium text-lg">
              <div className="flex flex-col">
                <span className="text-xs text-blue-400 uppercase font-bold">Humidity</span>
                <span className="text-slate-800">{weatherData.main.humidity}%</span>
              </div>
              <div className="w-px h-8 bg-blue-100"></div>
              <div className="flex flex-col text-right">
                <span className="text-xs text-blue-400 uppercase font-bold">Temperature</span>
                <span className="text-slate-800">Feel: {Math.round(weatherData.main.temp)}°C</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;