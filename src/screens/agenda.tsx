import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { AppText } from "@/components/app-text";
import { useTabBarInset } from "@/components/glass-tab-bar";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { ScreenHeader } from "@/components/screen-header";
import { Segmented } from "@/components/segmented";
import { useTrips, useUpcomingTrips } from "@/store/trips";
import { gutter, radius, spacing, useColors } from "@/theme";
import type { Activity, Trip } from "@/types/trip";
import { daysBetween, formatLongDay, today } from "@/utils/date";
import { haptics } from "@/utils/haptics";
import { ActivityRow } from "./trip/activity-row";

type Filter = "todo" | "done" | "all";
type Item = { activity: Activity; trip: Trip };
type Group = { key: string; title: string; subtitle?: string; items: Item[] };

/** Every activity across upcoming trips, as one day-by-day list. */
export function Agenda() {
  const c = useColors();
  const bottomInset = useTabBarInset();
  const trips = useUpcomingTrips();
  const { toggleActivity } = useTrips();
  const [filter, setFilter] = useState<Filter>("todo");

  const groups = buildGroups(trips, filter);
  const open = trips.reduce((n, t) => n + t.activities.filter((a) => !a.completed).length, 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: bottomInset, gap: spacing.xl }}
    >
      <ScreenHeader
        eyebrow={open === 0 ? "All caught up" : `${open} ${open === 1 ? "thing" : "things"} still to do`}
        title="Agenda"
      />

      <Segmented
        label="Show activities"
        value={filter}
        onChange={setFilter}
        options={[
          { value: "todo", label: "To do" },
          { value: "done", label: "Done" },
          { value: "all", label: "All" },
        ]}
      />

      {groups.length === 0 ? (
        <View style={{ alignItems: "center", gap: spacing.md, paddingVertical: spacing.xxxl }}>
          <Icon name="checkCircle" size={36} color={c.onCanvasMuted} />
          <AppText variant="body" color={c.onCanvasMuted} style={{ textAlign: "center", maxWidth: 260 }}>
            {trips.length === 0
              ? "Plan a trip and its activities will line up here."
              : filter === "done"
                ? "Nothing checked off yet."
                : "Nothing left to do. Enjoy the trip."}
          </AppText>
          {trips.length === 0 ? (
            <PillButton title="Plan a trip" icon="add" variant="accent" onPress={() => router.push("/trip/editor")} />
          ) : null}
        </View>
      ) : (
        groups.map((group) => (
          <View key={group.key} style={{ gap: spacing.sm }}>
            <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing.sm }}>
              <AppText variant="headline" color={c.onCanvas} accessibilityRole="header">
                {group.title}
              </AppText>
              {group.subtitle ? (
                <AppText variant="subhead" color={c.onCanvasMuted}>
                  {group.subtitle}
                </AppText>
              ) : null}
            </View>
            <View
              style={{
                backgroundColor: c.surface,
                borderRadius: radius.lg,
                borderCurve: "continuous",
                paddingHorizontal: spacing.lg,
                paddingVertical: spacing.xs,
              }}
            >
              {group.items.map(({ activity, trip }, i) => (
                <ActivityRow
                  key={activity.id}
                  activity={activity}
                  first={i === 0}
                  meta={trip.destination}
                  onToggle={() => {
                    haptics.tap();
                    toggleActivity(trip.id, activity.id);
                  }}
                  onLongPress={() => router.push(`/trip/${trip.id}`)}
                />
              ))}
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

function dayTitle(iso: string): { title: string; subtitle?: string } {
  const diff = daysBetween(today(), iso);
  if (diff === 0) return { title: "Today", subtitle: formatLongDay(iso) };
  if (diff === 1) return { title: "Tomorrow", subtitle: formatLongDay(iso) };
  return { title: formatLongDay(iso) };
}

function buildGroups(trips: Trip[], filter: Filter): Group[] {
  const keep = (a: Activity) => (filter === "all" ? true : filter === "done" ? a.completed : !a.completed);
  const byTime = (x: Item, y: Item) => (x.activity.time ?? "99:99").localeCompare(y.activity.time ?? "99:99");

  const dated = new Map<string, Item[]>();
  const anytime: Group[] = [];

  for (const trip of trips) {
    const loose: Item[] = [];
    for (const activity of trip.activities) {
      if (!keep(activity)) continue;
      if (activity.date) {
        const list = dated.get(activity.date) ?? [];
        list.push({ activity, trip });
        dated.set(activity.date, list);
      } else {
        loose.push({ activity, trip });
      }
    }
    if (loose.length) anytime.push({ key: `any-${trip.id}`, title: `${trip.destination}`, subtitle: "Anytime", items: loose });
  }

  const days: Group[] = [...dated.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([iso, items]) => ({ key: iso, ...dayTitle(iso), items: items.sort(byTime) }));

  return [...days, ...anytime];
}
