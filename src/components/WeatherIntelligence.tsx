import React, { useState } from 'react';
import { CurrentWeatherData, DailyWeatherData, HourlyWeatherData } from '../types/weather';
import { generateIntelligence } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import {
  Sparkles,
  Shirt,
  Activity,
  ShieldAlert,
  Umbrella,
  Sun,
  CheckCircle2,
  AlertTriangle,
  Info,
  Footprints,
  Bike,
  Trees,
  Wind,
  HeartPulse,
} from 'lucide-react';

interface WeatherIntelligenceProps {
  current: CurrentWeatherData;
  daily: DailyWeatherData;
  hourly: HourlyWeatherData;
}

export const WeatherIntelligence: React.FC<WeatherIntelligenceProps> = ({
  current,
  daily,
  hourly,
}) => {
  const [activeTab, setActiveTab] = useState<'outfit' | 'activities' | 'health'>('outfit');

  const intelligence = generateIntelligence(current, daily, hourly);
  const { outfit, activities, warnings, comfortIndex } = intelligence;

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Optimal':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Good':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'Moderate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Poor':
      case 'Unfavorable':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default:
        return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  };

  const getActivityIcon = (name: string) => {
    if (name.includes('Running')) return <Footprints className="w-5 h-5 text-cyan-300" />;
    if (name.includes('Cycling')) return <Bike className="w-5 h-5 text-blue-300" />;
    if (name.includes('Picnic')) return <Trees className="w-5 h-5 text-emerald-300" />;
    return <Sparkles className="w-5 h-5 text-indigo-300" />;
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-[32px] p-5 sm:p-6 backdrop-blur-2xl shadow-xl">
      {/* Intelligence Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg shadow-cyan-500/10">
            <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Weather Intelligence</h3>
            <p className="text-xs text-white/50">Rule-based lifestyle & planning advisor</p>
          </div>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex p-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('outfit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'outfit'
                ? 'bg-white/20 text-white font-bold shadow-sm border border-white/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Shirt className="w-4 h-4" />
            <span>What to Wear</span>
          </button>

          <button
            onClick={() => setActiveTab('activities')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'activities'
                ? 'bg-white/20 text-white font-bold shadow-sm border border-white/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Activity Radar</span>
          </button>

          <button
            onClick={() => setActiveTab('health')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'health'
                ? 'bg-white/20 text-white font-bold shadow-sm border border-white/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Health & Safety</span>
            {warnings.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            )}
          </button>
        </div>
      </div>

      {/* TAB 1: WHAT TO WEAR */}
      {activeTab === 'outfit' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 shrink-0 mt-0.5 border border-cyan-500/30">
              <Shirt className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white">{outfit.summary}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/25 text-cyan-200 font-bold border border-cyan-500/30">
                  {outfit.warmthLevel}
                </span>
              </div>
              <p className="text-xs text-white/70 mt-1">
                Recommendation engine tailored for current outdoor temperatures and moisture conditions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Clothing Layers */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">
                Recommended Layers
              </span>
              <p className="text-sm text-white font-medium">{outfit.layers}</p>
            </div>

            {/* Footwear Advice */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">
                Recommended Footwear
              </span>
              <p className="text-sm text-white font-medium">{outfit.footwear}</p>
            </div>
          </div>

          {/* Essential Accessories Chips */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-3">
              Essential Carry & Accessories
            </span>
            <div className="flex flex-wrap gap-2">
              {outfit.umbrellaNeeded && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-500/40 text-sky-200 text-xs font-semibold">
                  <Umbrella className="w-4 h-4 text-sky-400" />
                  <span>Carry Umbrella</span>
                </div>
              )}

              {outfit.sunProtectionNeeded && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-semibold">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Sunglasses & SPF</span>
                </div>
              )}

              {outfit.accessories.map((acc, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-medium"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{acc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OUTDOOR ACTIVITY RADAR */}
      {activeTab === 'activities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map((act) => (
            <div
              key={act.name}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-white/10">{getActivityIcon(act.name)}</div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{act.name}</h4>
                      <span className="text-[10px] text-white/50">{act.category}</span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadgeClass(
                      act.status
                    )}`}
                  >
                    {act.status} ({act.score}/100)
                  </span>
                </div>

                <p className="text-xs text-white/70 mt-2">{act.reason}</p>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 text-xs text-cyan-300 font-medium flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Tip: {act.tips}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: HEALTH & SAFETY */}
      {activeTab === 'health' && (
        <div className="space-y-4">
          {/* Air Comfort Index Gauge */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Air Comfort Index</h4>
                <p className="text-xs text-white/70 mt-0.5">{comfortIndex.description}</p>
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-indigo-500/25 border border-indigo-500/40 text-indigo-200 text-xs font-bold shrink-0">
              {comfortIndex.label}
            </span>
          </div>

          {/* Active Warnings & Advisories */}
          {warnings.length === 0 ? (
            <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-center backdrop-blur-md">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-emerald-200">No Hazardous Warnings Active</h4>
              <p className="text-xs text-white/70 mt-1">
                Weather conditions are currently calm with no severe UV, wind, or thermal advisories.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {warnings.map((warn) => (
                <div
                  key={warn.id}
                  className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-white flex items-start gap-3 backdrop-blur-md"
                >
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-rose-200">{warn.title}</h4>
                    <p className="text-xs text-white/70 mt-1">{warn.description}</p>
                    <div className="mt-2 text-xs text-rose-300 font-semibold bg-rose-900/40 px-3 py-1.5 rounded-xl inline-block border border-rose-500/30">
                      Recommended Action: {warn.action}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
