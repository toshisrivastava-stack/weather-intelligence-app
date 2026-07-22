import React from 'react';
import {
  CurrentWeatherData,
  DailyWeatherData,
  LocationItem,
  SpeedUnit,
  TemperatureUnit,
} from '../types/weather';
import {
  convertSpeed,
  convertTemp,
  formatDateShort,
  formatHourTime,
  getWeatherCondition,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import { Thermometer, Wind, Droplets, Sun, Sunrise, Sunset, Umbrella } from 'lucide-react';

interface CurrentWeatherCardProps {
  current: CurrentWeatherData;
  daily: DailyWeatherData;
  location: LocationItem;
  tempUnit: TemperatureUnit;
  speedUnit: SpeedUnit;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  current,
  daily,
  location,
  tempUnit,
  speedUnit,
}) => {
  const condition = getWeatherCondition(current.weather_code, current.is_day);
  const temp = convertTemp(current.temperature_2m, tempUnit);
  const apparentTemp = convertTemp(current.apparent_temperature, tempUnit);
  const maxTempToday = daily.temperature_2m_max[0]
    ? convertTemp(daily.temperature_2m_max[0], tempUnit)
    : temp;
  const minTempToday = daily.temperature_2m_min[0]
    ? convertTemp(daily.temperature_2m_min[0], tempUnit)
    : temp;
  const windInfo = convertSpeed(current.wind_speed_10m, speedUnit);
  const uvMax = daily.uv_index_max[0] || 0;
  const precipProb = daily.precipitation_probability_max[0] || 0;

  const sunriseTime = daily.sunrise?.[0] ? formatHourTime(daily.sunrise[0]) : null;
  const sunsetTime = daily.sunset?.[0] ? formatHourTime(daily.sunset[0]) : null;

  // Determine UV Badge Color
  const getUvBadge = (uv: number) => {
    if (uv <= 2) return { label: 'Low', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    if (uv <= 5) return { label: 'Moderate', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' };
    if (uv <= 7) return { label: 'High', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' };
    if (uv <= 10) return { label: 'Very High', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
    return { label: 'Extreme', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' };
  };

  const uvBadge = getUvBadge(uvMax);

  return (
    <div
      className="relative overflow-hidden rounded-[32px] p-6 sm:p-8 border border-white/15 bg-white/10 backdrop-blur-2xl shadow-2xl transition-all duration-500"
    >
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"></div>

      {/* Location Header & Today's Date */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {location.name}
            </h2>
            <span className="text-xl">{condition.emoji}</span>
          </div>
          <p className="text-sm text-white/70 font-medium mt-1">
            {location.admin1 ? `${location.admin1}, ` : ''}
            {location.country || ''} • Today, {formatDateShort(new Date().toISOString())}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md self-start sm:self-auto text-xs font-semibold text-white/90">
          <span className={`w-2 h-2 rounded-full ${current.is_day ? 'bg-amber-400' : 'bg-indigo-400'}`}></span>
          <span>{current.is_day ? 'Daytime' : 'Nighttime'}</span>
        </div>
      </div>

      {/* Main Temperature & Weather Hero Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8 pb-8 border-b border-white/10">
        <div className="flex items-baseline gap-4">
          <span className="text-6xl sm:text-8xl font-light text-white tracking-tighter drop-shadow-md">
            {temp}°
          </span>
          <div>
            <div className="text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
              <WeatherIcon name={condition.iconName} className="w-7 h-7 text-cyan-300" />
              <span>{condition.label}</span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 mt-1">{condition.description}</p>
          </div>
        </div>

        {/* Feels Like & High/Low Temp Bar */}
        <div className="flex flex-col gap-3 justify-center md:items-end">
          <div className="text-sm text-white bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-md border border-white/15 inline-flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-cyan-300" />
            <span>Feels like <strong className="text-white font-bold">{apparentTemp}°{tempUnit}</strong></span>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-white/80">
            <span className="text-cyan-300">Low: {minTempToday}°{tempUnit}</span>
            <div className="w-24 h-2 rounded-full bg-white/20 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full"
                style={{ width: '100%' }}
              ></div>
            </div>
            <span className="text-amber-300">High: {maxTempToday}°{tempUnit}</span>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Metric 1: Humidity */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>Humidity</span>
            <Droplets className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2">
            <span className="text-xl sm:text-2xl font-bold text-white">{current.relative_humidity_2m}%</span>
            <p className="text-[10px] text-white/50 mt-0.5">
              {current.relative_humidity_2m > 70 ? 'High Moisture' : current.relative_humidity_2m < 30 ? 'Dry Air' : 'Comfortable'}
            </p>
          </div>
        </div>

        {/* Metric 2: Wind Speed */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>Wind</span>
            <Wind className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2">
            <span className="text-xl sm:text-2xl font-bold text-white">
              {windInfo.value} <span className="text-xs font-normal text-white/60">{windInfo.label}</span>
            </span>
            <p className="text-[10px] text-white/50 mt-0.5">
              {current.wind_speed_10m > 30 ? 'Breezy / Strong' : 'Gentle Breeze'}
            </p>
          </div>
        </div>

        {/* Metric 3: UV Index */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>UV Index</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-white">{uvMax}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${uvBadge.color}`}>
                {uvBadge.label}
              </span>
            </div>
            <p className="text-[10px] text-white/50 mt-1">
              {uvMax >= 6 ? 'Sun Protection' : 'Safe exposure'}
            </p>
          </div>
        </div>

        {/* Metric 4: Rain Chance */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>Rain Prob.</span>
            <Umbrella className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-2">
            <span className="text-xl sm:text-2xl font-bold text-white">{precipProb}%</span>
            <p className="text-[10px] text-white/50 mt-0.5">
              {precipProb > 50 ? 'Umbrella Advised' : 'Low Chance'}
            </p>
          </div>
        </div>

        {/* Metric 5: Sunrise */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>Sunrise</span>
            <Sunrise className="w-4 h-4 text-amber-300" />
          </div>
          <div className="mt-2">
            <span className="text-lg sm:text-xl font-bold text-white">{sunriseTime || '--:--'}</span>
            <p className="text-[10px] text-white/50 mt-0.5">Dawn twilight</p>
          </div>
        </div>

        {/* Metric 6: Sunset */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-white/60 text-xs font-medium">
            <span>Sunset</span>
            <Sunset className="w-4 h-4 text-indigo-300" />
          </div>
          <div className="mt-2">
            <span className="text-lg sm:text-xl font-bold text-white">{sunsetTime || '--:--'}</span>
            <p className="text-[10px] text-white/50 mt-0.5">Dusk twilight</p>
          </div>
        </div>
      </div>
    </div>
  );
};
