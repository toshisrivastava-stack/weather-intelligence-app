import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';
import { THEME_OPTIONS, ThemeId } from '../types/theme';

interface ThemeSelectorProps {
  currentThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentThemeId,
  onSelectTheme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeTheme = THEME_OPTIONS.find((t) => t.id === currentThemeId) || THEME_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium border border-white/20 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        title="Change App Theme"
      >
        <Palette className="w-4 h-4 text-cyan-300" />
        <span className="hidden sm:inline">{activeTheme.name}</span>
        <div className="flex -space-x-1 ml-1">
          {activeTheme.previewColors.map((color, i) => (
            <span key={i} className={`w-2.5 h-2.5 rounded-full ${color} ring-1 ring-black/40`} />
          ))}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-slate-900/95 border border-white/20 rounded-2xl shadow-2xl p-2.5 z-50 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2 py-1.5 text-xs font-semibold text-white/50 uppercase tracking-wider flex justify-between items-center mb-1">
            <span>Visual Themes</span>
            <span className="text-[10px] text-white/40">{THEME_OPTIONS.length} presets</span>
          </div>

          <div className="space-y-1.5 max-h-80 overflow-y-auto pr-0.5">
            {THEME_OPTIONS.map((theme) => {
              const isSelected = theme.id === currentThemeId;
              return (
                <button
                  key={theme.id}
                  onClick={() => {
                    onSelectTheme(theme.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer border flex items-center justify-between ${
                    isSelected
                      ? 'bg-white/20 border-white/40 text-white shadow-md'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-1.5">
                      {theme.previewColors.map((col, idx) => (
                        <span
                          key={idx}
                          className={`w-3.5 h-3.5 rounded-full ${col} ring-2 ring-slate-900 shadow-sm`}
                        />
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-bold flex items-center gap-1.5">
                        <span>{theme.name}</span>
                      </div>
                      <p className="text-[10px] text-white/50 leading-tight mt-0.5">
                        {theme.description}
                      </p>
                    </div>
                  </div>

                  {isSelected && <Check className="w-4 h-4 text-cyan-300 shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
