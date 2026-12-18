export type ButtonProps = {
  label: string;
  /** "primary" is the prominent yellow button with an icon; omit it for a plain text button. */
  theme?: "primary";
  onPress?: () => void;
};

export const COLORS = {
  background: "#25292e",
  yellow: "#ffd33d",
  dark: "#25292e",
  white: "#fff",
};

export const BUTTON_WIDTH = 320;
