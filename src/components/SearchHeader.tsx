import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, Star, X } from 'lucide-react';
import { LocationItem } from '../types/weather';
import { searchLocations } from '../services/weatherApi';

interface SearchHeaderProps {
  currentLocation: LocationItem | null;
  onSelectLocation: (loc: LocationItem) => void;
  onUseCurrentLocation: () => void;
  isLocating: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const POPULAR_CITIES: LocationItem[] = [
  { id: 2643743, name: 'London', latitude: 51.5085, longitude: -0.1257, country: 'United Kingdom', admin1: 'England' },
  { id: 5128581, name: 'New York', latitude: 40.7143, longitude: -74.006, country: 'United States', admin1: 'New York' },
  { id: 1850147, name: 'Tokyo', latitude: 35.6895, longitude: 139.6917, country: 'Japan', admin1: 'Tokyo' },
  { id: 2988507, name: 'Paris', latitude: 48.8534, longitude: 2.3488, country: 'France', admin1: 'Île-de-France' },
  { id: 2147714, name: 'Sydney', latitude: -33.8678, longitude: 151.2073, country: 'Australia', admin1: 'New South Wales' },
];

export const SearchHeader: React.FC<SearchHeaderProps> = ({
  currentLocation,
  onSelectLocation,
  onUseCurrentLocation,
  isLocating,
  isFavorite,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsLoading(true);
        const results = await searchLocations(query);
        setSuggestions(results);
        setIsLoading(false);
        setIsOpen(true);
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside listener to close autocomplete dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (loc: LocationItem) => {
    onSelectLocation(loc);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className="w-full mb-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input Box */}
        <div className="relative w-full md:max-w-xl" ref={dropdownRef}>
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-white/50 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
              placeholder="Search city, region or country..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-white/40 transition-all text-sm backdrop-blur-md shadow-inner"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 p-1 rounded-full text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50 backdrop-blur-2xl">
              {isLoading ? (
                <div className="flex items-center justify-center p-4 text-xs text-white/60 gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> Searching location database...
                </div>
              ) : suggestions.length === 0 ? (
                <div className="p-4 text-center text-xs text-white/60">
                  No matching cities found for "{query}".
                </div>
              ) : (
                <ul className="divide-y divide-white/10 max-h-64 overflow-y-auto">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => handleSelect(item)}
                        className="w-full text-left px-4 py-3 hover:bg-white/15 hover:text-cyan-200 flex items-center justify-between transition-colors text-sm cursor-pointer"
                      >
                        <div>
                          <span className="font-semibold text-white">{item.name}</span>
                          <span className="text-xs text-white/50 ml-2">
                            {item.admin1 ? `${item.admin1}, ` : ''}
                            {item.country || ''}
                          </span>
                        </div>
                        <span className="text-[10px] text-white/40 font-mono">
                          {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Location & Favorite Action Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
          {/* GPS Location Button */}
          <button
            onClick={onUseCurrentLocation}
            disabled={isLocating}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold shadow-md active:scale-95 transition-all cursor-pointer disabled:opacity-60"
          >
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
            ) : (
              <MapPin className="w-4 h-4 text-cyan-300" />
            )}
            <span>Use Location</span>
          </button>

          {/* Bookmark Current Location Button */}
          {currentLocation && (
            <button
              onClick={onToggleFavorite}
              className={`p-3 rounded-2xl border backdrop-blur-md transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-white/10 border-white/20 text-white/60 hover:text-amber-400 hover:bg-white/20'
              }`}
              title={isFavorite ? 'Remove from saved cities' : 'Save city to favorites'}
            >
              <Star className={`w-5 h-5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Popular City Quick Selector Pills */}
      <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-white/50 font-medium shrink-0">Popular:</span>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => onSelectLocation(city)}
              className={`px-3.5 py-1 rounded-full border backdrop-blur-md transition-all text-xs shrink-0 cursor-pointer ${
                currentLocation?.name === city.name
                  ? 'bg-white/20 border-white/40 text-white font-bold shadow-sm'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
