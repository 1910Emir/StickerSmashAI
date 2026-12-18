import Constants from "expo-constants";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const BUILDER_NAME = "Ozodbek Amirullayev";
const APP_VERSION = Constants.expoConfig?.version ?? "1.0.0";

const STEPS = [
  "Tap “Choose a photo” to pick an image from your library, or “Use this photo” to start with the sample.",
  "Tap the round + button and choose an emoji to add it as a sticker. Add as many as you like.",
  "Drag a sticker to move it, and double-tap it to make it bigger or smaller.",
  "Tap Save to keep your creation in your photo library, or Share to send it to friends.",
];

export default function AboutScreen() {
  return (
    // On iOS, the first ScrollView in a native-tabs screen is automatically
    // inset so its content isn't hidden behind the tab bar.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>StickerSmash</Text>
      <Text style={styles.paragraph}>
        StickerSmash turns your photos into playful creations. Pick a photo, decorate it with
        emoji stickers, then save it or share it with your friends.
      </Text>

      <Text style={styles.heading}>How it works</Text>
      {STEPS.map((step, index) => (
        <View key={index} style={styles.step}>
          <Text style={styles.stepNumber}>{index + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      <Text style={styles.heading}>Made by</Text>
      <Text style={styles.paragraph}>
        Built by <Text style={styles.highlight}>{BUILDER_NAME}</Text> with Expo and React Native.
      </Text>

      <Text style={styles.heading}>Image credits</Text>
      <Text style={styles.small}>
        Sample photo: “Fawn and white Welsh Corgi puppy” by Huoadg5888, Wikimedia Commons (CC0).
      </Text>
      <Text style={styles.small}>
        Sticker emoji: Microsoft Fluent Emoji, © Microsoft Corporation, MIT License.
      </Text>

      <Text style={styles.version}>Version {APP_VERSION}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#25292e",
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    color: "#ffd33d",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  heading: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 28,
    marginBottom: 12,
  },
  paragraph: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
  },
  highlight: {
    color: "#ffd33d",
    fontWeight: "600",
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#ffd33d",
    color: "#25292e",
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 26,
    marginRight: 12,
    overflow: "hidden",
  },
  stepText: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
  },
  small: {
    color: "#b0b4ba",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  version: {
    color: "#b0b4ba",
    fontSize: 13,
    marginTop: 28,
  },
});
