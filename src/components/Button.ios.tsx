// iOS version: a native SwiftUI button from Expo UI.
import { Host } from "@expo/ui";
import { Button as SwiftUIButton, HStack, Image, Text } from "@expo/ui/swift-ui";
import {
  buttonBorderShape,
  buttonStyle,
  controlSize,
  font,
  foregroundStyle,
  frame,
  tint,
} from "@expo/ui/swift-ui/modifiers";

import { BUTTON_WIDTH, COLORS, type ButtonProps } from "./Button.types";

export default function Button({ label, theme, onPress }: ButtonProps) {
  const isPrimary = theme === "primary";

  return (
    <Host matchContents={{ vertical: true }} style={{ width: BUTTON_WIDTH }}>
      <SwiftUIButton
        onPress={onPress}
        modifiers={[
          buttonStyle(isPrimary ? "borderedProminent" : "plain"),
          buttonBorderShape("roundedRectangle", 14),
          controlSize("large"),
          tint(COLORS.yellow),
        ]}
      >
        <HStack spacing={8} modifiers={[frame({ maxWidth: Infinity, minHeight: 32 })]}>
          {isPrimary ? <Image systemName="photo" size={18} color={COLORS.dark} /> : <></>}
          <Text
            modifiers={[
              foregroundStyle(isPrimary ? COLORS.dark : COLORS.white),
              font({ size: 16, weight: isPrimary ? "semibold" : "regular" }),
            ]}
          >
            {label}
          </Text>
        </HStack>
      </SwiftUIButton>
    </Host>
  );
}
