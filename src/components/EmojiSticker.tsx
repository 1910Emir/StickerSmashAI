import { Image, type ImageSource } from "expo-image";
import { StyleSheet } from "react-native";
import {
  GestureDetector,
  usePanGesture,
  useSimultaneousGestures,
  useTapGesture,
} from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

type Props = {
  stickerSource: ImageSource;
  /** Size of the sticker before it is enlarged. */
  imageSize: number;
  /** Size of the photo, so the sticker can't be dragged off it. */
  boundsWidth: number;
  boundsHeight: number;
};

const SPRING = { damping: 18, stiffness: 200 };

// A sticker that starts in the middle of the photo. Drag it to move it;
// double-tap it to toggle between its normal size and twice that size.
export default function EmojiSticker({ stickerSource, imageSize, boundsWidth, boundsHeight }: Props) {
  const size = useSharedValue(imageSize);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // The sticker's center may go anywhere on the photo, up to its edges.
  const maxX = boundsWidth / 2;
  const maxY = boundsHeight / 2;

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      "worklet";
      const target = size.value < imageSize * 1.5 ? imageSize * 2 : imageSize;
      size.value = withSpring(target, SPRING);
    },
  });

  const drag = usePanGesture({
    onUpdate: (event) => {
      "worklet";
      translateX.value = Math.min(maxX, Math.max(-maxX, translateX.value + event.changeX));
      translateY.value = Math.min(maxY, Math.max(-maxY, translateY.value + event.changeY));
    },
  });

  const gesture = useSimultaneousGestures(drag, doubleTap);

  // Size is animated as width/height (not a scale transform), so the emoji
  // stays sharp when it is enlarged.
  const animatedStyle = useAnimatedStyle(() => ({
    width: size.value,
    height: size.value,
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={animatedStyle}>
        <Image source={stickerSource} style={styles.image} contentFit="contain" />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: "100%",
  },
});
