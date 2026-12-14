import { BlurTargetView, BlurView } from "expo-blur";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, type ComponentRef } from "react";
import { View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { PillButton } from "@/components/pill-button";
import { welcomeImage } from "@/data/covers";
import { useTrips } from "@/store/trips";
import { gutter, motion, photo, radius, spacing } from "@/theme";

// First-run moment: the one place in the app with an entrance animation.
const panelEntering = FadeInDown.duration(motion.slow).delay(120).easing(motion.easeOut);
const brandEntering = FadeIn.duration(motion.slow).easing(motion.easeOut);

export function Welcome() {
  const insets = useSafeAreaInsets();
  const { finishOnboarding } = useTrips();
  const blurTarget = useRef<ComponentRef<typeof View>>(null);

  return (
    <View style={{ flex: 1, backgroundColor: "#2A211C" }}>
      <BlurTargetView ref={blurTarget} style={{ position: "absolute", inset: 0 }}>
        <Image
          source={welcomeImage}
          style={{ flex: 1 }}
          contentFit="cover"
          transition={300}
          accessibilityIgnoresInvertColors
        />
        <LinearGradient
          colors={["rgba(20,15,12,0.35)", "rgba(20,15,12,0)", "rgba(20,15,12,0.55)"]}
          locations={[0, 0.35, 1]}
          style={{ position: "absolute", inset: 0 }}
        />
      </BlurTargetView>

      <Animated.View
        entering={brandEntering}
        style={{
          position: "absolute",
          top: insets.top + spacing.lg,
          left: gutter,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.md,
        }}
      >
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
        <AppText variant="headline" color={photo.text} accessibilityRole="header">
          Pocket Trip
        </AppText>
      </Animated.View>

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
          blurMethod="dimezisBlurViewSdk31Plus"
          style={{
            padding: spacing.xl,
            paddingTop: spacing.xxl,
            gap: spacing.lg,
            backgroundColor: "rgba(60, 52, 48, 0.28)",
          }}
        >
          <AppText variant="display" color={photo.text}>
            Your adventure{"\n"}starts here
          </AppText>
          <AppText variant="body" color={photo.textMuted}>
            Keep every trip in one place — where you&apos;re going, when, and the moments you
            don&apos;t want to miss.
          </AppText>
          <PillButton
            title="Let's start"
            size="lg"
            onPress={finishOnboarding}
            style={{ marginTop: spacing.sm }}
          />
        </BlurView>
      </Animated.View>
    </View>
  );
}
