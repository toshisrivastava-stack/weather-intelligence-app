import {
  ActivityRating,
  CurrentWeatherData,
  DailyWeatherData,
  HealthSafetyWarning,
  HourlyWeatherData,
  OutfitRecommendation,
  SpeedUnit,
  TemperatureUnit,
  WeatherIntelligence,
} from '../types/weather';

export interface WeatherConditionInfo {
  code: number;
  label: string;
  description: string;
  iconName: string;
  emoji: string;
  bgGradientDay: string;
  bgGradientNight: string;
  themeColor: string;
}

export function getWeatherCondition(code: number, isDay = 1): WeatherConditionInfo {
  switch (code) {
    case 0:
      return {
        code,
        label: 'Clear Sky',
        description: isDay ? 'Sunny and clear sky' : 'Clear starry night',
        iconName: isDay ? 'Sun' : 'Moon',
        emoji: isDay ? '☀️' : '🌙',
        bgGradientDay: 'from-amber-400/20 via-sky-400/20 to-blue-600/30',
        bgGradientNight: 'from-slate-900/80 via-indigo-950/80 to-slate-900/90',
        themeColor: 'sky',
      };
    case 1:
      return {
        code,
        label: 'Mainly Clear',
        description: 'Mostly sunny with few clouds',
        iconName: isDay ? 'SunMedium' : 'MoonStar',
        emoji: isDay ? '🌤️' : '🌙',
        bgGradientDay: 'from-blue-400/20 via-sky-300/20 to-indigo-500/20',
        bgGradientNight: 'from-slate-900/80 via-slate-800/80 to-indigo-950/80',
        themeColor: 'sky',
      };
    case 2:
      return {
        code,
        label: 'Partly Cloudy',
        description: 'Scattered clouds in the sky',
        iconName: isDay ? 'CloudSun' : 'CloudMoon',
        emoji: '⛅',
        bgGradientDay: 'from-sky-500/20 via-blue-400/20 to-slate-500/20',
        bgGradientNight: 'from-slate-900/80 via-blue-950/80 to-slate-900/90',
        themeColor: 'blue',
      };
    case 3:
      return {
        code,
        label: 'Overcast',
        description: 'Gloomy and fully cloudy',
        iconName: 'Cloud',
        emoji: '☁️',
        bgGradientDay: 'from-slate-400/20 via-zinc-400/20 to-slate-600/30',
        bgGradientNight: 'from-zinc-900/80 via-slate-900/80 to-gray-950/90',
        themeColor: 'slate',
      };
    case 45:
    case 48:
      return {
        code,
        label: 'Foggy',
        description: 'Dense fog reducing visibility',
        iconName: 'CloudFog',
        emoji: '🌫️',
        bgGradientDay: 'from-slate-300/20 via-gray-400/20 to-slate-500/20',
        bgGradientNight: 'from-slate-900/80 via-zinc-900/80 to-slate-950/80',
        themeColor: 'gray',
      };
    case 51:
    case 53:
    case 55:
      return {
        code,
        label: 'Light Drizzle',
        description: 'Gentle light rain mist',
        iconName: 'CloudDrizzle',
        emoji: '🌧️',
        bgGradientDay: 'from-blue-400/20 via-cyan-500/20 to-slate-600/20',
        bgGradientNight: 'from-slate-900/80 via-cyan-950/80 to-slate-900/90',
        themeColor: 'cyan',
      };
    case 56:
    case 57:
      return {
        code,
        label: 'Freezing Drizzle',
        description: 'Cold icy precipitation',
        iconName: 'CloudHail',
        emoji: '🌨️',
        bgGradientDay: 'from-cyan-400/20 via-blue-500/20 to-indigo-600/20',
        bgGradientNight: 'from-slate-900/80 via-blue-950/80 to-indigo-950/90',
        themeColor: 'indigo',
      };
    case 61:
      return {
        code,
        label: 'Slight Rain',
        description: 'Steady light rain showers',
        iconName: 'CloudRain',
        emoji: '🌧️',
        bgGradientDay: 'from-blue-500/20 via-indigo-500/20 to-slate-700/20',
        bgGradientNight: 'from-slate-900/80 via-indigo-950/80 to-blue-950/90',
        themeColor: 'blue',
      };
    case 63:
    case 65:
      return {
        code,
        label: 'Heavy Rain',
        description: 'Torrential downpour expected',
        iconName: 'CloudRainWind',
        emoji: '🌧️⚡',
        bgGradientDay: 'from-indigo-600/30 via-slate-600/30 to-blue-800/30',
        bgGradientNight: 'from-slate-950/90 via-indigo-950/90 to-black/90',
        themeColor: 'indigo',
      };
    case 66:
    case 67:
      return {
        code,
        label: 'Freezing Rain',
        description: 'Hazardous icy road conditions',
        iconName: 'CloudHail',
        emoji: '🌨️',
        bgGradientDay: 'from-sky-600/20 via-indigo-600/20 to-blue-800/20',
        bgGradientNight: 'from-slate-900/90 via-indigo-950/90 to-slate-950/90',
        themeColor: 'sky',
      };
    case 71:
    case 73:
    case 75:
      return {
        code,
        label: 'Snowfall',
        description: 'Fresh snow flakes falling',
        iconName: 'Snowflake',
        emoji: '❄️',
        bgGradientDay: 'from-sky-200/30 via-indigo-200/20 to-blue-300/30',
        bgGradientNight: 'from-slate-900/80 via-indigo-900/80 to-slate-950/90',
        themeColor: 'sky',
      };
    case 77:
      return {
        code,
        label: 'Snow Grains',
        description: 'Fine ice crystals falling',
        iconName: 'Snowflake',
        emoji: '🌨️',
        bgGradientDay: 'from-sky-300/20 via-indigo-300/20 to-blue-400/20',
        bgGradientNight: 'from-slate-900/80 via-indigo-900/80 to-slate-950/90',
        themeColor: 'sky',
      };
    case 80:
    case 81:
    case 82:
      return {
        code,
        label: 'Rain Showers',
        description: 'Passing rain showers',
        iconName: 'CloudSunRain',
        emoji: '🌦️',
        bgGradientDay: 'from-blue-400/20 via-sky-500/20 to-indigo-600/20',
        bgGradientNight: 'from-slate-900/80 via-blue-950/80 to-indigo-950/90',
        themeColor: 'blue',
      };
    case 85:
    case 86:
      return {
        code,
        label: 'Snow Showers',
        description: 'Burst of snow showers',
        iconName: 'CloudSnow',
        emoji: '🌨️',
        bgGradientDay: 'from-blue-300/20 via-sky-400/20 to-slate-500/20',
        bgGradientNight: 'from-slate-900/80 via-blue-900/80 to-slate-950/90',
        themeColor: 'sky',
      };
    case 95:
    case 96:
    case 99:
      return {
        code,
        label: 'Thunderstorm',
        description: 'Lightning and heavy thunder',
        iconName: 'CloudLightning',
        emoji: '🌩️',
        bgGradientDay: 'from-purple-900/30 via-slate-800/30 to-indigo-900/40',
        bgGradientNight: 'from-slate-950/95 via-purple-950/95 to-black/95',
        themeColor: 'purple',
      };
    default:
      return {
        code,
        label: 'Fair Weather',
        description: 'Moderate weather conditions',
        iconName: 'Sun',
        emoji: '🌤️',
        bgGradientDay: 'from-sky-400/20 via-blue-400/20 to-indigo-500/20',
        bgGradientNight: 'from-slate-900/80 via-slate-800/80 to-indigo-950/80',
        themeColor: 'sky',
      };
  }
}

