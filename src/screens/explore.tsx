import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated from "react-native-reanimated";

import { AppText } from "@/components/app-text";
import { useTabBarInset } from "@/components/glass-tab-bar";
import { PillButton } from "@/components/pill-button";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeader } from "@/components/screen-header";
import { ideas, type TripIdea } from "@/data/ideas";
import { gutter, motion, photo, radius, spacing, useColors } from "@/theme";
import { haptics } from "@/utils/haptics";

const moods = ["All", ...Array.from(new Set(ideas.map((i) => i.mood)))];

const planIdea = (idea: TripIdea) => router.push({ pathname: "/trip/editor", params: { idea: idea.id } });

/** Curated destinations; planning one opens a pre-filled new trip. */
export function Explore() {
  const c = useColors();
  const bottomInset = useTabBarInset();
  const { width } = useWindowDimensions();
  const [mood, setMood] = useState("All");

  const list = mood === "All" ? ideas : ideas.filter((i) => i.mood === mood);
  const [featured, ...rest] = list;
  const tileWidth = (width - gutter * 2 - spacing.md) / 2;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: bottomInset, gap: spacing.xl }}
    >
      <ScreenHeader eyebrow="Ideas for your next escape" title="Explore" />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: gutter }}
        accessibilityRole="tablist"
      >
        {moods.map((m) => {
          const selected = m === mood;
          return (
            <Pressable
              key={m}
              onPress={() => {
                if (selected) return;
                haptics.select();
                setMood(m);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              aria-selected={selected}
            >
              <Animated.View
                style={{
                  height: 38,
                  paddingHorizontal: spacing.lg,
                  borderRadius: radius.full,
                  justifyContent: "center",
                  backgroundColor: selected ? c.accent : c.canvasRaised,
                  transitionProperty: "backgroundColor",
                  transitionDuration: motion.fast,
                  transitionTimingFunction: motion.cssEaseOut,
                }}
              >
                <AppText variant="label" color={selected ? c.onAccent : c.onCanvas}>
                  {m}
                </AppText>
              </Animated.View>
            </Pressable>
          );
        })}
      </ScrollView>

      {featured ? <FeaturedIdea idea={featured} /> : null}

      {rest.length > 0 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.md }}>
          {rest.map((idea) => (
            <IdeaTile key={idea.id} idea={idea} width={tileWidth} />
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

function FeaturedIdea({ idea }: { idea: TripIdea }) {
  return (
    <View style={{ height: 420, borderRadius: radius.xl, borderCurve: "continuous", overflow: "hidden" }}>
      <Image source={idea.cover} style={{ position: "absolute", inset: 0 }} contentFit="cover" transition={250} />
      <LinearGradient
        colors={["rgba(20,15,12,0.25)", "rgba(20,15,12,0)", "rgba(20,15,12,0.75)"]}
        locations={[0, 0.35, 1]}
        style={{ position: "absolute", inset: 0 }}
      />
      <View style={{ flex: 1, justifyContent: "space-between", padding: spacing.lg }}>
        <View style={{ flexDirection: "row", gap: spacing.sm }}>
          <Chip text={idea.mood} />
          <Chip text={`${idea.days} days`} />
        </View>
        <View style={{ gap: spacing.md }}>
          <View style={{ gap: spacing.xs }}>
            <AppText variant="label" color={photo.textMuted}>
              {idea.country.toUpperCase()}
            </AppText>
            <AppText variant="title" color={photo.text}>
              {idea.destination}
            </AppText>
            <AppText variant="body" color={photo.textMuted}>
              {idea.tagline}
            </AppText>
          </View>
          <PillButton title="Plan this trip" icon="add" onPress={() => planIdea(idea)} style={{ alignSelf: "flex-start" }} />
        </View>
      </View>
    </View>
  );
}

function IdeaTile({ idea, width }: { idea: TripIdea; width: number }) {
  return (
    <PressableScale
      onPress={() => planIdea(idea)}
      accessibilityRole="button"
      accessibilityLabel={`${idea.destination}, ${idea.country}. ${idea.tagline}. ${idea.days} days.`}
      accessibilityHint="Starts a new trip from this idea"
      style={{ width, height: 236, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}
    >
      <Image source={idea.cover} style={{ position: "absolute", inset: 0 }} contentFit="cover" transition={250} />
      <LinearGradient
        colors={["rgba(20,15,12,0)", "rgba(20,15,12,0.72)"]}
        locations={[0.4, 1]}
        style={{ position: "absolute", inset: 0 }}
      />
      <View style={{ flex: 1, justifyContent: "space-between", padding: spacing.md }}>
        <Chip text={`${idea.days} days`} />
        <View style={{ gap: spacing.xxs }}>
          <AppText variant="bodyStrong" color={photo.text} numberOfLines={1}>
            {idea.destination}
          </AppText>
          <AppText variant="caption" color={photo.textMuted} numberOfLines={1}>
            {idea.country}
          </AppText>
        </View>
      </View>
    </PressableScale>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <View
      style={{
        alignSelf: "flex-start",
        backgroundColor: "rgba(31, 25, 21, 0.38)",
        borderRadius: radius.full,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs + spacing.xxs,
      }}
    >
      <AppText variant="caption" color={photo.text}>
        {text}
      </AppText>
    </View>
  );
}
