import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { AppText } from "@/components/app-text";
import { DateField } from "@/components/date-field";
import { HeaderButton } from "@/components/header-button";
import { TextField } from "@/components/text-field";
import { coverChoices } from "@/data/covers";
import { useTrips } from "@/store/trips";
import { gutter, motion, photo, radius, spacing, useColors } from "@/theme";
import { addDays, daysBetween, formatRange, today, tripLength } from "@/utils/date";
import { haptics } from "@/utils/haptics";
import Animated from "react-native-reanimated";

export function NewTrip() {
  const c = useColors();
  const { addTrip } = useTrips();

  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [startDate, setStartDate] = useState(() => addDays(today(), 14));
  const [endDate, setEndDate] = useState(() => addDays(today(), 18));
  const [cover, setCover] = useState(coverChoices[0]);
  const [showErrors, setShowErrors] = useState(false);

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
    addTrip({
      destination: destination.trim(),
      country: country.trim() || "Somewhere new",
      startDate,
      endDate,
      coverImage: cover,
    });
    haptics.success();
    router.back();
  };

  return (
    <>
      <Stack.Screen
        options={{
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
          <DateField label="Start" icon="takeoff" mode="date" value={startDate} onChange={changeStart} minimumDate={today()} />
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
            {coverChoices.map((uri, i) => {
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
      </ScrollView>
    </>
  );
}
