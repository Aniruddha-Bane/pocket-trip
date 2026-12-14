import { View, type ColorValue } from "react-native";

import { motion, radius } from "@/theme";
import Animated from "react-native-reanimated";

/**
 * Thin progress track. The fill is absolutely positioned with no children,
 * so animating its width doesn't re-lay-out anything around it.
 */
export function ProgressBar({
  value,
  trackColor,
  fillColor,
  height = 4,
}: {
  /** 0..1 */
  value: number;
  trackColor: ColorValue;
  fillColor: string;
  height?: number;
}) {
  const pct = `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%` as const;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={{ height, borderRadius: radius.full, backgroundColor: trackColor, overflow: "hidden" }}
    >
      <Animated.View
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: pct,
          borderRadius: radius.full,
          backgroundColor: fillColor,
          transitionProperty: "width",
          transitionDuration: motion.base,
          transitionTimingFunction: motion.cssEaseOut,
        }}
      />
    </View>
  );
}
