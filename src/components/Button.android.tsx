// Android version: a native Jetpack Compose (Material 3) button from Expo UI.
import PhotoIcon from "@expo/material-symbols/photo.xml";
import { Host } from "@expo/ui";
import {
  Button as ComposeButton,
  Icon,
  Row,
  Text,
  TextButton,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, height } from "@expo/ui/jetpack-compose/modifiers";

import { BUTTON_WIDTH, COLORS, type ButtonProps } from "./Button.types";

export default function Button({ label, theme, onPress }: ButtonProps) {
  const isPrimary = theme === "primary";
  const ButtonComponent = isPrimary ? ComposeButton : TextButton;

  return (
    <Host matchContents={{ vertical: true }} style={{ width: BUTTON_WIDTH }}>
      <ButtonComponent
        onClick={onPress}
        colors={{
          containerColor: isPrimary ? COLORS.yellow : "transparent",
          contentColor: isPrimary ? COLORS.dark : COLORS.white,
        }}
        modifiers={[fillMaxWidth(), height(56)]}
      >
        <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 8 }}>
          {isPrimary ? <Icon source={PhotoIcon} size={18} tint={COLORS.dark} /> : <></>}
          <Text style={{ fontSize: 16, fontWeight: isPrimary ? "600" : "400" }}>{label}</Text>
        </Row>
      </ButtonComponent>
    </Host>
  );
}
