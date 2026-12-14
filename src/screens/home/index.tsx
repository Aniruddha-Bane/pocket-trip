import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { AppText } from "@/components/app-text";
import { CircleButton } from "@/components/circle-button";
import { useTabBarInset } from "@/components/glass-tab-bar";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { ScreenHeader } from "@/components/screen-header";
import { Section } from "@/components/section";
import { usePastTrips, useTrips, useUpcomingTrips } from "@/store/trips";
import { gutter, radius, spacing, useColors } from "@/theme";
import { formatRange } from "@/utils/date";
import { JourneyTile } from "./journey-tile";
import { NextTripCard } from "./next-trip-card";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Up late? Dream big";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function Home() {
  const c = useColors();
  const bottomInset = useTabBarInset();
  const upcoming = useUpcomingTrips();
  const past = usePastTrips();
  const [next, ...later] = upcoming;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: bottomInset, gap: spacing.xxl }}
    >
      <ScreenHeader
        eyebrow={greeting()}
        title="Your trips"
        action={<CircleButton icon="add" label="New trip" onPress={() => router.push("/trip/editor")} />}
      />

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
                <Image source={trip.coverImage} style={{ width: 48, height: 48, borderRadius: radius.sm }} contentFit="cover" />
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
          Add a destination and dates, or borrow an idea from Explore.
        </AppText>
      </View>
      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        <PillButton title="Plan a trip" icon="add" variant="accent" onPress={() => router.push("/trip/editor")} />
        <PillButton title="Explore" icon="compass" variant="glass" onPress={() => router.navigate("/explore")} />
      </View>
      <Pressable
        onPress={loadSampleTrips}
        accessibilityRole="button"
        hitSlop={12}
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: spacing.sm })}
      >
        <AppText variant="subhead" color={c.onCanvasMuted} style={{ textDecorationLine: "underline" }}>
          Or look around with sample trips
        </AppText>
      </Pressable>
    </View>
  );
}
