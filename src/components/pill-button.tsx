import type { StyleProp, ViewStyle } from "react-native";

import { photo, radius, spacing, useColors } from "@/theme";
import { AppText } from "./app-text";
import { Icon, type IconName } from "./icon";
import { PressableScale } from "./pressable-scale";

type Variant = "paper" | "accent" | "glass";
type Size = "md" | "lg";

/** Capsule button — the app's primary call to action. */
export function PillButton({
  title,
  onPress,
  variant = "paper",
  size = "md",
  icon,
  disabled,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useColors();
  const look = {
    paper: { bg: "#FFFFFF", fg: "#1F1915" }, // stays white on photos and canvas in both modes
    accent: { bg: c.accent, fg: c.onAccent },
    glass: { bg: photo.glass, fg: photo.text },
  }[variant];
  const height = size === "lg" ? 58 : 46;

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      style={[
        {
          height,
          paddingHorizontal: size === "lg" ? spacing.xl : spacing.lg + spacing.xs,
          borderRadius: radius.full,
          backgroundColor: look.bg,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.sm,
          opacity: disabled ? 0.45 : 1,
        },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={18} color={look.fg} weight="semibold" /> : null}
      <AppText variant="bodyStrong" color={look.fg}>
        {title}
      </AppText>
    </PressableScale>
  );
}
