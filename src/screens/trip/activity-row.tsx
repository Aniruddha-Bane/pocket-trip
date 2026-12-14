import { Pressable, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { motion, radius, spacing, useColors } from "@/theme";
import type { Activity } from "@/types/trip";
import { formatTime } from "@/utils/date";

/**
 * One plan item. Tapping the row checks it off; the check fills in 160ms
 * (state indication). Long-press offers delete.
 */
export function ActivityRow({
  activity,
  first,
  meta,
  onToggle,
  onLongPress,
}: {
  activity: Activity;
  first: boolean;
  /** Extra context under the title, e.g. the trip name in Agenda. */
  meta?: string;
  onToggle: () => void;
  onLongPress: () => void;
}) {
  const c = useColors();
  const done = activity.completed;

  return (
    <Pressable
      onPress={onToggle}
      onLongPress={onLongPress}
      accessibilityRole="checkbox"
      aria-checked={done}
      accessibilityLabel={[activity.title, activity.time && formatTime(activity.time)].filter(Boolean).join(", ")}
      accessibilityHint="Double tap to toggle. Long press for more options."
      style={({ pressed }) => ({
        flexDirection: "row",
        gap: spacing.md,
        paddingVertical: spacing.md + spacing.xxs,
        paddingHorizontal: spacing.sm,
        marginHorizontal: -spacing.sm,
        borderRadius: radius.sm,
        backgroundColor: pressed ? c.surfaceSunken : "transparent",
      })}
    >
      {!first ? (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: spacing.sm + 28 + spacing.md,
            right: spacing.sm,
            height: StyleSheet.hairlineWidth,
            backgroundColor: c.separator,
          }}
        />
      ) : null}

      <Animated.View
        style={{
          width: 28,
          height: 28,
          borderRadius: radius.full,
          borderWidth: 1.5,
          borderColor: done ? c.accent : c.inkMuted,
          backgroundColor: done ? c.accent : "transparent",
          alignItems: "center",
          justifyContent: "center",
          transitionProperty: ["backgroundColor", "borderColor"],
          transitionDuration: motion.fast,
          transitionTimingFunction: motion.cssEaseOut,
        }}
      >
        <Animated.View
          style={{
            opacity: done ? 1 : 0,
            transform: [{ scale: done ? 1 : 0.6 }],
            transitionProperty: ["opacity", "transform"],
            transitionDuration: motion.fast,
            transitionTimingFunction: motion.cssEaseOut,
          }}
        >
          <Icon name="check" size={14} color={c.onAccent} weight="bold" />
        </Animated.View>
      </Animated.View>

      <View style={{ flex: 1, gap: spacing.xs, paddingTop: spacing.xxs }}>
        <AppText
          variant="bodyStrong"
          color={done ? c.inkMuted : c.ink}
          style={done ? { textDecorationLine: "line-through" } : undefined}
        >
          {activity.title}
        </AppText>
        {meta ? (
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
            <Icon name="pin" size={12} color={c.inkMuted} />
            <AppText variant="caption" color={c.inkMuted}>
              {meta}
            </AppText>
          </View>
        ) : null}
        {activity.notes ? (
          <AppText variant="subhead" color={c.inkMuted} numberOfLines={2}>
            {activity.notes}
          </AppText>
        ) : null}
      </View>

      {activity.time ? (
        <AppText variant="subhead" color={c.inkMuted} style={{ paddingTop: spacing.xxs, fontVariant: ["tabular-nums"] }}>
          {formatTime(activity.time)}
        </AppText>
      ) : null}
    </Pressable>
  );
}
