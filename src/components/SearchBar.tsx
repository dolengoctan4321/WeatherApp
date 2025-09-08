import React, { useMemo, useState } from "react";
import { View, TextInput, FlatList, Pressable, Text } from "react-native";
import debounce from "lodash.debounce";
import { searchPlaces } from "../api/openMeteo";
import { Place } from "../types";
import { useThemeColors } from "../hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";

type Props = { onPick: (p: Place) => void };

export default function SearchBar({ onPick }: Props) {
    const { card, text, sub, border } = useThemeColors();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Place[]>([]);

    const runSearch = async (q: string) => {
        if (!q.trim()) return setResults([]);
        try { setResults(await searchPlaces(q.trim())); } catch { }
    };
    const debounced = useMemo(() => debounce(runSearch, 300), []);

    return (
        <View style={{ gap: 8 }}>
            <View style={{
                flexDirection: "row", alignItems: "center",
                backgroundColor: card, borderRadius: 16, paddingHorizontal: 12
            }}>
                <Ionicons name="search" size={20} color={sub} />
                <TextInput
                    value={query}
                    onChangeText={(t) => { setQuery(t); debounced(t); }}
                    placeholder="Search city…"
                    placeholderTextColor={sub}
                    style={{ flex: 1, color: text, paddingVertical: 12, marginLeft: 8, fontSize: 16 }}
                    autoCorrect={false}
                    autoCapitalize="words"
                />
                {query ? (
                    <Pressable onPress={() => { setQuery(""); setResults([]); }}>
                        <Ionicons name="close" size={18} color={sub} />
                    </Pressable>
                ) : null}
            </View>
            {results.length > 0 && (
                <View
                    style={{
                        backgroundColor: card,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: border,
                        overflow: "hidden",
                    }}
                >
                    {results.map((item) => (
                        <Pressable
                            key={item.id}
                            onPress={() => {
                                onPick(item);
                                setQuery("");
                                setResults([]);
                            }}
                            style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: border }}
                        >
                            <Text style={{ color: text, fontSize: 16 }}>
                                {item.name}{item.admin1 ? `, ${item.admin1}` : ""}, {item.country}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            )}
        </View>
    );
}
