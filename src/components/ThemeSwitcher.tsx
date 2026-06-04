import { Pressable, Text, type ViewStyle } from "react-native";
import { useTheme } from "@/theme";

interface ThemeSwitcherProps {
  style?: ViewStyle;
}

export default function ThemeSwitcher({ style }: ThemeSwitcherProps) {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      style={({ pressed }) => [
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderWidth: 1,
          paddingHorizontal: 16,
          paddingVertical: 10,
          borderRadius: 8,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <Text style={{ color: colors.text, fontSize: 15 }}>
        {isDark ? "☀️ Light" : "🌙 Dark"}
      </Text>
    </Pressable>
  );
}
