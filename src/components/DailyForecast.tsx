import React from 'react';
import { DailyWeatherData, TemperatureUnit } from '../types/weather';
import {
  convertTemp,
  formatDateShort,
  formatDayName,
  getWeatherCondition,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import { Calendar, Umbrella } from 'lucide-react';

interface DailyForecastProps {
  daily: DailyWeatherData;
  tempUnit: TemperatureUnit;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily, tempUnit }) => {
  if (!daily?.time || daily.time.length === 0) return null;

  // Calculate overall min and max temps across the 7 days for the visual temp bar scaling
  const allMaxs = daily.temperature_2m_max.map((t) => convertTemp(t, tempUnit));
  const allMins = daily.temperature_2m_min.map((t) => convertTemp(t, tempUnit));
  const globalMin = Math.min(...allMins);
  const globalMax = Math.max(...allMaxs);
  const range = Math.max(1, globalMax - globalMin);

  return (
    <div className="bg-white/5 border border-white/10 rounded-[32px] p-5 sm:p-6 backdrop-blur-2xl shadow-xl h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">7-Day Forecast</h3>
          </div>
          <span className="text-xs text-white/50">Weekly Outlook</span>
        </div>

        <div className="space-y-3">
          {daily.time.slice(0, 7).map((dateStr, idx) => {
            const dayName = formatDayName(dateStr, idx);
            const dateShort = formatDateShort(dateStr);
            const code = daily.weather_code[idx];
            const maxTemp = convertTemp(daily.temperature_2m_max[idx], tempUnit);
            const minTemp = convertTemp(daily.temperature_2m_min[idx], tempUnit);
            const rainProb = daily.precipitation_probability_max[idx] || 0;
            const condition = getWeatherCondition(code, 1);

            // Calculate percentage positions for visual bar
            const minPercent = Math.max(0, Math.min(100, ((minTemp - globalMin) / range) * 100));
            const maxPercent = Math.max(0, Math.min(100, ((maxTemp - globalMin) / range) * 100));
            const barWidth = Math.max(8, maxPercent - minPercent);

            return (
              <div
                key={dateStr}
                className="grid grid-cols-12 items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/15 backdrop-blur-md transition-all text-sm"
              >
                {/* Day Name & Date */}
                <div className="col-span-4 sm:col-span-3">
                  <span className="font-bold text-white block truncate">{dayName}</span>
                  <span className="text-[10px] text-white/50 font-medium">{dateShort}</span>
                </div>

                {/* Weather Condition Icon & Label */}
                <div className="col-span-4 sm:col-span-3 flex items-center gap-2">
                  <div className="p-1 rounded-xl bg-white/10">
                    <WeatherIcon name={condition.iconName} className="w-5 h-5 text-cyan-300" />
                  </div>
                  <span className="text-xs text-white/80 font-medium hidden sm:inline truncate">
                    {condition.label}
                  </span>
                  {rainProb > 20 && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-sky-300 font-semibold bg-sky-500/20 px-1.5 py-0.5 rounded-full border border-sky-500/30">
                      <Umbrella className="w-2.5 h-2.5" />
                      {rainProb}%
                    </span>
                  )}
                </div>

                {/* Min / Max Temperature Visual Bar Scale */}
                <div className="col-span-4 sm:col-span-6 flex items-center gap-3 justify-end">
                  <span className="text-xs font-semibold text-cyan-300 w-8 text-right">
                    {minTemp}°
                  </span>

                  {/* Temperature Range Bar */}
                  <div className="flex-1 h-2 rounded-full bg-white/15 relative overflow-hidden hidden xs:block">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-cyan-400 via-amber-300 to-rose-400"
                      style={{
                        left: `${minPercent}%`,
                        width: `${barWidth}%`,
                      }}
                    ></div>
                  </div>

                  <span className="text-xs font-semibold text-amber-300 w-8 text-left">
                    {maxTemp}°
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
