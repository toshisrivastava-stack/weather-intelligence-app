export interface LocationItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string; // State / Province
  country?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: LocationItem[];
  generationtime_ms?: number;
}

export interface CurrentWeatherData {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  weather_code: number;
  wind_speed_10m: number;
}

export interface HourlyWeatherData {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
  precipitation_probability: number[];
  relative_humidity_2m?: number[];
  wind_speed_10m?: number[];
}

export interface DailyWeatherData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  uv_index_max: number[];
  precipitation_sum: number[];
  precipitation_probability_max: number[];
  sunrise?: string[];
  sunset?: string[];
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units?: Record<string, string>;
  current: CurrentWeatherData;
  hourly: HourlyWeatherData;
  daily: DailyWeatherData;
}

export type TemperatureUnit = 'C' | 'F';
export type SpeedUnit = 'kmh' | 'mph' | 'ms';

export interface ActivityRating {
  name: string;
  category: string;
  score: number; // 0 - 100
  status: 'Optimal' | 'Good' | 'Moderate' | 'Poor' | 'Unfavorable';
  iconName: string;
  reason: string;
  tips: string;
}

export interface OutfitRecommendation {
  summary: string;
  layers: string;
  footwear: string;
  accessories: string[];
  umbrellaNeeded: boolean;
  sunProtectionNeeded: boolean;
  warmthLevel: 'Extreme Cold' | 'Heavy Warmth' | 'Light Layering' | 'Breathable / Mild' | 'Hot / Light';
}

export interface HealthSafetyWarning {
  id: string;
  type: 'uv' | 'wind' | 'rain' | 'temperature' | 'comfort' | 'info';
  severity: 'low' | 'moderate' | 'high' | 'severe';
  title: string;
  description: string;
  action: string;
}

export interface WeatherIntelligence {
  outfit: OutfitRecommendation;
  activities: ActivityRating[];
  warnings: HealthSafetyWarning[];
  comfortIndex: {
    label: string;
    description: string;
    level: 'Dry' | 'Pleasant' | 'Humid' | 'Muggy' | 'Extreme';
  };
}
