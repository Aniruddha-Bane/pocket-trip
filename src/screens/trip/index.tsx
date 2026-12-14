import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, View, useWindowDimensions } from "react-native";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { ProgressBar } from "@/components/progress-bar";
import { tripProgress, useTrip, useTrips } from "@/store/trips";
import { gutter, photo, radius, spacing, useColors } from "@/theme";
import type { Activity, Trip } from "@/types/trip";
import { countdownLabel, formatLongDay, formatRange, tripDays, tripLength } from "@/utils/date";
import { haptics } from "@/utils/haptics";
import { ActivityRow } from "./activity-row";
import { DayStrip, type DayFilter } from "./day-strip";

export function TripDetail({ tripId }: { tripId: string }) {
  const trip = useTrip(tripId);
  const c = useColors();

  if (!trip) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: gutter }}>
        <AppText variant="body" color={c.onCanvasMuted}>
          This trip no longer exists.
        </AppText>
      </View>
    );
  }
  return <TripDetailContent trip={trip} />;
}

function TripDetailContent({ trip }: { trip: Trip }) {
  const c = useColors();
  const { height } = useWindowDimensions();
  const { deleteTrip, toggleActivity, deleteActivity } = useTrips();
  const [day, setDay] = useState<DayFilter>("all");

  const days = tripDays(trip.startDate, trip.endDate);
  const { done, total } = tripProgress(trip);
  const length = tripLength(trip.startDate, trip.endDate);
  const groups = groupActivities(trip.activities, days, day);
  const daysWithPlans = new Set(trip.activities.map((a) => a.date).filter((d): d is string => !!d));

  const confirmDeleteTrip = () =>
    Alert.alert(`Delete ${trip.destination}?`, "This removes the trip and its whole plan.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete trip",
        style: "destructive",
        onPress: () => {
          router.back();
          deleteTrip(trip.id);
        },
      },
    ]);

  const tripMenu = () =>
    Alert.alert(trip.destination, undefined, [
      { text: "Edit trip", onPress: () => router.push({ pathname: "/trip/editor", params: { id: trip.id } }) },
      { text: "Delete trip", style: "destructive", onPress: confirmDeleteTrip },
      { text: "Cancel", style: "cancel" },
    ]);

  const activityMenu = (activity: Activity) =>
    Alert.alert(activity.title, undefined, [
      {
        text: "Edit",
        onPress: () =>
          router.push({ pathname: "/trip/[id]/activity", params: { id: trip.id, activityId: activity.id } }),
      },
      { text: "Delete", style: "destructive", onPress: () => deleteActivity(trip.id, activity.id) },
      { text: "Cancel", style: "cancel" },
    ]);

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={tripMenu}
              accessibilityRole="button"
              accessibilityLabel="Trip options"
              hitSlop={12}
              style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: spacing.xs })}
            >
              <Icon name="more" size={22} color={photo.text} weight="semibold" />
            </Pressable>
          ),
        }}
      />
      <ScrollView contentInsetAdjustmentBehavior="never" style={{ backgroundColor: c.surface }} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Hero */}
        <View style={{ height: Math.round(height * 0.5), backgroundColor: c.canvas }}>
          <Image source={trip.coverImage} style={{ position: "absolute", inset: 0 }} contentFit="cover" transition={250} />
          <LinearGradient
            colors={["rgba(20,15,12,0.45)", "rgba(20,15,12,0)", "rgba(20,15,12,0.7)"]}
            locations={[0, 0.3, 1]}
            style={{ position: "absolute", inset: 0 }}
          />
          <View style={{ flex: 1, justifyContent: "flex-end", padding: gutter, paddingBottom: spacing.xxl + radius.xl, gap: spacing.sm }}>
            <AppText variant="label" color={photo.textMuted}>
              {trip.country.toUpperCase()}
            </AppText>
            <AppText variant="display" color={photo.text} accessibilityRole="header">
              {trip.destination}
            </AppText>
            <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: spacing.md, marginTop: spacing.xs }}>
              <Meta icon="calendar" text={formatRange(trip.startDate, trip.endDate)} />
              <Meta icon="suitcase" text={`${length} ${length === 1 ? "day" : "days"}`} />
              <View style={{ backgroundColor: c.accent, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>
                <AppText variant="label" color={c.onAccent}>
                  {countdownLabel(trip.startDate, trip.endDate)}
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* Plan panel, lifted over the photo */}
        <View
          style={{
            flex: 1,
            marginTop: -radius.xl,
            backgroundColor: c.surface,
            borderTopLeftRadius: radius.xl,
            borderTopRightRadius: radius.xl,
            borderCurve: "continuous",
            paddingHorizontal: gutter,
            paddingTop: spacing.xl,
            paddingBottom: spacing.xxxl,
            gap: spacing.xl,
          }}
        >
          <View style={{ gap: spacing.md }}>
            <View style={{ flexDirection: "row", alignItems: "baseline", justifyContent: "space-between" }}>
              <AppText variant="headline" color={c.ink} accessibilityRole="header">
                Plan
              </AppText>
              <AppText variant="subhead" color={c.inkMuted} style={{ fontVariant: ["tabular-nums"] }}>
                {total === 0 ? "No activities yet" : `${done} of ${total} done`}
              </AppText>
            </View>
            {total > 0 ? <ProgressBar value={done / total} trackColor={c.surfaceSunken} fillColor={c.ink} /> : null}
          </View>

          <DayStrip days={days} value={day} onChange={setDay} daysWithPlans={daysWithPlans} />

          <View style={{ gap: spacing.lg }}>
            {groups.length === 0 ? (
              <View style={{ alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xl }}>
                <Icon name="compass" size={28} color={c.inkMuted} />
                <AppText variant="body" color={c.inkMuted} style={{ textAlign: "center" }}>
                  {day === "all" ? "Nothing planned yet." : `Nothing planned for ${formatLongDay(day)}.`}
                </AppText>
              </View>
            ) : (
              groups.map((group) => (
                <View key={group.key}>
                  {day === "all" ? (
                    <AppText variant="label" color={c.inkMuted} style={{ paddingBottom: spacing.xs }}>
                      {group.title.toUpperCase()}
                    </AppText>
                  ) : null}
                  {group.items.map((activity, i) => (
                    <ActivityRow
                      key={activity.id}
                      activity={activity}
                      first={i === 0}
                      onToggle={() => {
                        haptics.tap();
                        toggleActivity(trip.id, activity.id);
                      }}
                      onLongPress={() => activityMenu(activity)}
                    />
                  ))}
                </View>
              ))
            )}
          </View>

          <PillButton
            title="Add activity"
            icon="add"
            variant="accent"
            onPress={() =>
              router.push({
                pathname: "/trip/[id]/activity",
                params: day === "all" ? { id: trip.id } : { id: trip.id, date: day },
              })
            }
          />
        </View>
      </ScrollView>
    </>
  );
}

function Meta({ icon, text }: { icon: "calendar" | "suitcase"; text: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
      <Icon name={icon} size={15} color={photo.text} />
      <AppText variant="subhead" color={photo.text}>
        {text}
      </AppText>
    </View>
  );
}

type Group = { key: string; title: string; items: Activity[] };

/** Activities for the chosen filter, grouped by day and sorted by time. */
function groupActivities(activities: Activity[], days: string[], filter: DayFilter): Group[] {
  const byTime = (a: Activity, b: Activity) => (a.time ?? "99:99").localeCompare(b.time ?? "99:99");
  if (filter !== "all") {
    const items = activities.filter((a) => a.date === filter).sort(byTime);
    return items.length ? [{ key: filter, title: formatLongDay(filter), items }] : [];
  }
  const groups: Group[] = days
    .map((d) => ({ key: d, title: formatLongDay(d), items: activities.filter((a) => a.date === d).sort(byTime) }))
    .filter((g) => g.items.length > 0);
  const anytime = activities.filter((a) => !a.date || !days.includes(a.date));
  if (anytime.length) groups.push({ key: "anytime", title: "Anytime", items: anytime });
  return groups;
}
