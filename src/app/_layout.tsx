import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const BACKGROUND = "#25292e";
const TEXT = "#fff";
const SELECTED = "#ffd33d";

export default function TabLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: BACKGROUND }}>
      {/* Light status bar text (clock, battery) so it reads on the dark background. */}
      <StatusBar style="light" />
      <NativeTabs
        backgroundColor={BACKGROUND}
        tintColor={SELECTED}
        iconColor={{ default: TEXT, selected: SELECTED }}
        labelStyle={{ default: { color: TEXT }, selected: { color: SELECTED } }}
        // Android: the pill behind the selected icon
        indicatorColor="#3a3f47"
      >
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "house", selected: "house.fill" }}
            md="home"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="about">
          <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "info.circle", selected: "info.circle.fill" }}
            md="info"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </GestureHandlerRootView>
  );
}
