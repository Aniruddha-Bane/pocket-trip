import { BlurTargetView, BlurView } from "expo-blur";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState, type ComponentRef } from "react";
import { Pressable, ScrollView, View, useWindowDimensions, type NativeScrollEvent, type NativeSyntheticEvent } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { covers, welcomeImage } from "@/data/covers";
import { useTrips } from "@/store/trips";
import { gutter, motion, photo, radius, spacing } from "@/theme";
import { haptics } from "@/utils/haptics";

const pages = [
  {
    image: welcomeImage,
    title: "Your adventure\nstarts here",
    body: "Keep every trip in one place — where you're going, when, and the moments you don't want to miss.",
  },
  {
    image: covers.kyoto,
    title: "Plan it\nday by day",
    body: "Pin activities to the days of your trip, then tick them off as you go.",
  },
  {
    image: covers.santorini,
    title: "Ideas when\nyou need them",
    body: "Borrow a ready-made plan from Explore and make it yours. Everything stays on your phone.",
  },
];

// First-run only: the panel rises once; page text cross-fades as you swipe.
const panelEntering = FadeInDown.duration(motion.slow).delay(120).easing(motion.easeOut);
const textEntering = FadeIn.duration(motion.base).easing(motion.easeOut);

export function Onboarding() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { finishOnboarding } = useTrips();
  const blurTarget = useRef<ComponentRef<typeof View>>(null);
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const [index, setIndex] = useState(0);
  const last = index === pages.length - 1;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index && next >= 0 && next < pages.length) setIndex(next);
  };

  const next = () => {
    if (last) {
      haptics.success();
      finishOnboarding();
      return;
    }
    scroller.current?.scrollTo({ x: width * (index + 1), animated: true });
    setIndex(index + 1);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#2A211C" }}>
      <BlurTargetView ref={blurTarget} style={{ position: "absolute", inset: 0 }}>
        <ScrollView
          ref={scroller}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={32}
          style={{ flex: 1 }}
        >
          {pages.map((page) => (
            <View key={page.title} style={{ width, height: "100%" }}>
              <Image source={page.image} style={{ flex: 1 }} contentFit="cover" transition={300} accessibilityIgnoresInvertColors />
              <LinearGradient
                colors={["rgba(20,15,12,0.4)", "rgba(20,15,12,0)", "rgba(20,15,12,0.55)"]}
                locations={[0, 0.35, 1]}
                style={{ position: "absolute", inset: 0 }}
              />
            </View>
          ))}
        </ScrollView>
      </BlurTargetView>

      {/* Brand + skip */}
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          top: insets.top + spacing.lg,
          left: gutter,
          right: gutter,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: radius.full,
              backgroundColor: photo.glass,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="plane" size={20} color={photo.text} weight="semibold" />
          </View>
          <AppText variant="headline" color={photo.text}>
            Pocket Trip
          </AppText>
        </View>
        {!last ? (
          <Pressable
            onPress={finishOnboarding}
            accessibilityRole="button"
            hitSlop={12}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, paddingVertical: spacing.sm, paddingHorizontal: spacing.xs })}
          >
            <AppText variant="bodyStrong" color={photo.text}>
              Skip
            </AppText>
          </Pressable>
        ) : null}
      </View>

      {/* Frosted panel */}
      <Animated.View
        entering={panelEntering}
        style={{
          position: "absolute",
          left: spacing.md,
          right: spacing.md,
          bottom: insets.bottom + spacing.md,
          borderRadius: radius.xl,
          borderCurve: "continuous",
          overflow: "hidden",
        }}
      >
        <BlurView
          tint="dark"
          intensity={40}
          blurTarget={blurTarget}
          blurMethod="dimezisBlurView"
          style={{ padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.lg, backgroundColor: "rgba(60, 52, 48, 0.28)" }}
        >
          <Animated.View key={index} entering={textEntering} style={{ gap: spacing.lg, minHeight: 176 }}>
            <AppText variant="display" color={photo.text} accessibilityRole="header">
              {pages[index].title}
            </AppText>
            <AppText variant="body" color={photo.textMuted}>
              {pages[index].body}
            </AppText>
          </Animated.View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.lg, marginTop: spacing.sm }}>
            <View
              accessible
              accessibilityLabel={`Page ${index + 1} of ${pages.length}`}
              style={{ flexDirection: "row", gap: spacing.xs + spacing.xxs }}
            >
              {pages.map((p, i) => (
                <Animated.View
                  key={p.title}
                  style={{
                    height: 8,
                    width: i === index ? 24 : 8,
                    borderRadius: radius.full,
                    backgroundColor: i === index ? photo.text : "rgba(255,255,255,0.4)",
                    transitionProperty: ["width", "backgroundColor"],
                    transitionDuration: motion.base,
                    transitionTimingFunction: motion.cssEaseOut,
                  }}
                />
              ))}
            </View>
            <View style={{ flex: 1 }}>
              <PillButton title={last ? "Let's start" : "Next"} size="lg" onPress={next} />
            </View>
          </View>
        </BlurView>
      </Animated.View>
    </View>
  );
}
