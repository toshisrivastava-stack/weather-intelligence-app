import React, { useEffect, useState } from 'react';
import { CloudSun, Bookmark, Star, Trash2 } from 'lucide-react';
import { LocationItem, SpeedUnit, TemperatureUnit } from '../types/weather';
import { ThemeId } from '../types/theme';
import { ThemeSelector } from './ThemeSelector';

interface NavbarProps {
  tempUnit: TemperatureUnit;
  setTempUnit: (unit: TemperatureUnit) => void;
  speedUnit: SpeedUnit;
  setSpeedUnit: (unit: SpeedUnit) => void;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  favorites: LocationItem[];
  onSelectFavorite: (loc: LocationItem) => void;
  onRemoveFavorite: (id: number) => void;
  currentLocationName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  tempUnit,
  setTempUnit,
  speedUnit,
  setSpeedUnit,
  themeId,
  setThemeId,
  favorites,
  onSelectFavorite,
  onRemoveFavorite,
  currentLocationName,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [showFavoritesDropdown, setShowFavoritesDropdown] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-white/5 border-b border-white/10 shadow-lg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/15 backdrop-blur-xl rounded-xl border border-white/30 flex items-center justify-center text-white shadow-lg shadow-blue-500/10">
            <CloudSun className="w-6 h-6 text-cyan-300" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              Weather<span className="text-blue-400">Intelligence</span>
            </h1>
            <p className="text-xs text-white/50 hidden sm:block">
              Powered by Open-Meteo • {currentLocationName || 'Global Outlook'}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Selector */}
          <ThemeSelector currentThemeId={themeId} onSelectTheme={setThemeId} />

          {/* Live Clock Display */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-white/80 text-xs font-mono backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{currentTime}</span>
          </div>

          {/* Favorites Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowFavoritesDropdown(!showFavoritesDropdown)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium border border-white/20 backdrop-blur-md transition-all cursor-pointer shadow-sm"
              title="Saved Cities"
            >
              <Bookmark className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Saved</span>
              {favorites.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500/25 text-amber-300 text-xs font-bold border border-amber-500/30">
                  {favorites.length}
                </span>
              )}
            </button>

            {showFavoritesDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900/90 border border-white/20 rounded-2xl shadow-2xl p-2.5 z-50 backdrop-blur-2xl">
                <div className="px-2 py-1.5 text-xs font-semibold text-white/50 uppercase tracking-wider flex justify-between items-center">
                  <span>Saved Locations</span>
                  <span className="text-[10px] text-white/40">{favorites.length} places</span>
                </div>
                {favorites.length === 0 ? (
                  <div className="p-4 text-center text-xs text-white/60">
                    No saved cities yet. Click the <Star className="w-3 h-3 inline text-amber-400" /> star next to a location to save it!
                  </div>
                ) : (
                  <div className="max-h-60 overflow-y-auto divide-y divide-white/10">
                    {favorites.map((loc) => (
                      <div
                        key={loc.id}
                        className="flex items-center justify-between p-2 hover:bg-white/10 rounded-xl group transition-colors"
                      >
                        <button
                          onClick={() => {
                            onSelectFavorite(loc);
                            setShowFavoritesDropdown(false);
                          }}
                          className="flex-1 text-left text-xs font-medium text-white truncate cursor-pointer"
                        >
                          {loc.name}
                          <span className="text-white/50 font-normal ml-1">
                            {loc.admin1 || loc.country ? `, ${loc.admin1 || loc.country}` : ''}
                          </span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveFavorite(loc.id);
                          }}
                          className="text-white/40 hover:text-rose-400 p-1 rounded-lg transition-colors cursor-pointer"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Temperature Unit Switcher */}
          <div className="flex bg-white/10 backdrop-blur-md rounded-xl p-0.5 border border-white/15">
            <button
              onClick={() => setTempUnit('C')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                tempUnit === 'C'
                  ? 'bg-blue-600/80 text-white shadow-sm border border-blue-400/30'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setTempUnit('F')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                tempUnit === 'F'
                  ? 'bg-blue-600/80 text-white shadow-sm border border-blue-400/30'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              °F
            </button>
          </div>

          {/* Speed Unit Switcher */}
          <div className="hidden sm:flex bg-white/10 backdrop-blur-md rounded-xl p-0.5 border border-white/15">
            <button
              onClick={() => setSpeedUnit('kmh')}
              className={`px-2 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                speedUnit === 'kmh' ? 'bg-white/20 text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              km/h
            </button>
            <button
              onClick={() => setSpeedUnit('mph')}
              className={`px-2 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                speedUnit === 'mph' ? 'bg-white/20 text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              mph
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
