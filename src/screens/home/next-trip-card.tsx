import { Image } from "expo-image";
import { router } from "expo-router";
import { View } from "react-native";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { PressableScale } from "@/components/pressable-scale";
import { tripProgress } from "@/store/trips";
import { photo, radius, shadows, spacing } from "@/theme";
import type { Trip } from "@/types/trip";
import { countdownLabel, formatRange, tripLength } from "@/utils/date";

// The hero card is always paper-white, in both modes, like a printed ticket.
const PAPER = "#FFFFFF";
const INK = "#1F1915";
const INK_MUTED = "#76695F";
const ACCENT = "#F4D63E";
const PEEK = 14; // how much of each card behind shows above the front card

/**
 * The next trip as a large paper card, with the following trips peeking
 * out behind it like a stack of tickets.
 */
export function NextTripCard({ trip, behind }: { trip: Trip; behind: Trip[] }) {
  const { done, total } = tripProgress(trip);
  const days = tripLength(trip.startDate, trip.endDate);
  const stack = behind.slice(0, 2);

  return (
    <View style={{ paddingTop: stack.length * PEEK }}>
      {stack
        .map((t, i) => (
          <View
            key={t.id}
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
            style={{
              position: "absolute",
              top: (stack.length - 1 - i) * PEEK,
              left: 0,
              right: 0,
              height: 120,
              borderRadius: radius.xl,
              borderCurve: "continuous",
              backgroundColor: PAPER,
              opacity: i === 0 ? 0.72 : 0.45,
              transform: [{ scale: 1 - (i + 1) * 0.05 }],
              transformOrigin: "top",
            }}
          />
        ))
        .reverse()}

      <PressableScale
        onPress={() => router.push(`/trip/${trip.id}`)}
        accessibilityRole="button"
        accessibilityLabel={`${trip.destination}, ${trip.country}. ${formatRange(trip.startDate, trip.endDate)}. ${countdownLabel(trip.startDate, trip.endDate)}.`}
        accessibilityHint="Opens the trip plan"
        style={{
          backgroundColor: PAPER,
          borderRadius: radius.xl,
          borderCurve: "continuous",
          padding: spacing.md,
          gap: spacing.lg,
          boxShadow: shadows.raised,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: spacing.xs }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
            <Icon name="pin" size={14} color={INK_MUTED} />
            <AppText variant="label" color={INK_MUTED}>
              {trip.country.toUpperCase()}
            </AppText>
          </View>
          <View
            style={{
              backgroundColor: ACCENT,
              borderRadius: radius.full,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.xs + spacing.xxs,
            }}
          >
            <AppText variant="label" color={INK}>
              {countdownLabel(trip.startDate, trip.endDate)}
            </AppText>
          </View>
        </View>

        <View style={{ flexDirection: "row", alignItems: "flex-end", gap: spacing.md, paddingHorizontal: spacing.xs }}>
          <AppText variant="title" color={INK} numberOfLines={2} style={{ flex: 1 }}>
            {trip.destination}
          </AppText>
          <View style={{ alignItems: "flex-end" }}>
            <AppText variant="bodyStrong" color={INK}>
              {formatRange(trip.startDate, trip.endDate)}
            </AppText>
            <AppText variant="subhead" color={INK_MUTED}>
              {days} {days === 1 ? "day" : "days"}
            </AppText>
          </View>
        </View>

        <View style={{ height: 248, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}>
          <Image source={trip.coverImage} style={{ flex: 1 }} contentFit="cover" transition={250} />
          <View
            style={{
              position: "absolute",
              left: spacing.md,
              bottom: spacing.md,
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              backgroundColor: "rgba(31, 25, 21, 0.45)",
              borderRadius: radius.full,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
            }}
          >
            <Icon name="check" size={14} color={photo.text} weight="bold" />
            <AppText variant="label" color={photo.text}>
              {total === 0 ? "Nothing planned yet" : `${done} of ${total} planned`}
            </AppText>
          </View>
        </View>
      </PressableScale>
    </View>
  );
}
