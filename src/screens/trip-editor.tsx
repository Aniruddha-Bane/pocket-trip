import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { AppText } from "@/components/app-text";
import { DateField } from "@/components/date-field";
import { HeaderButton } from "@/components/header-button";
import { Icon } from "@/components/icon";
import { TextField } from "@/components/text-field";
import { coverChoices } from "@/data/covers";
import { findIdea } from "@/data/ideas";
import { useTrip, useTrips } from "@/store/trips";
import { gutter, motion, photo, radius, spacing, useColors } from "@/theme";
import { addDays, daysBetween, formatRange, today, tripLength } from "@/utils/date";
import { haptics } from "@/utils/haptics";
import Animated from "react-native-reanimated";

/**
 * One form for three jobs: create a trip, edit one (tripId), or start one
 * from an Explore idea (ideaId), which also brings starter activities.
 */
export function TripEditor({ tripId, ideaId }: { tripId?: string; ideaId?: string }) {
  const c = useColors();
  const { addTrip, updateTrip } = useTrips();
  const existing = useTrip(tripId);
  const idea = existing ? undefined : findIdea(ideaId);
  const editing = !!existing;

  const [destination, setDestination] = useState(existing?.destination ?? idea?.destination ?? "");
  const [country, setCountry] = useState(existing?.country ?? idea?.country ?? "");
  const [startDate, setStartDate] = useState(() => existing?.startDate ?? addDays(today(), 14));
  const [endDate, setEndDate] = useState(() => existing?.endDate ?? addDays(today(), 14 + (idea ? idea.days - 1 : 4)));
  const [cover, setCover] = useState(existing?.coverImage ?? idea?.cover ?? coverChoices[0]);
  const [showErrors, setShowErrors] = useState(false);

  // Keep the trip's current cover selectable even if it isn't a stock choice.
  const choices = coverChoices.includes(cover) ? coverChoices : [cover, ...coverChoices];

  const destinationError = showErrors && !destination.trim() ? "Add where you're going." : undefined;
  const length = tripLength(startDate, endDate);

  // Moving the start keeps the trip's length, so the range can never invert.
  const changeStart = (next: string) => {
    const span = daysBetween(startDate, endDate);
    setStartDate(next);
    if (endDate < next) setEndDate(addDays(next, span));
  };

  const save = () => {
    if (!destination.trim()) {
      setShowErrors(true);
      haptics.error();
      return;
    }
    const fields = {
      destination: destination.trim(),
      country: country.trim() || "Somewhere new",
      startDate,
      endDate,
      coverImage: cover,
    };
    haptics.success();
    if (existing) {
      updateTrip(existing.id, fields);
      router.back();
      return;
    }
    const id = addTrip(fields, idea?.highlights);
    // Close the sheet and open the new trip so planning can start right away.
    router.dismiss();
    router.push(`/trip/${id}`);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: editing ? "Edit trip" : "New trip",
          headerLeft:
            process.env.EXPO_OS === "ios"
              ? () => <HeaderButton title="Cancel" color={c.ink} onPress={() => router.back()} />
              : undefined,
          headerRight: () => <HeaderButton title="Save" color={c.ink} strong onPress={save} />,
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{ padding: gutter, paddingBottom: spacing.xxxl, gap: spacing.xl }}
      >
        {/* Live preview of the trip card */}
        <View style={{ height: 184, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}>
          <Image source={cover} style={{ position: "absolute", inset: 0 }} contentFit="cover" transition={200} />
          <LinearGradient
            colors={["rgba(20,15,12,0)", "rgba(20,15,12,0.7)"]}
            locations={[0.35, 1]}
            style={{ position: "absolute", inset: 0 }}
          />
          <View style={{ flex: 1, justifyContent: "flex-end", padding: spacing.lg, gap: spacing.xxs }}>
            <AppText variant="title" color={destination.trim() ? photo.text : photo.textMuted} numberOfLines={1}>
              {destination.trim() || "Where to?"}
            </AppText>
            <AppText variant="subhead" color={photo.textMuted}>
              {formatRange(startDate, endDate)} · {length} {length === 1 ? "day" : "days"}
            </AppText>
          </View>
        </View>

        <View style={{ gap: spacing.lg }}>
          <TextField
            label="Destination"
            placeholder="Lisbon"
            value={destination}
            onChangeText={setDestination}
            error={destinationError}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            maxLength={40}
          />
          <TextField
            label="Country"
            placeholder="Portugal"
            value={country}
            onChangeText={setCountry}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            maxLength={40}
          />
        </View>

        <View style={{ gap: spacing.sm }}>
          <AppText variant="label" color={c.inkMuted}>
            Dates
          </AppText>
          <DateField label="Start" icon="takeoff" mode="date" value={startDate} onChange={changeStart} minimumDate={editing ? undefined : today()} />
          <DateField label="End" icon="calendar" mode="date" value={endDate} onChange={setEndDate} minimumDate={startDate} />
        </View>

        <View style={{ gap: spacing.sm }}>
          <AppText variant="label" color={c.inkMuted}>
            Cover photo
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginHorizontal: -gutter }}
            contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: gutter }}
          >
            {choices.map((uri, i) => {
              const selected = uri === cover;
              return (
                <Pressable
                  key={uri}
                  onPress={() => {
                    if (!selected) haptics.select();
                    setCover(uri);
                  }}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Cover photo ${i + 1}`}
                >
                  <Animated.View
                    style={{
                      padding: 3,
                      borderRadius: radius.md + 3,
                      borderCurve: "continuous",
                      borderWidth: 2,
                      borderColor: selected ? c.ink : "transparent",
                      transitionProperty: "borderColor",
                      transitionDuration: motion.fast,
                      transitionTimingFunction: motion.cssEaseOut,
                    }}
                  >
                    <Image
                      source={uri}
                      style={{ width: 64, height: 84, borderRadius: radius.md - 2 }}
                      contentFit="cover"
                    />
                  </Animated.View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {idea ? (
          <View
            style={{
              flexDirection: "row",
              gap: spacing.md,
              padding: spacing.lg,
              borderRadius: radius.md,
              borderCurve: "continuous",
              backgroundColor: c.surfaceSunken,
            }}
          >
            <Icon name="sparkles" size={18} color={c.ink} />
            <View style={{ flex: 1, gap: spacing.xs }}>
              <AppText variant="bodyStrong" color={c.ink}>
                {idea.highlights.length} starter ideas included
              </AppText>
              <AppText variant="subhead" color={c.inkMuted}>
                {idea.highlights.join(" · ")}
              </AppText>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}
