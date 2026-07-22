import { ForecastResponse, GeocodingResponse, LocationItem } from '../types/weather';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchLocations(query: string): Promise<LocationItem[]> {
  if (!query || query.trim().length < 2) return [];

  try {
    const response = await fetch(
      `${GEOCODING_BASE_URL}?name=${encodeURIComponent(query.trim())}&count=8&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error(`Geocoding failed with status ${response.status}`);
    }

    const data: GeocodingResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching location suggestions:', error);
    return [];
  }
}

export async function getWeatherData(lat: number, lon: number): Promise<ForecastResponse> {
  const url = `${FORECAST_BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_sum,precipitation_probability_max,sunrise,sunset&timezone=auto`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather service responded with status ${response.status}`);
    }
    const data: ForecastResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw new Error('Unable to connect to weather servers. Please check your network connection.');
  }
}

export async function reverseGeocode(lat: number, lon: number): Promise<LocationItem> {
  try {
    // Attempt reverse lookup via bigdatacloud free client-side API
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    );
    if (response.ok) {
      const data = await response.json();
      const city = data.city || data.locality || data.principalSubdivision || 'Current Location';
      const country = data.countryName || '';
      return {
        id: Date.now(),
        name: city,
        latitude: lat,
        longitude: lon,
        country: country,
        admin1: data.principalSubdivision || '',
      };
    }
  } catch (err) {
    console.warn('Reverse geocode fallback activated:', err);
  }

  return {
    id: Date.now(),
    name: 'Current Location',
    latitude: lat,
    longitude: lon,
    country: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
  };
}
