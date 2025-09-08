import React from "react";
import { View, Text } from "react-native";
import { DayPoint } from "../types";
import { useThemeColors } from "../hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import { codeToIcon, labelFor } from "../utils/weatherCode";

export default function DayList({ days }: { days: DayPoint[] }) {
  const { card, text, sub, border } = useThemeColors();

  return (
    <View style={{ marginTop: 16 }}>
      <Text style={{ color: text, fontWeight: "700", fontSize: 18, marginBottom: 8 }}>Next 7 days</Text>
      {days.slice(0, 7).map((d) => {
        const dt = new Date(d.dateISO);
        const wk = dt.toLocaleDateString(undefined, { weekday: "short" });
        return (
          <View key={d.dateISO} style={{
            backgroundColor: card, borderRadius: 14, padding: 12,
            borderWidth: 1, borderColor: border, flexDirection: "row",
            alignItems: "center", justifyContent: "space-between", marginBottom: 8
          }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Ionicons name={codeToIcon(d.code) as any} size={22} color={text} />
              <Text style={{ color: text, fontSize: 16, width: 110 }}>{wk} • {labelFor(d.code)}</Text>
            </View>
            <Text style={{ color: text, fontWeight: "700" }}>
              {Math.round(d.tMin)}° / {Math.round(d.tMax)}°
            </Text>
            <Text style={{ color: sub, width: 70, textAlign: "right" }}>
              {Math.round(d.precipSum ?? 0)} mm
            </Text>
          </View>
        );
      })}
    </View>
  );
}
