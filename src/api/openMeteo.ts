import { DayPoint, Forecast, HourPoint, Place } from "../types";

export async function searchPlaces(q: string): Promise<Place[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding failed");
  const data = await res.json();
  if (!data.results) return [];
  return data.results.map((r: any) => ({
    id: String(r.id ?? `${r.latitude},${r.longitude}`),
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude
  }));
}

export async function getForecast(lat: number, lon: number): Promise<Forecast> {
  const fieldsCurrent = ["temperature_2m","relative_humidity_2m","apparent_temperature","is_day","precipitation","weather_code","wind_speed_10m"].join(",");
  const fieldsHourly  = ["temperature_2m","precipitation_probability","weather_code"].join(",");
  const fieldsDaily   = ["weather_code","temperature_2m_max","temperature_2m_min","precipitation_sum"].join(",");

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=${fieldsCurrent}&hourly=${fieldsHourly}&daily=${fieldsDaily}&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather fetch failed");
  const data = await res.json();

  const current = {
    temperature: data.current?.temperature_2m,
    feelsLike: data.current?.apparent_temperature,
    humidity: data.current?.relative_humidity_2m,
    wind: data.current?.wind_speed_10m,
    isDay: Boolean(data.current?.is_day),
    code: data.current?.weather_code,
    precipitation: data.current?.precipitation
  };

  const hourly: HourPoint[] = (data.hourly?.time ?? []).map((t: string, i: number) => ({
    timeISO: t,
    temp: data.hourly.temperature_2m[i],
    code: data.hourly.weather_code[i],
    pop: data.hourly.precipitation_probability[i]
  }));

  const daily: DayPoint[] = (data.daily?.time ?? []).map((t: string, i: number) => ({
    dateISO: t,
    code: data.daily.weather_code[i],
    tMax: data.daily.temperature_2m_max[i],
    tMin: data.daily.temperature_2m_min[i],
    precipSum: data.daily.precipitation_sum[i]
  }));

  return { current, hourly, daily };
}

// Reverse geocode lat/lon → nearest city using Open-Meteo's JSON API
export async function reverseGeocode(lat: number, lon: number): Promise<Place | null> {
  const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const r = data?.results?.[0];
  if (!r) return null;
  return {
    id: String(r.id ?? `${r.latitude},${r.longitude}`),
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  };
}