export function convertTemp(tempC: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

export function convertSpeed(speedKmh: number, unit: SpeedUnit): { value: number; label: string } {
  if (unit === 'mph') {
    return { value: Math.round(speedKmh * 0.621371), label: 'mph' };
  }
  if (unit === 'ms') {
    return { value: Math.round((speedKmh / 3.6) * 10) / 10, label: 'm/s' };
  }
  return { value: Math.round(speedKmh), label: 'km/h' };
}

export function formatDayName(dateStr: string, index: number): string {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatHourTime(timeStr: string): string {
  const date = new Date(timeStr);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function generateIntelligence(
  current: CurrentWeatherData,
  daily: DailyWeatherData,
  hourly: HourlyWeatherData
): WeatherIntelligence {
  const tempC = current.temperature_2m;
  const apparentC = current.apparent_temperature;
  const humidity = current.relative_humidity_2m;
  const windKmh = current.wind_speed_10m;
  const code = current.weather_code;
  const isDay = current.is_day;
  const maxUvToday = daily.uv_index_max[0] || 0;
  const maxRainProbToday = daily.precipitation_probability_max[0] || 0;

  // 1. OUTFIT RECOMMENDATIONS
  let warmthLevel: OutfitRecommendation['warmthLevel'] = 'Breathable / Mild';
  let layers = 'T-shirt or light breathable top';
  let footwear = 'Comfortable sneakers or breathable footwear';
  const accessories: string[] = [];

  if (tempC <= 0) {
    warmthLevel = 'Extreme Cold';
    layers = 'Heavy thermal base layer, thick sweater, and insulated winter parka';
    footwear = 'Insulated waterproof boots with warm wool socks';
    accessories.push('Winter gloves', 'Warm beanie hat', 'Thermal scarf');
  } else if (tempC <= 10) {
    warmthLevel = 'Heavy Warmth';
    layers = 'Long-sleeve shirt under a warm fleece jacket or winter coat';
    footwear = 'Closed-toe leather shoes or sturdy boots';
    accessories.push('Light beanie or cap', 'Gloves');
  } else if (tempC <= 18) {
    warmthLevel = 'Light Layering';
    layers = 'Comfortable shirt with a light jacket, cardigan, or hoodie';
    footwear = 'Casual sneakers or loafers';
  } else if (tempC <= 26) {
    warmthLevel = 'Breathable / Mild';
    layers = 'Light cotton T-shirt, polo, or linen shirt';
    footwear = 'Light sneakers, sandals, or breathable mesh shoes';
  } else {
    warmthLevel = 'Hot / Light';
    layers = 'Ultra-light, moisture-wicking short-sleeve shirt or tank top';
    footwear = 'Open sandals or light breathable footwear';
    accessories.push('Cooling towel', 'Handheld portable fan');
  }

  const umbrellaNeeded = maxRainProbToday > 40 || [51, 53, 55, 61, 63, 65, 80, 81, 82, 95].includes(code);
  if (umbrellaNeeded) {
    accessories.push('Sturdy Compact Umbrella', 'Water-resistant outer layer');
  }

  const sunProtectionNeeded = maxUvToday >= 4 && isDay === 1;
  if (sunProtectionNeeded) {
    accessories.push('UV Protection Sunglasses', 'Wide-brim hat or cap', 'SPF 30+ Sunscreen');
  }

  if (windKmh > 25) {
    accessories.push('Windbreaker jacket');
  }

  const outfitSummary =
    tempC > 25
      ? 'Warm & sunny conditions — dress light and stay hydrated!'
      : tempC < 10
      ? 'Chilly environment — layer up with warm outer coats.'
      : 'Pleasant temperature range — light outerwear is ideal.';

  const outfit: OutfitRecommendation = {
    summary: outfitSummary,
    layers,
    footwear,
    accessories,
    umbrellaNeeded,
    sunProtectionNeeded,
    warmthLevel,
  };

  // 2. ACTIVITY RATINGS
  const activities: ActivityRating[] = [];

  // Running / Jogging
  let runScore = 85;
  let runReason = 'Great conditions for a outdoor run.';
  let runTips = 'Hydrate well before starting.';
  if (tempC > 28) {
    runScore -= 30;
    runReason = 'High heat increases fatigue risks.';
    runTips = 'Run early in the morning or late evening to avoid heat peaks.';
  } else if (tempC < 5) {
    runScore -= 20;
    runReason = 'Chilly air might affect breathing.';
    runTips = 'Wear thermal compression clothes and warm up thoroughly.';
  }
  if (umbrellaNeeded) {
    runScore -= 45;
    runReason = 'Rain or slippery roads ahead.';
    runTips = 'Consider indoor treadmill training or wear rainproof gear.';
  }
  if (windKmh > 30) {
    runScore -= 25;
    runReason = 'High winds provide heavy drag.';
  }
  runScore = Math.max(10, Math.min(100, runScore));
  activities.push({
    name: 'Running & Jogging',
    category: 'Cardio',
    score: runScore,
    status: runScore >= 80 ? 'Optimal' : runScore >= 60 ? 'Good' : runScore >= 40 ? 'Moderate' : 'Unfavorable',
    iconName: 'Footprints',
    reason: runReason,
    tips: runTips,
  });

  // Cycling
  let bikeScore = 80;
  let bikeReason = 'Favorable weather for cycling trips.';
  let bikeTips = 'Check tire pressure and wear a helmet.';
  if (windKmh > 25) {
    bikeScore -= 35;
    bikeReason = 'Strong crosswinds make balance challenging.';
    bikeTips = 'Maintain low speeds and keep a firm grip on handlebars.';
  }
  if (umbrellaNeeded) {
    bikeScore -= 50;
    bikeReason = 'Wet roads reduce tire traction drastically.';
    bikeTips = 'Avoid sharp turns on wet surfaces.';
  }
  bikeScore = Math.max(10, Math.min(100, bikeScore));
  activities.push({
    name: 'Cycling & Biking',
    category: 'Sports',
    score: bikeScore,
    status: bikeScore >= 80 ? 'Optimal' : bikeScore >= 60 ? 'Good' : bikeScore >= 40 ? 'Moderate' : 'Unfavorable',
    iconName: 'Bike',
    reason: bikeReason,
    tips: bikeTips,
  });

  // Outdoor Sports / Picnic
  let parkScore = 90;
  let parkReason = 'Inviting ambient weather for parks and outdoor sports.';
  let parkTips = 'Bring a blanket and outdoor games.';
  if (umbrellaNeeded) {
    parkScore -= 60;
    parkReason = 'Rain or overcast dampens outdoor gatherings.';
    parkTips = 'Have a covered indoor contingency spot ready.';
  } else if (maxUvToday > 7) {
    parkScore -= 15;
    parkReason = 'High UV exposure during midday hours.';
    parkTips = 'Seek shade between 11 AM and 3 PM.';
  }
  parkScore = Math.max(10, Math.min(100, parkScore));
  activities.push({
    name: 'Picnic & Park Gathering',
    category: 'Leisure',
    score: parkScore,
    status: parkScore >= 80 ? 'Optimal' : parkScore >= 60 ? 'Good' : parkScore >= 40 ? 'Moderate' : 'Unfavorable',
    iconName: 'Trees',
    reason: parkReason,
    tips: parkTips,
  });

  // Stargazing / Night Activity
  let starScore = isDay ? 40 : 85;
  let starReason = isDay ? 'Daytime now — best enjoyed after sunset.' : 'Clear night sky conditions.';
  let starTips = 'Look towards areas away from city light pollution.';
  if ([2, 3, 45, 61, 63, 65, 80, 95].includes(code)) {
    starScore -= 50;
    starReason = 'Cloud cover or fog obstructs visibility.';
    starTips = 'Check clear sky hourly trends later in the week.';
  }
  starScore = Math.max(10, Math.min(100, starScore));
  activities.push({
    name: 'Stargazing / Night Sight',
    category: 'Night Outdoor',
    score: starScore,
    status: starScore >= 80 ? 'Optimal' : starScore >= 60 ? 'Good' : starScore >= 40 ? 'Moderate' : 'Unfavorable',
    iconName: 'Sparkles',
    reason: starReason,
    tips: starTips,
  });

  // 3. HEALTH & SAFETY WARNINGS
  const warnings: HealthSafetyWarning[] = [];

  if (maxUvToday >= 8) {
    warnings.push({
      id: 'uv-extreme',
      type: 'uv',
      severity: 'high',
      title: `Very High UV Index (${maxUvToday})`,
      description: 'Unprotected skin and eyes can burn rapidly. Risk of damage in under 15 minutes.',
      action: 'Apply SPF 50+ sunscreen every 2 hours, wear UV-blocking sunglasses, and seek shade.',
    });
  } else if (maxUvToday >= 6) {
    warnings.push({
      id: 'uv-mod',
      type: 'uv',
      severity: 'moderate',
      title: `Moderate to High UV (${maxUvToday})`,
      description: 'Sun exposure requires active protection during peak hours.',
      action: 'Wear a hat and apply sunscreen before heading outdoors.',
    });
  }

  if (windKmh >= 35) {
    warnings.push({
      id: 'wind-high',
      type: 'wind',
      severity: windKmh > 50 ? 'severe' : 'high',
      title: `Breezy / Strong Winds (${Math.round(windKmh)} km/h)`,
      description: 'Strong wind gusts may displace loose outdoor objects and impact driving stability.',
      action: 'Secure balcony furniture and hold onto umbrellas securely.',
    });
  }

  if (maxRainProbToday >= 70) {
    warnings.push({
      id: 'rain-high',
      type: 'rain',
      severity: 'high',
      title: `High Rain Chance (${maxRainProbToday}%)`,
      description: 'Precipitation is almost guaranteed today.',
      action: 'Keep a sturdy umbrella and raincoat readily accessible.',
    });
  }

  if (tempC >= 32 || apparentC >= 35) {
    warnings.push({
      id: 'heat-alert',
      type: 'temperature',
      severity: 'high',
      title: 'Heat Caution Advisory',
      description: 'High heat and humidity elevate dehydration and heat exhaustion risk.',
      action: 'Drink plenty of water, electrolytes, and stay in air-conditioned spaces.',
    });
  } else if (tempC <= 0) {
    warnings.push({
      id: 'freeze-alert',
      type: 'temperature',
      severity: 'high',
      title: 'Freezing Temperature Alert',
      description: 'Sub-zero temperatures pose frostbite and icy surface risks.',
      action: 'Protect exposed skin, guard against slippery ice, and insulate water pipes.',
    });
  }

  // Comfort Index Calculation
  let comfortLevel: WeatherIntelligence['comfortIndex']['level'] = 'Pleasant';
  let comfortLabel = 'Comfortable Ambient Air';
  let comfortDesc = 'Temperature and humidity levels are in the ideal human comfort zone.';

  if (humidity > 75 && tempC > 24) {
    comfortLevel = 'Muggy';
    comfortLabel = 'Muggy & Sticky';
    comfortDesc = 'High humidity makes the air feel significantly warmer and harder to sweat off.';
  } else if (humidity > 60 && tempC > 20) {
    comfortLevel = 'Humid';
    comfortLabel = 'Slightly Humid';
    comfortDesc = 'Moderate moisture in the air. Sweat evaporates somewhat slower.';
  } else if (humidity < 25) {
    comfortLevel = 'Dry';
    comfortLabel = 'Dry Air Environment';
    comfortDesc = 'Low air moisture can cause dry skin and throat irritation. Hydrate skin.';
  }

  return {
    outfit,
    activities,
    warnings,
    comfortIndex: {
      label: comfortLabel,
      description: comfortDesc,
      level: comfortLevel,
    },
  };
}
