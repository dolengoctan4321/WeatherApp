// Map WMO code → icon name + label (minimal set, extend as you like)
export const codeToLabel: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Heavy showers",
  95: "Thunderstorm"
};

export function codeToIcon(code: number, isDay = true): string {
  // Ionicons names (from @expo/vector-icons/Ionicons)
  if ([0,1].includes(code)) return isDay ? "sunny-outline" : "moon-outline";
  if (code === 2) return "partly-sunny-outline";
  if (code === 3) return "cloud-outline";
  if ([45,48].includes(code)) return "cloudy-outline";
  if ([51,53,55,61,63,65,80,81].includes(code)) return "rainy-outline";
  if ([71,73,75].includes(code)) return "snow-outline";
  if (code === 95) return "thunderstorm-outline";
  return "cloud-outline";
}

export function labelFor(code: number): string {
  return codeToLabel[code] ?? "Unknown";
}
