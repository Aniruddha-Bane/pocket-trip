import { Pressable, type ColorValue } from "react-native";

import { spacing } from "@/theme";
import { AppText } from "./app-text";

/** Text action for a navigation bar: Cancel / Save. */
export function HeaderButton({
  title,
  onPress,
  color,
  strong,
}: {
  title: string;
  onPress: () => void;
  color: ColorValue;
  strong?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      hitSlop={12}
      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, paddingHorizontal: spacing.xs })}
    >
      <AppText variant={strong ? "bodyStrong" : "body"} color={color}>
        {title}
      </AppText>
    </Pressable>
  );
}
