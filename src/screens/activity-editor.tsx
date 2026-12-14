import { router, Stack } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import Animated from "react-native-reanimated";

import { AppText } from "@/components/app-text";
import { DateField } from "@/components/date-field";
import { HeaderButton } from "@/components/header-button";
import { Icon } from "@/components/icon";
import { TextField } from "@/components/text-field";
import { useTrip, useTrips } from "@/store/trips";
import { gutter, motion, radius, spacing, useColors } from "@/theme";
import { dayOfMonth, formatLongDay, tripDays, weekdayInitial } from "@/utils/date";
import { haptics } from "@/utils/haptics";

/** Add an activity to a trip, or edit one when activityId is given. */
export function ActivityEditor({
  tripId,
  initialDate,
  activityId,
}: {
  tripId: string;
  initialDate?: string;
  activityId?: string;
}) {
  const c = useColors();
  const trip = useTrip(tripId);
  const { addActivity, updateActivity } = useTrips();
  const existing = trip?.activities.find((a) => a.id === activityId);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [date, setDate] = useState<string | undefined>(existing ? existing.date : initialDate);
  const [time, setTime] = useState<string | undefined>(existing?.time);
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [showErrors, setShowErrors] = useState(false);

  if (!trip) return null;
  const days = tripDays(trip.startDate, trip.endDate);
  const titleError = showErrors && !title.trim() ? "Give the activity a name." : undefined;

  const save = () => {
    if (!title.trim()) {
      setShowErrors(true);
      haptics.error();
      return;
    }
    const fields = { title: title.trim(), date, time, notes: notes.trim() || undefined };
    if (existing) updateActivity(trip.id, existing.id, fields);
    else addActivity(trip.id, fields);
    haptics.success();
    router.back();
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: existing ? "Edit activity" : "New activity",
          headerLeft:
            process.env.EXPO_OS === "ios"
              ? () => <HeaderButton title="Cancel" color={c.ink} onPress={() => router.back()} />
              : undefined,
          headerRight: () => <HeaderButton title={existing ? "Save" : "Add"} color={c.ink} strong onPress={save} />,
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{ padding: gutter, paddingBottom: spacing.xxxl, gap: spacing.xl }}
      >
        <TextField
          label="What"
          placeholder="Dinner at Time Out Market"
          value={title}
          onChangeText={setTitle}
          error={titleError}
          autoFocus={!existing}
          returnKeyType="done"
          maxLength={80}
        />

        <View style={{ gap: spacing.sm }}>
          <AppText variant="label" color={c.inkMuted}>
            Day
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={{ marginHorizontal: -gutter }}
            contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: gutter }}
          >
            <DayChip label="Anytime" top="Any" bottom="—" selected={!date} onPress={() => setDate(undefined)} />
            {days.map((d) => (
              <DayChip
                key={d}
                label={formatLongDay(d)}
                top={weekdayInitial(d)}
                bottom={dayOfMonth(d)}
                selected={date === d}
                onPress={() => setDate(d)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={{ gap: spacing.sm }}>
          <AppText variant="label" color={c.inkMuted}>
            Time
          </AppText>
          {time ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
              <View style={{ flex: 1 }}>
                <DateField label="Starts at" icon="clock" mode="time" value={time} onChange={setTime} />
              </View>
              <Pressable
                onPress={() => setTime(undefined)}
                accessibilityRole="button"
                accessibilityLabel="Remove time"
                hitSlop={8}
                style={({ pressed }) => ({
                  width: 44,
                  height: 44,
                  borderRadius: radius.full,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: pressed ? c.surfaceSunken : "transparent",
                })}
              >
                <Icon name="close" size={16} color={c.inkMuted} />
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={() => setTime("09:00")}
              accessibilityRole="button"
              accessibilityLabel="Add a time"
              style={({ pressed }) => ({
                minHeight: 54,
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.md,
                paddingHorizontal: spacing.lg,
                borderRadius: radius.md,
                borderCurve: "continuous",
                backgroundColor: c.surfaceSunken,
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <Icon name="clock" size={18} color={c.inkMuted} />
              <AppText variant="body" color={c.inkMuted} style={{ flex: 1 }}>
                Add a time
              </AppText>
              <Icon name="add" size={16} color={c.inkMuted} />
            </Pressable>
          )}
        </View>

        <TextField
          label="Notes"
          placeholder="Booking reference, address, who's coming…"
          value={notes}
          onChangeText={setNotes}
          multiline
          maxLength={280}
        />
      </ScrollView>
    </>
  );
}

function DayChip({
  label,
  top,
  bottom,
  selected,
  onPress,
}: {
  label: string;
  top: string;
  bottom: string;
  selected: boolean;
  onPress: () => void;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={() => {
        if (!selected) haptics.select();
        onPress();
      }}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
    >
      <Animated.View
        style={{
          width: 52,
          height: 64,
          borderRadius: radius.full,
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.xxs,
          backgroundColor: selected ? c.accent : c.surfaceSunken,
          transitionProperty: "backgroundColor",
          transitionDuration: motion.fast,
          transitionTimingFunction: motion.cssEaseOut,
        }}
      >
        <AppText variant="caption" color={selected ? c.onAccent : c.inkMuted}>
          {top}
        </AppText>
        <AppText variant="bodyStrong" color={selected ? c.onAccent : c.ink} style={{ fontVariant: ["tabular-nums"] }}>
          {bottom}
        </AppText>
      </Animated.View>
    </Pressable>
  );
}
