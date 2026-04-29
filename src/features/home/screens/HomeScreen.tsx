import { StyleSheet, Text, View } from "react-native";
import { Screen } from "@/shared/ui/Screen";
import { colors } from "@/shared/constants/theme";

export function HomeScreen() {
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.title}>Expo React Native Workspace</Text>
        <Text style={styles.subtitle}>
          Arquitectura minimal por features lista para escalar.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
  },
});
