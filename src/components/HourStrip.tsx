import React from "react";
import { ScrollView, Text, View } from "react-native";
import { HourPoint } from "../types";
import { useThemeColors } from "../hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import { codeToIcon } from "../utils/weatherCode";

export default function HourStrip({ hours }: { hours: HourPoint[] }) {
    const { card, text, sub } = useThemeColors();
    const first24 = hours.slice(0, 24);

    return (
        <View style={{ marginTop: 16 }}>
            <Text style={{ color: text, fontWeight: "700", fontSize: 18, marginBottom: 8 }}>
                Hourly
            </Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ columnGap: 12, paddingRight: 4 }}
            >
                {first24.map((item) => {
                    const t = new Date(item.timeISO);
                    const hr = t.getHours().toString().padStart(2, "0");
                    return (
                        <View
                            key={item.timeISO}
                            style={{
                                backgroundColor: card,
                                borderRadius: 14,
                                padding: 12,
                                alignItems: "center",
                                minWidth: 72,
                            }}
                        >
                            <Text style={{ color: sub, fontSize: 12 }}>{hr}:00</Text>
                            <Ionicons name={codeToIcon(item.code) as any} size={22} color={text} />
                            <Text style={{ color: text, fontWeight: "700", marginTop: 6 }}>
                                {Math.round(item.temp)}°
                            </Text>
                            <Text style={{ color: sub, fontSize: 12 }}>{item.pop ?? 0}%</Text>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
}
