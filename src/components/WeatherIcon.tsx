import React from 'react';
import {
  Sun,
  Moon,
  SunMedium,
  MoonStar,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudHail,
  CloudRain,
  CloudRainWind,
  Snowflake,
  CloudSunRain,
  CloudSnow,
  CloudLightning,
  Sparkles,
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Compass,
  Footprints,
  Bike,
  Trees,
  ShieldAlert,
  Umbrella,
  Shirt,
  HeartPulse,
} from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, className = 'w-6 h-6', size }) => {
  const props = { className, size };

  switch (name) {
    case 'Sun':
      return <Sun {...props} />;
    case 'Moon':
      return <Moon {...props} />;
    case 'SunMedium':
      return <SunMedium {...props} />;
    case 'MoonStar':
      return <MoonStar {...props} />;
    case 'CloudSun':
      return <CloudSun {...props} />;
    case 'CloudMoon':
      return <CloudMoon {...props} />;
    case 'Cloud':
      return <Cloud {...props} />;
    case 'CloudFog':
      return <CloudFog {...props} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...props} />;
    case 'CloudHail':
      return <CloudHail {...props} />;
    case 'CloudRain':
      return <CloudRain {...props} />;
    case 'CloudRainWind':
      return <CloudRainWind {...props} />;
    case 'Snowflake':
      return <Snowflake {...props} />;
    case 'CloudSunRain':
      return <CloudSunRain {...props} />;
    case 'CloudSnow':
      return <CloudSnow {...props} />;
    case 'CloudLightning':
      return <CloudLightning {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'Wind':
      return <Wind {...props} />;
    case 'Droplets':
      return <Droplets {...props} />;
    case 'Eye':
      return <Eye {...props} />;
    case 'Thermometer':
      return <Thermometer {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Footprints':
      return <Footprints {...props} />;
    case 'Bike':
      return <Bike {...props} />;
    case 'Trees':
      return <Trees {...props} />;
    case 'ShieldAlert':
      return <ShieldAlert {...props} />;
    case 'Umbrella':
      return <Umbrella {...props} />;
    case 'Shirt':
      return <Shirt {...props} />;
    case 'HeartPulse':
      return <HeartPulse {...props} />;
    default:
      return <Sun {...props} />;
  }
};
