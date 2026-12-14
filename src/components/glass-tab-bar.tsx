import { BlurView } from "expo-blur";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import type { BottomTabBarProps } from "expo-router/tabs";
import type { ComponentRef, RefObject } from "react";
import { Pressable, StyleSheet, View, useColorScheme, type ViewStyle } from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { gutter, motion, radius, shadows, spacing, useColors } from "@/theme";
import { haptics } from "@/utils/haptics";
import { AppText } from "./app-text";
import { Icon, type IconName } from "./icon";

const BAR_HEIGHT = 64;
const ITEM = 48;

const tabs: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Trips", icon: "suitcase" },
  agenda: { label: "Agenda", icon: "agenda" },
  explore: { label: "Explore", icon: "compass" },
  profile: { label: "You", icon: "person" },
};

// iOS 26+ gets Apple's real Liquid Glass; checked once, it can't change at runtime.
const liquidGlass = isLiquidGlassAvailable();

// The active pill re-flows between tabs: a quick, non-bouncy layout shift.
const pillLayout = LinearTransition.duration(motion.base).easing(motion.easeOut);

/** Bottom padding a tab screen needs so its last item clears the floating bar. */
export function useTabBarInset(): number {
  const insets = useSafeAreaInsets();
  return BAR_HEIGHT + Math.max(insets.bottom, spacing.md) + spacing.xl;
}

/**
 * Floating, rounded glass tab bar: native Liquid Glass on iOS 26+, frosted
 * blur on older iOS and web, and a dense frosted tint on Android. The active tab becomes a white
 * pill with its label; the others are icon-only.
 */
export function GlassTabBar({
  state,
  navigateToTab,
  blurTarget,
}: BottomTabBarProps & {
  /** The view behind the bar (tab screens). Android blurs it live. */
  blurTarget?: RefObject<ComponentRef<typeof View> | null>;
}) {
  const c = useColors();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const dark = scheme === "dark";
  const android = process.env.EXPO_OS === "android";
  // Light glass picks up whatever is behind it, so idle icons use dark ink there.
  const inactive = dark ? c.onCanvas : "#2E2520";

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: gutter,
        paddingBottom: Math.max(insets.bottom, spacing.md),
      }}
    >
      <GlassSurface dark={dark} android={android} blurTarget={blurTarget}>
          {state.routes.map((route, index) => {
            const tab = tabs[route.name];
            if (!tab) return null;
            const focused = state.index === index;

            const onPress = () => {
              if (focused) return;
              haptics.select();
              navigateToTab(route.key);
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: focused }}
                aria-selected={focused}
                hitSlop={4}
              >
                <Animated.View
                  layout={pillLayout}
                  style={{
                    height: ITEM,
                    minWidth: ITEM,
                    paddingHorizontal: focused ? spacing.lg : 0,
                    borderRadius: radius.full,
                    backgroundColor: focused ? "#FFFFFF" : "transparent",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: spacing.sm,
                  }}
                >
                  <Icon name={tab.icon} size={20} color={focused ? "#1F1915" : inactive} weight="medium" />
                  {focused ? (
                    <AppText variant="label" color="#1F1915">
                      {tab.label}
                    </AppText>
                  ) : null}
                </Animated.View>
              </Pressable>
            );
          })}
      </GlassSurface>
    </View>
  );
}

const row: ViewStyle = {
  height: BAR_HEIGHT,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: spacing.sm,
};

/** The capsule behind the tabs, using the best glass each platform offers. */
function GlassSurface({
  dark,
  android,
  blurTarget,
  children,
}: {
  dark: boolean;
  android: boolean;
  blurTarget?: RefObject<ComponentRef<typeof View> | null>;
  children: React.ReactNode;
}) {
  if (liquidGlass) {
    return (
      <GlassView
        glassEffectStyle="regular"
        isInteractive
        colorScheme="auto"
        accessibilityRole="tablist"
        style={[row, { borderRadius: radius.full, boxShadow: shadows.card }]}
      >
        {children}
      </GlassView>
    );
  }
  return (
    <View
      style={{
        borderRadius: radius.full,
        overflow: "hidden",
        boxShadow: shadows.raised,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: dark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.35)",
      }}
    >
      <BlurView
        tint={dark ? "dark" : "light"}
        intensity={android ? 60 : 50}
        // Android: live blur of the screens behind (works on every Android version).
        blurTarget={blurTarget}
        blurMethod="dimezisBlurView"
        accessibilityRole="tablist"
        style={[
          row,
          {
            backgroundColor: android
              ? dark
                ? "rgba(42, 35, 30, 0.55)"
                : "rgba(176, 160, 150, 0.45)"
              : dark
                ? "rgba(255, 255, 255, 0.06)"
                : "rgba(255, 255, 255, 0.16)",
            // A bright top rim, like light catching the edge of glass.
            boxShadow: dark ? "inset 0 1px 0 rgba(255,255,255,0.10)" : "inset 0 1px 0 rgba(255,255,255,0.45)",
          },
        ]}
      >
        {children}
      </BlurView>
    </View>
  );
}
