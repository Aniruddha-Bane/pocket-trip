import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { View } from "react-native";

import { AppText } from "@/components/app-text";
import { PressableScale } from "@/components/pressable-scale";
import { photo, radius, spacing } from "@/theme";
import type { Trip } from "@/types/trip";
import { countdownLabel, dayOfMonth, formatRange, monthShort } from "@/utils/date";

/** Photo tile for a later trip: name on the left, a big start-date numeral on the right. */
export function JourneyTile({ trip }: { trip: Trip }) {
  return (
    <PressableScale
      onPress={() => router.push(`/trip/${trip.id}`)}
      accessibilityRole="button"
      accessibilityLabel={`${trip.destination}, ${trip.country}. ${formatRange(trip.startDate, trip.endDate)}. ${countdownLabel(trip.startDate, trip.endDate)}.`}
      style={{ height: 148, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}
    >
      <Image source={trip.coverImage} style={{ position: "absolute", inset: 0 }} contentFit="cover" transition={250} />
      <LinearGradient
        colors={["rgba(20,15,12,0.55)", "rgba(20,15,12,0.05)", "rgba(20,15,12,0.45)"]}
        locations={[0, 0.55, 1]}
        style={{ position: "absolute", inset: 0 }}
      />
      {/* Side scrims keep the name and the date numeral legible on bright photos. */}
      <LinearGradient
        colors={["rgba(20,15,12,0.35)", "rgba(20,15,12,0)", "rgba(20,15,12,0)", "rgba(20,15,12,0.45)"]}
        locations={[0, 0.45, 0.6, 1]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={{ position: "absolute", inset: 0 }}
      />
      <View style={{ flex: 1, flexDirection: "row", padding: spacing.lg }}>
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View style={{ gap: spacing.xxs }}>
            <AppText variant="headline" color={photo.text} numberOfLines={1}>
              {trip.destination}
            </AppText>
            <AppText variant="subhead" color={photo.textMuted}>
              {trip.country}
            </AppText>
          </View>
          <AppText variant="label" color={photo.text}>
            {countdownLabel(trip.startDate, trip.endDate)}
          </AppText>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <AppText variant="numeral" color={photo.text}>
            {dayOfMonth(trip.startDate)}
          </AppText>
          <AppText variant="subhead" color={photo.textMuted}>
            {monthShort(trip.startDate)}
          </AppText>
        </View>
      </View>
    </PressableScale>
  );
}
