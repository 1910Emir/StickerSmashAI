import { Image, type ImageSource } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { Asset, usePermissions } from "expo-media-library";
import * as Sharing from "expo-sharing";
import { type ComponentRef, useRef, useState } from "react";
import { Alert, Platform, StyleSheet, View } from "react-native";
// Gesture Handler's ScrollView lets the sticker's drag win over scrolling.
import { ScrollView } from "react-native-gesture-handler";
import { captureRef } from "react-native-view-shot";

import Button from "@/components/Button";
import EmojiPicker from "@/components/EmojiPicker";
import EmojiSticker from "@/components/EmojiSticker";
import OptionButtons from "@/components/OptionButtons";

const PlaceholderImage = require("@/assets/images/background-image.png");

const PHOTO_WIDTH = 320;
const PHOTO_HEIGHT = 440;
const STICKER_SIZE = 100;

type PlacedSticker = { id: number; source: ImageSource };

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState(false);
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);

  // Each pick adds a new sticker on top of the others; existing ones stay where they are.
  const addSticker = (source: ImageSource) => {
    setStickers((current) => [...current, { id: Date.now(), source }]);
  };
  const photoRef = useRef<ComponentRef<typeof View>>(null);
  // Saving only needs permission to add photos, not to read the whole library.
  const [permission, requestPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ["photo"],
  });

  const pickImageAsync = async () => {
    // Picking images from the library doesn't need a permission prompt.
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    // If the picker was canceled, keep showing the current photo and buttons.
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
    }
  };

  const onSaveImageAsync = async () => {
    if (Platform.OS === "web") {
      // In a browser there's no photo library: capture a JPEG data URI and download it.
      try {
        const dataUrl = await captureRef(photoRef, {
          format: "jpg",
          quality: 0.95,
          result: "data-uri",
        });
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "sticker-smash.jpeg";
        link.click();
      } catch (error) {
        console.error(error);
        window.alert("Something went wrong while saving the image.");
      }
      return;
    }

    try {
      // Ask for permission the first time (or if it hasn't been granted yet).
      let granted = permission?.granted ?? false;
      if (!granted) {
        granted = (await requestPermission()).granted;
      }
      if (!granted) {
        Alert.alert(
          "Permission needed",
          "Allow access to your photos in Settings to save images."
        );
        return;
      }

      // Capture only the photo and its stickers, not the whole screen.
      const uri = await captureRef(photoRef, { format: "png", quality: 1 });
      await Asset.create(uri);
      Alert.alert("Saved!", "The image was saved to your photo library.");
    } catch (error) {
      console.error(error);
      Alert.alert("Couldn't save", "Something went wrong while saving the image.");
    }
  };

  const onShareImageAsync = async () => {
    try {
      if (Platform.OS === "web") {
        // Browsers can share files through the Web Share API, where supported.
        const dataUrl = await captureRef(photoRef, {
          format: "jpg",
          quality: 0.95,
          result: "data-uri",
        });
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], "sticker-smash.jpeg", { type: "image/jpeg" });
        if (!navigator.canShare?.({ files: [file] })) {
          window.alert("Sharing isn't supported in this browser. Use Save to download the image instead.");
          return;
        }
        await navigator.share({ files: [file], title: "My StickerSmash creation" });
        return;
      }

      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert("Sharing isn't available", "This device can't open the share sheet.");
        return;
      }
      // Capture only the photo and its stickers, then open the system share sheet.
      const uri = await captureRef(photoRef, { format: "png", quality: 1 });
      await Sharing.shareAsync(uri, {
        mimeType: "image/png",
        UTI: "public.png",
        dialogTitle: "Share your creation",
      });
    } catch (error) {
      // Closing the browser share dialog without sharing isn't an error worth showing.
      if (error instanceof Error && error.name === "AbortError") return;
      console.error(error);
      if (Platform.OS === "web") {
        window.alert("Something went wrong while sharing the image.");
      } else {
        Alert.alert("Couldn't share", "Something went wrong while sharing the image.");
      }
    }
  };

  return (
    <View style={styles.screen}>
      {/* On iOS, the first ScrollView in a native-tabs screen is automatically
          inset so its content isn't hidden behind the tab bar. */}
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.container}
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={styles.imageContainer}>
          {/* overflow: hidden keeps the stickers inside the photo's rounded corners. */}
          <View ref={photoRef} collapsable={false} style={styles.photo}>
            <Image
              source={selectedImage ? { uri: selectedImage } : PlaceholderImage}
              style={styles.image}
              contentFit="cover"
            />
            {stickers.map((sticker) => (
              // Each sticker gets its own layer and starts centered at its normal size.
              <View key={sticker.id} style={styles.stickerLayer} pointerEvents="box-none">
                <EmojiSticker
                  stickerSource={sticker.source}
                  imageSize={STICKER_SIZE}
                  boundsWidth={PHOTO_WIDTH}
                  boundsHeight={PHOTO_HEIGHT}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          {showAppOptions ? (
            <OptionButtons
              onReset={() => setShowAppOptions(false)}
              onAddSticker={() => setIsPickerVisible(true)}
              onSave={onSaveImageAsync}
              onShare={onShareImageAsync}
            />
          ) : (
            <>
              <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
              <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
            </>
          )}
        </View>
      </ScrollView>

      <EmojiPicker
        isVisible={isPickerVisible}
        onClose={() => setIsPickerVisible(false)}
        onSelect={addSticker}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#25292e",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 24,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
  },
  photo: {
    width: PHOTO_WIDTH,
    height: PHOTO_HEIGHT,
    borderRadius: 18,
    overflow: "hidden",
  },
  image: {
    width: PHOTO_WIDTH,
    height: PHOTO_HEIGHT,
  },
  stickerLayer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 24,
  },
});
