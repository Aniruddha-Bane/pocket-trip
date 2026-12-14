import { Image } from "expo-image";
import { router, Stack } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { usePastTrips, useTrips, useUpcomingTrips } from "@/store/trips";
import { gutter, radius, spacing, useColors } from "@/theme";
import { formatRange } from "@/utils/date";
import { JourneyTile } from "./journey-tile";
import { NextTripCard } from "./next-trip-card";

export function Home() {
  const c = useColors();
  const upcoming = useUpcomingTrips();
  const past = usePastTrips();
  const [next, ...later] = upcoming;

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/trip/new")}
              accessibilityRole="button"
              accessibilityLabel="New trip"
              hitSlop={12}
              style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: spacing.xs })}
            >
              <Icon name="add" size={24} color={c.onCanvas} weight="semibold" />
            </Pressable>
          ),
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: gutter, paddingTop: spacing.sm, paddingBottom: spacing.xxxl, gap: spacing.xxl }}
      >
        {next ? (
          <>
            <Section title="Next up">
              <NextTripCard trip={next} behind={later} />
            </Section>

            {later.length > 0 ? (
              <Section title="Planned journeys" count={later.length}>
                <View style={{ gap: spacing.md }}>
                  {later.map((trip) => (
                    <JourneyTile key={trip.id} trip={trip} />
                  ))}
                </View>
              </Section>
            ) : null}
          </>
        ) : (
          <EmptyState />
        )}

        {past.length > 0 ? (
          <Section title="Been there" count={past.length}>
            <View style={{ backgroundColor: c.canvasRaised, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}>
              {past.map((trip, i) => (
                <Pressable
                  key={trip.id}
                  onPress={() => router.push(`/trip/${trip.id}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`${trip.destination}, ${formatRange(trip.startDate, trip.endDate)}`}
                  style={({ pressed }) => ({
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing.md,
                    padding: spacing.md,
                    backgroundColor: pressed ? c.glass : "transparent",
                    borderTopWidth: i === 0 ? 0 : StyleSheet.hairlineWidth,
                    borderTopColor: c.separator,
                  })}
                >
                  <Image
                    source={trip.coverImage}
                    style={{ width: 48, height: 48, borderRadius: radius.sm }}
                    contentFit="cover"
                  />
                  <View style={{ flex: 1, gap: spacing.xxs }}>
                    <AppText variant="bodyStrong" color={c.onCanvas}>
                      {trip.destination}
                    </AppText>
                    <AppText variant="subhead" color={c.onCanvasMuted}>
                      {formatRange(trip.startDate, trip.endDate)}
                    </AppText>
                  </View>
                  <Icon name="chevronRight" size={14} color={c.onCanvasMuted} />
                </Pressable>
              ))}
            </View>
          </Section>
        ) : null}
      </ScrollView>
    </>
  );
}

function Section({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  const c = useColors();
  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing.sm }}>
        <AppText variant="headline" color={c.onCanvas} accessibilityRole="header">
          {title}
        </AppText>
        {count ? (
          <AppText variant="subhead" color={c.onCanvasMuted}>
            {count}
          </AppText>
        ) : null}
      </View>
      {children}
    </View>
  );
}

function EmptyState() {
  const c = useColors();
  const { loadSampleTrips } = useTrips();
  return (
    <View style={{ alignItems: "center", gap: spacing.lg, paddingVertical: spacing.xxxl }}>
      <View
        style={{
          width: 88,
          height: 88,
          borderRadius: radius.full,
          backgroundColor: c.canvasRaised,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="takeoff" size={36} color={c.onCanvas} />
      </View>
      <View style={{ alignItems: "center", gap: spacing.sm }}>
        <AppText variant="title" color={c.onCanvas}>
          Where to next?
        </AppText>
        <AppText variant="body" color={c.onCanvasMuted} style={{ textAlign: "center", maxWidth: 280 }}>
          Add a destination and dates, then fill in the plan as ideas come to you.
        </AppText>
      </View>
      <PillButton title="Plan a trip" icon="add" variant="accent" onPress={() => router.push("/trip/new")} />
      <Pressable
        onPress={loadSampleTrips}
        accessibilityRole="button"
        hitSlop={12}
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: spacing.sm })}
      >
        <AppText variant="subhead" color={c.onCanvasMuted} style={{ textDecorationLine: "underline" }}>
          Or explore with sample trips
        </AppText>
      </Pressable>
    </View>
  );
}
