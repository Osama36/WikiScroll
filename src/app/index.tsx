import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Index() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {JSON.stringify(colors, null, 2)}
      </Text>
      <ThemeSwitcher />
    </View>
  );
}

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
      gap: 24,
    },
    text: {
      color: colors.text,
      fontSize: 14,
      fontFamily: "monospace",
    },
  });
