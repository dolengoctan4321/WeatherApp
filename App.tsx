// App.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Platform, View, Text, ScrollView, RefreshControl, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import * as NavigationBar from "expo-navigation-bar";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";

import { useThemeColors } from "./src/hooks/useThemeColors";
import SearchBar from "./src/components/SearchBar";
import WeatherCard from "./src/components/WeatherCard";
import HourStrip from "./src/components/HourStrip";
import DayList from "./src/components/DayList";
import { getForecast } from "./src/api/openMeteo";
import { reverseGeocode } from "./src/api/openMeteo";
import type { Forecast, Place } from "./src/types";

export default function App() {
  const colors = useThemeColors();

  // Fallback if user denies permission
  const [place, setPlace] = useState<Place>({
    id: "default",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    latitude: 10.8231,
    longitude: 106.6297,
  });

  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  // Hide Android bottom bar (gesture pill may remain; OS-controlled)
  useEffect(() => {
    if (Platform.OS === "android") {
      (async () => {
        try {
          await NavigationBar.setVisibilityAsync("hidden");
          await NavigationBar.setBehaviorAsync("overlay-swipe");
          await NavigationBar.setBackgroundColorAsync("transparent");
          await NavigationBar.setButtonStyleAsync(colors.dark ? "light" : "dark");
        } catch {}
      })();
    }
  }, [colors.dark]);

  // Gradient tuple typing
  const gradient = useMemo(
    () =>
      colors.dark
        ? (["#0b1220", "#13213d", "#1c2e55"] as const)
        : (["#b9d7ff", "#d5e6ff", "#eaf2ff"] as const),
    [colors.dark]
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getForecast(place.latitude, place.longitude);
      setForecast(data);
    } finally {
      setLoading(false);
    }
  }, [place]);

const locateMe = useCallback(async () => {
  setLocating(true);
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return; // keep current place

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    const { latitude, longitude } = pos.coords;

    // Ask both providers in parallel
    const [appleLike, openMeteo] = await Promise.allSettled([
      Location.reverseGeocodeAsync({ latitude, longitude }),
      reverseGeocode(latitude, longitude),
    ]);

    // Prefer a city-ish label from expo-location
    let cityFromDevice: string | undefined;
    if (appleLike.status === "fulfilled") {
      const a = appleLike.value?.[0];
      cityFromDevice =
        a?.city || a?.subregion || a?.district || a?.region || a?.name || undefined;
    }

    const om = openMeteo.status === "fulfilled" ? openMeteo.value : null;

    const newPlace: Place = {
      id: om?.id ?? `gps:${latitude.toFixed(4)},${longitude.toFixed(4)}`,
      name: cityFromDevice ?? om?.name ?? place.name, // ✅ always a city-like name
      country: om?.country ?? (appleLike.status === "fulfilled" ? (appleLike.value?.[0]?.country ?? "") : ""),
      admin1: om?.admin1 ?? (appleLike.status === "fulfilled" ? (appleLike.value?.[0]?.region ?? undefined) : undefined),
      latitude,
      longitude,
    };

    setPlace(newPlace); // triggers fetch
  } catch {
    // ignore; keep current place
  } finally {
    setLocating(false);
  }
}, [place.name]);

  // Fetch when place changes
  useEffect(() => {
    load();
  }, [load]);

  // Try to auto-locate on first launch
  useEffect(() => {
    locateMe();
  }, [locateMe]);

  return (
    <LinearGradient colors={gradient} style={{ flex: 1 }}>
      <StatusBar hidden />

      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          refreshControl={
            <RefreshControl
              refreshing={loading || locating}
              onRefresh={() => (forecast ? load() : locateMe())}
              tintColor={colors.text}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 24, fontWeight: "800" }}>
              Weather
            </Text>

            <Pressable onPress={locateMe} hitSlop={10} style={{ padding: 4, borderRadius: 12 }}>
              <Ionicons
                name={locating ? ("locate" as any) : ("location-outline" as any)}
                size={22}
                color={colors.text}
              />
            </Pressable>
          </View>

          <SearchBar onPick={(p) => setPlace(p)} />

          {forecast && (
            <>
              <View style={{ height: 12 }} />
              <WeatherCard city={place.name} forecast={forecast} />
              <HourStrip hours={forecast.hourly} />
              <DayList days={forecast.daily} />
              <Text style={{ color: colors.sub, fontSize: 12, marginTop: 16 }}>
                Source: Open-Meteo (auto timezone, live JSON).
              </Text>
            </>
          )}
        </ScrollView>
      </View>
    </LinearGradient>
  );
}
