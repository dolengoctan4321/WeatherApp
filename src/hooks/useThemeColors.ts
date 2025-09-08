import { useColorScheme } from "react-native";

export function useThemeColors() {
  const scheme = useColorScheme();
  const dark = scheme === "dark";
  return {
    dark,
    bg: dark ? "#0b1220" : "#eaf2ff",
    card: dark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.7)",
    text: dark ? "#e9eefb" : "#0b1220",
    sub: dark ? "#a6b3d6" : "#3b4a6b",
    border: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)"
  };
}
