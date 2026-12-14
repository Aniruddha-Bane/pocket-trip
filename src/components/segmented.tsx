import { Pressable, View } from "react-native";
import Animated from "react-native-reanimated";

import { motion, radius, spacing, useColors } from "@/theme";
import { haptics } from "@/utils/haptics";
import { AppText } from "./app-text";

/** Brand-styled segmented control on the canvas. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Spoken name for the whole group. */
  label: string;
}) {
  const c = useColors();
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      style={{
        flexDirection: "row",
        padding: spacing.xs,
        gap: spacing.xs,
        borderRadius: radius.full,
        backgroundColor: c.canvasRaised,
      }}
    >
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            style={{ flex: 1 }}
            onPress={() => {
              if (selected) return;
              haptics.select();
              onChange(o.value);
            }}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            aria-checked={selected}
          >
            <Animated.View
              style={{
                height: 36,
                borderRadius: radius.full,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: selected ? "#FFFFFF" : "rgba(255,255,255,0)",
                transitionProperty: "backgroundColor",
                transitionDuration: motion.fast,
                transitionTimingFunction: motion.cssEaseOut,
              }}
            >
              <AppText variant="label" color={selected ? "#1F1915" : c.onCanvas}>
                {o.label}
              </AppText>
            </Animated.View>
          </Pressable>
        );
      })}
    </View>
  );
}
