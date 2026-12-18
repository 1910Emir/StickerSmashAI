// Web version. iOS and Android use the native versions in Button.ios.tsx and Button.android.tsx.
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Pressable, StyleSheet, Text } from "react-native";

import { BUTTON_WIDTH, COLORS, type ButtonProps } from "./Button.types";

export default function Button({ label, theme, onPress }: ButtonProps) {
  const isPrimary = theme === "primary";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isPrimary && styles.primaryButton,
        pressed && styles.pressed,
      ]}
    >
      {isPrimary && (
        <FontAwesome name="picture-o" size={18} color={COLORS.dark} style={styles.icon} />
      )}
      <Text style={[styles.label, isPrimary && styles.primaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_WIDTH,
    height: 56,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: COLORS.yellow,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    color: COLORS.white,
    fontSize: 16,
  },
  primaryLabel: {
    color: COLORS.dark,
    fontWeight: "600",
  },
});
