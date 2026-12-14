import type { StyleProp, ViewStyle } from "react-native";

import { photo, radius, useColors } from "@/theme";
import { Icon, type IconName } from "./icon";
import { PressableScale } from "./pressable-scale";

/** Round 44pt icon-only button: raised on canvas, glass over photos, or paper. */
export function CircleButton({
  icon,
  label,
  onPress,
  variant = "canvas",
  style,
}: {
  icon: IconName;
  /** Spoken label — required because there is no visible text. */
  label: string;
  onPress: () => void;
  variant?: "canvas" | "glass" | "paper";
  style?: StyleProp<ViewStyle>;
}) {
  const c = useColors();
  const look = {
    canvas: { bg: c.canvasRaised, fg: c.onCanvas },
    glass: { bg: photo.glass, fg: photo.text },
    paper: { bg: "#FFFFFF", fg: "#1F1915" },
  }[variant];

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      scaleTo={0.92}
      style={[
        {
          width: 44,
          height: 44,
          borderRadius: radius.full,
          backgroundColor: look.bg,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      <Icon name={icon} size={18} color={look.fg} weight="semibold" />
    </PressableScale>
  );
}
