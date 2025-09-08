import React from "react";
import { View, Text } from "react-native";
import { Forecast } from "../types";
import { useThemeColors } from "../hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import { codeToIcon, labelFor } from "../utils/weatherCode";

type Props = { city: string; forecast: Forecast };

export default function WeatherCard({ city, forecast }: Props) {
  const { card, sub, text, border } = useThemeColors();
  const iName = codeToIcon(forecast.current.code, forecast.current.isDay);

  return (
    <View style={{
      backgroundColor: card, borderRadius: 20, padding: 16,
      borderWidth: 1, borderColor: border
    }}>
      <Text style={{ color: sub, fontSize: 14, marginBottom: 2 }}>Now in</Text>
      <Text style={{ color: text, fontSize: 24, fontWeight: "700" }}>{city}</Text>

      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 12 }}>
        <Ionicons name={iName as any} size={42} color={text} />
        <Text style={{ color: text, fontSize: 48, fontWeight: "800", marginLeft: 8 }}>
          {Math.round(forecast.current.temperature)}°
        </Text>
      </View>

      <Text style={{ color: sub, fontSize: 16, marginTop: 4 }}>
        {labelFor(forecast.current.code)} · Feels {Math.round(forecast.current.feelsLike)}°
      </Text>

      <View style={{ flexDirection: "row", gap: 16, marginTop: 12 }}>
        <Stat label="Humidity" value={`${forecast.current.humidity}%`} />
        <Stat label="Wind" value={`${Math.round(forecast.current.wind)} km/h`} />
        <Stat label="Precip" value={`${forecast.current.precipitation ?? 0} mm`} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const { sub, text } = useThemeColors();
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ color: sub, fontSize: 12 }}>{label}</Text>
      <Text style={{ color: text, fontSize: 16, fontWeight: "700" }}>{value}</Text>
    </View>
  );
}
