import React, { useState, useEffect, useCallback } from 'react';
import {
  CurrentWeatherData,
  DailyWeatherData,
  ForecastResponse,
  HourlyWeatherData,
  LocationItem,
  SpeedUnit,
  TemperatureUnit,
} from './types/weather';
import { THEME_OPTIONS, ThemeId } from './types/theme';
import { getWeatherData, reverseGeocode } from './services/weatherApi';
import { Navbar } from './components/Navbar';
import { SearchHeader } from './components/SearchHeader';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { WeatherIntelligence } from './components/WeatherIntelligence';
import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';

const DEFAULT_LOCATION: LocationItem = {
  id: 2643743,
  name: 'London',
  latitude: 51.5085,
  longitude: -0.1257,
  country: 'United Kingdom',
  admin1: 'England',
};

const FAVORITES_KEY = 'weather_app_favorites_v1';
const LAST_LOC_KEY = 'weather_app_last_loc_v1';
const THEME_KEY = 'weather_app_theme_v1';

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<LocationItem>(() => {
    try {
      const saved = localStorage.getItem(LAST_LOC_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse saved location:', e);
    }
    return DEFAULT_LOCATION;
  });

  const [favorites, setFavorites] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse favorites:', e);
    }
    return [DEFAULT_LOCATION];
  });

  const [themeId, setThemeId] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY) as ThemeId;
      if (saved && THEME_OPTIONS.some((t) => t.id === saved)) return saved;
    } catch (e) {
      console.warn('Failed to parse theme:', e);
    }
    return 'frosted';
  });

  const [forecastData, setForecastData] = useState<ForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [tempUnit, setTempUnit] = useState<TemperatureUnit>('C');
  const [speedUnit, setSpeedUnit] = useState<SpeedUnit>('kmh');

  // Active Theme Config
  const activeTheme = THEME_OPTIONS.find((t) => t.id === themeId) || THEME_OPTIONS[0];

  // Save state to localStorage
  useEffect(() => {
    if (currentLocation) {
      localStorage.setItem(LAST_LOC_KEY, JSON.stringify(currentLocation));
    }
  }, [currentLocation]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, themeId);
  }, [themeId]);

  // Fetch forecast data from Open-Meteo
  const fetchWeather = useCallback(async (loc: LocationItem) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const data = await getWeatherData(loc.latitude, loc.longitude);
      setForecastData(data);
    } catch (err: any) {
      console.error('Weather fetch error:', err);
      setErrorMsg(
        err?.message || 'Failed to fetch weather data from Open-Meteo API. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(currentLocation);
  }, [currentLocation, fetchWeather]);

  // Handle geolocation trigger
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setErrorMsg(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        try {
          const loc = await reverseGeocode(lat, lon);
          setCurrentLocation(loc);
        } catch (err) {
          setCurrentLocation({
            id: Date.now(),
            name: 'Your GPS Location',
            latitude: lat,
            longitude: lon,
          });
        } finally {
          setIsLocating(false);
        }
      },
      (geoErr) => {
        console.warn('Geolocation error:', geoErr);
        setIsLocating(false);
        if (geoErr.code === geoErr.PERMISSION_DENIED) {
          setErrorMsg('Location permission was denied. Please allow access or search manually.');
        } else {
          setErrorMsg('Unable to retrieve your current GPS coordinates.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Check if current location is saved in favorites
  const isFavorite = favorites.some((item) => item.name === currentLocation.name);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter((item) => item.name !== currentLocation.name));
    } else {
      setFavorites([...favorites, currentLocation]);
    }
  };

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  return (
    <div className={`min-h-screen ${activeTheme.canvasBg} font-sans selection:bg-cyan-500 selection:text-black relative overflow-hidden transition-colors duration-500`}>
      {/* Dynamic Theme Mesh Gradient Orbs */}
      <div className={`fixed top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full ${activeTheme.orb1} pointer-events-none transition-all duration-700`}></div>
      <div className={`fixed bottom-[-10%] right-[-10%] w-[65%] h-[65%] rounded-full ${activeTheme.orb2} pointer-events-none transition-all duration-700`}></div>
      <div className={`fixed top-[20%] right-[10%] w-[40%] h-[45%] rounded-full ${activeTheme.orb3} pointer-events-none transition-all duration-700`}></div>

      {/* Navbar Header */}
      <Navbar
        tempUnit={tempUnit}
        setTempUnit={setTempUnit}
        speedUnit={speedUnit}
        setSpeedUnit={setSpeedUnit}
        themeId={themeId}
        setThemeId={setThemeId}
        favorites={favorites}
        onSelectFavorite={(loc) => setCurrentLocation(loc)}
        onRemoveFavorite={removeFavorite}
        currentLocationName={currentLocation.name}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search & Location Controls */}
        <SearchHeader
          currentLocation={currentLocation}
          onSelectLocation={(loc) => setCurrentLocation(loc)}
          onUseCurrentLocation={handleUseCurrentLocation}
          isLocating={isLocating}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />

        {/* Error Notification Banner */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-950/50 border border-rose-500/50 text-rose-200 flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={() => fetchWeather(currentLocation)}
              className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        )}

        {/* Loading State Skeleton */}
        {isLoading && !forecastData ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-cyan-400" />
            <p className="text-sm text-slate-400 font-medium">Fetching live weather data from Open-Meteo...</p>
          </div>
        ) : forecastData ? (
          <div className="space-y-6">
            {/* Current Weather Card */}
            <CurrentWeatherCard
              current={forecastData.current}
              daily={forecastData.daily}
              location={currentLocation}
              tempUnit={tempUnit}
              speedUnit={speedUnit}
            />

            {/* Hourly 24h Forecast Strip */}
            <HourlyForecast hourly={forecastData.hourly} tempUnit={tempUnit} />

            {/* Grid Layout: 7-Day Forecast & Weather Intelligence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: 7-Day Forecast (5 cols) */}
              <div className="lg:col-span-5">
                <DailyForecast daily={forecastData.daily} tempUnit={tempUnit} />
              </div>

              {/* Right Column: Weather Intelligence & Planning Advisor (7 cols) */}
              <div className="lg:col-span-7">
                <WeatherIntelligence
                  current={forecastData.current}
                  daily={forecastData.daily}
                  hourly={forecastData.hourly}
                />
              </div>
            </div>
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>
          Weather Intelligence App • Free Open-Meteo API Integration • Zero-Dependency Weather Engine
        </p>
      </footer>
    </div>
  );
}
