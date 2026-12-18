import { BottomSheet, Column, RNHostView, Text } from "@expo/ui";
import { Image, type ImageSource } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";

import { COLORS } from "./Button.types";

const EMOJIS: ImageSource[] = [
  require("@/assets/images/emoji1.png"),
  require("@/assets/images/emoji2.png"),
  require("@/assets/images/emoji3.png"),
  require("@/assets/images/emoji4.png"),
  require("@/assets/images/emoji5.png"),
  require("@/assets/images/emoji6.png"),
];

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (emoji: ImageSource) => void;
};

export default function EmojiPicker({ isVisible, onClose, onSelect }: Props) {
  return (
    <BottomSheet isPresented={isVisible} onDismiss={onClose} containerColor={COLORS.background}>
      <Column spacing={16}>
        <Text textStyle={{ color: COLORS.white, fontSize: 18, fontWeight: "600" }}>
          Choose a sticker
        </Text>
        {/* The grid is made of React Native views, hosted inside the native sheet. */}
        <RNHostView matchContents={{ vertical: true }}>
          <View style={styles.grid}>
            {EMOJIS.map((emoji, index) => (
              <Pressable
                key={index}
                style={({ pressed }) => [styles.cell, pressed && styles.pressed]}
                onPress={() => {
                  onSelect(emoji);
                  onClose();
                }}
              >
                <Image source={emoji} style={styles.emoji} contentFit="contain" />
              </Pressable>
            ))}
          </View>
        </RNHostView>
      </Column>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingBottom: 24,
  },
  cell: {
    width: "33.333%",
    alignItems: "center",
    paddingVertical: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  emoji: {
    width: 90,
    height: 90,
  },
});
