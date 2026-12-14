import { Pressable, ScrollView, View } from "react-native";
import Animated from "react-native-reanimated";

import { AppText } from "@/components/app-text";
import { motion, radius, spacing, useColors } from "@/theme";
import { dayOfMonth, formatLongDay, weekdayInitial } from "@/utils/date";
import { haptics } from "@/utils/haptics";

export type DayFilter = "all" | string;

/**
 * Horizontal day picker (weekday initial over the date). The selected chip
 * takes the accent; a dot marks days that already have plans.
 */
export function DayStrip({
  days,
  value,
  onChange,
  daysWithPlans,
}: {
  days: string[];
  value: DayFilter;
  onChange: (value: DayFilter) => void;
  daysWithPlans: Set<string>;
}) {
  const select = (next: DayFilter) => {
    if (next === value) return;
    haptics.select();
    onChange(next);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.xl }}
      style={{ marginHorizontal: -spacing.xl }}
      accessibilityRole="tablist"
    >
      <Chip selected={value === "all"} onPress={() => select("all")} label="All days" top="All" bottom="—" />
      {days.map((day) => (
        <Chip
          key={day}
          selected={value === day}
          onPress={() => select(day)}
          label={formatLongDay(day)}
          top={weekdayInitial(day)}
          bottom={dayOfMonth(day)}
          dot={daysWithPlans.has(day)}
        />
      ))}
    </ScrollView>
  );
}

function Chip({
  selected,
  onPress,
  label,
  top,
  bottom,
  dot,
}: {
  selected: boolean;
  onPress: () => void;
  label: string;
  top: string;
  bottom: string;
  dot?: boolean;
}) {
  const c = useColors();
  const fg = selected ? c.onAccent : c.ink;
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected }}>
      <Animated.View
        style={{
          width: 52,
          height: 72,
          borderRadius: radius.full,
          backgroundColor: selected ? c.accent : c.surfaceSunken,
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.xxs,
          transitionProperty: "backgroundColor",
          transitionDuration: motion.fast,
          transitionTimingFunction: motion.cssEaseOut,
        }}
      >
        <AppText variant="caption" color={selected ? c.onAccent : c.inkMuted}>
          {top}
        </AppText>
        <AppText variant="bodyStrong" color={fg} style={{ fontVariant: ["tabular-nums"] }}>
          {bottom}
        </AppText>
        <View
          style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: dot ? fg : "transparent",
          }}
        />
      </Animated.View>
    </Pressable>
  );
}
