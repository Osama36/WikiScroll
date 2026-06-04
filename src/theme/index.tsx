import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";

export type ThemeColors = Record<string, string>;

export interface ThemeConfig {
  light: ThemeColors;
  dark: ThemeColors;
}

export interface ThemeContextValue {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setDark: () => void;
  setLight: () => void;
}

export const defaultThemes: ThemeConfig = {
  light: {
    background: "#FFFFFF",
    text: "#000000",
    tint: "#0a7ea4",
    card: "#F5F5F5",
    border: "#E0E0E0",
  },
  dark: {
    background: "#151718",
    text: "#ECEDEE",
    tint: "#0a7ea4",
    card: "#1E1E1E",
    border: "#333333",
  },
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  themes = defaultThemes,
}: {
  children: ReactNode;
  themes?: ThemeConfig;
}) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === "dark");

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const setDark = useCallback(() => setIsDark(true), []);
  const setLight = useCallback(() => setIsDark(false), []);

  const value = useMemo(
    () => ({
      colors: isDark ? themes.dark : themes.light,
      isDark,
      toggleTheme,
      setDark,
      setLight,
    }),
    [isDark, themes],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
