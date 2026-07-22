import React from 'react';
import { HourlyWeatherData, TemperatureUnit } from '../types/weather';
import { convertTemp, formatHourTime, getWeatherCondition } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import { Clock, Umbrella } from 'lucide-react';

interface HourlyForecastProps {
  hourly: HourlyWeatherData;
  tempUnit: TemperatureUnit;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly, tempUnit }) => {
  // Find current hour index or start from index 0 up to 24 hours
  const now = new Date();
  let startIndex = 0;

  if (hourly?.time) {
    const currentISO = now.toISOString().slice(0, 13); // "YYYY-MM-DDTHH"
    const foundIdx = hourly.time.findIndex((t) => t.startsWith(currentISO));
    if (foundIdx !== -1) {
      startIndex = foundIdx;
    }
  }

  // Display next 24 hourly periods
  const hourlySlice = hourly?.time ? hourly.time.slice(startIndex, startIndex + 24) : [];

  return (
    <div className="bg-white/5 border border-white/10 rounded-[32px] p-5 sm:p-6 backdrop-blur-2xl shadow-xl mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-bold text-white">Hourly Outlook</h3>
        </div>
        <span className="text-xs text-white/50">Next 24 Hours</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
        {hourlySlice.map((timeStr, idx) => {
          const realIdx = startIndex + idx;
          const temp = convertTemp(hourly.temperature_2m[realIdx], tempUnit);
          const code = hourly.weather_code[realIdx];
          const precipProb = hourly.precipitation_probability[realIdx] || 0;
          const condition = getWeatherCondition(code, 1);
          const formattedTime = formatHourTime(timeStr);
          const isCurrentHour = idx === 0;

          return (
            <div
              key={timeStr}
              className={`flex flex-col items-center justify-between p-3.5 min-w-[90px] rounded-2xl border transition-all shrink-0 backdrop-blur-md ${
                isCurrentHour
                  ? 'bg-white/20 border-white/30 shadow-lg'
                  : 'bg-white/5 border-white/10 hover:bg-white/15'
              }`}
            >
              <span className={`text-xs font-semibold ${isCurrentHour ? 'text-white font-bold' : 'text-white/70'}`}>
                {isCurrentHour ? 'Now' : formattedTime}
              </span>

              <div className="my-2 p-1.5 rounded-xl bg-white/10">
                <WeatherIcon name={condition.iconName} className="w-6 h-6 text-cyan-300" />
              </div>

              <span className="text-base font-bold text-white mb-1.5">{temp}°</span>

              {/* Rain Probability Indicator */}
              <div
                className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  precipProb > 30
                    ? 'bg-sky-500/25 text-sky-300 border border-sky-500/30'
                    : 'text-white/40'
                }`}
              >
                <Umbrella className="w-3 h-3" />
                <span>{precipProb}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
