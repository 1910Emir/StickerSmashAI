import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { COLORS } from "./Button.types";

type Props = {
  onReset: () => void;
  onAddSticker: () => void;
  onSave: () => void;
  onShare: () => void;
};

// The row shown after a photo is chosen: "Reset" on the left, a round "+" in the
// middle, and "Save" and "Share" on the right.
export default function OptionButtons({ onReset, onAddSticker, onSave, onShare }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.side}>
        <Pressable
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          onPress={onReset}
          accessibilityRole="button"
          accessibilityLabel="Reset"
        >
          <MaterialIcons name="refresh" size={24} color={COLORS.white} />
          <Text style={styles.iconButtonLabel}>Reset</Text>
        </Pressable>
      </View>

      <View style={styles.circleBorder}>
        <Pressable
          style={({ pressed }) => [styles.circleButton, pressed && styles.pressed]}
          onPress={onAddSticker}
          accessibilityRole="button"
          accessibilityLabel="Add a sticker"
        >
          <MaterialIcons name="add" size={38} color={COLORS.dark} />
        </Pressable>
      </View>

      <View style={[styles.side, styles.sideRow]}>
        <Pressable
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          onPress={onSave}
          accessibilityRole="button"
          accessibilityLabel="Save"
        >
          <MaterialIcons name="save-alt" size={24} color={COLORS.white} />
          <Text style={styles.iconButtonLabel}>Save</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          onPress={onShare}
          accessibilityRole="button"
          accessibilityLabel="Share"
        >
          <MaterialIcons name="share" size={24} color={COLORS.white} />
          <Text style={styles.iconButtonLabel}>Share</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: 320,
    flexDirection: "row",
    alignItems: "center",
  },
  side: {
    flex: 1,
    alignItems: "center",
  },
  sideRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  iconButton: {
    alignItems: "center",
    padding: 8,
  },
  iconButtonLabel: {
    color: COLORS.white,
    marginTop: 4,
  },
  circleBorder: {
    width: 84,
    height: 84,
    borderWidth: 4,
    borderColor: COLORS.yellow,
    borderRadius: 42,
    padding: 3,
  },
  circleButton: {
    flex: 1,
    borderRadius: 42,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});
