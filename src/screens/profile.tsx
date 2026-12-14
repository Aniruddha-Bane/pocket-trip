import Constants from "expo-constants";
import { Alert, Pressable, ScrollView, StyleSheet, View } from "react-native";

import { AppText } from "@/components/app-text";
import { useTabBarInset } from "@/components/glass-tab-bar";
import { Icon, type IconName } from "@/components/icon";
import { ScreenHeader } from "@/components/screen-header";
import { Section } from "@/components/section";
import { Segmented } from "@/components/segmented";
import { useTrips } from "@/store/trips";
import { gutter, radius, spacing, type, useColors } from "@/theme";
import type { AppearancePreference } from "@/types/trip";
import { today, tripLength } from "@/utils/date";
import { haptics } from "@/utils/haptics";

/** Travel stats, appearance, and data controls. */
export function Profile() {
  const c = useColors();
  const bottomInset = useTabBarInset();
  const { trips, appearance, setAppearance, loadSampleTrips, replayOnboarding, eraseAll } = useTrips();

  const countries = new Set(trips.map((t) => t.country.trim().toLowerCase()).filter(Boolean)).size;
  const days = trips.reduce((n, t) => n + tripLength(t.startDate, t.endDate), 0);
  const activities = trips.flatMap((t) => t.activities);
  const done = activities.filter((a) => a.completed).length;
  const upcoming = trips.filter((t) => t.endDate >= today()).length;

  const confirmErase = () =>
    Alert.alert("Erase all trips?", "Every trip and activity on this device will be deleted. This can't be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Erase",
        style: "destructive",
        onPress: () => {
          eraseAll();
          haptics.success();
        },
      },
    ]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingHorizontal: gutter, paddingBottom: bottomInset, gap: spacing.xxl }}
    >
      <ScreenHeader eyebrow="Your travel, at a glance" title="You" />

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.md }}>
        <Stat value={trips.length} label="Trips" detail={`${upcoming} upcoming`} />
        <Stat value={countries} label={countries === 1 ? "Country" : "Countries"} detail="on your list" />
        <Stat value={days} label="Days" detail="of travel planned" />
        <Stat value={done} label="Done" detail={`of ${activities.length} activities`} />
      </View>

      <Section title="Appearance">
        <Segmented<AppearancePreference>
          label="Appearance"
          value={appearance}
          onChange={setAppearance}
          options={[
            { value: "system", label: "System" },
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ]}
        />
      </Section>

      <Section title="Your data">
        <View style={{ backgroundColor: c.canvasRaised, borderRadius: radius.lg, borderCurve: "continuous", overflow: "hidden" }}>
          <Row icon="sparkles" label="Add sample trips" hint="Kyoto, Santorini, Reykjavík and Rome" onPress={loadSampleTrips} first />
          <Row icon="replay" label="Replay onboarding" onPress={replayOnboarding} />
          <Row icon="erase" label="Erase all trips" onPress={confirmErase} destructive />
        </View>
        <AppText variant="caption" color={c.onCanvasMuted} style={{ paddingHorizontal: spacing.xs }}>
          Trips are saved only on this device. Nothing is uploaded.
        </AppText>
      </Section>

      <AppText variant="caption" color={c.onCanvasMuted} style={{ textAlign: "center" }}>
        Pocket Trip · v{Constants.expoConfig?.version ?? "1.0.0"}
      </AppText>
    </ScrollView>
  );
}

function Stat({ value, label, detail }: { value: number; label: string; detail: string }) {
  const c = useColors();
  return (
    <View
      accessible
      accessibilityLabel={`${value} ${label}, ${detail}`}
      style={{
        flexBasis: "47%",
        flexGrow: 1,
        padding: spacing.lg,
        gap: spacing.xs,
        borderRadius: radius.lg,
        borderCurve: "continuous",
        backgroundColor: c.canvasRaised,
      }}
    >
      <AppText variant="numeral" color={c.onCanvas}>
        {value}
      </AppText>
      <AppText variant="bodyStrong" color={c.onCanvas}>
        {label}
      </AppText>
      <AppText variant="caption" color={c.onCanvasMuted}>
        {detail}
      </AppText>
    </View>
  );
}

function Row({
  icon,
  label,
  hint,
  onPress,
  first,
  destructive,
}: {
  icon: IconName;
  label: string;
  hint?: string;
  onPress: () => void;
  first?: boolean;
  destructive?: boolean;
}) {
  const c = useColors();
  const color = destructive ? "#FFD9D0" : c.onCanvas;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      style={({ pressed }) => ({
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        backgroundColor: pressed ? c.glass : "transparent",
        borderTopWidth: first ? 0 : StyleSheet.hairlineWidth,
        borderTopColor: c.separator,
      })}
    >
      <Icon name={icon} size={18} color={color} />
      <View style={{ flex: 1, gap: spacing.xxs }}>
        <AppText variant="body" color={color} style={destructive ? { fontWeight: type.bodyStrong.fontWeight } : undefined}>
          {label}
        </AppText>
        {hint ? (
          <AppText variant="caption" color={c.onCanvasMuted}>
            {hint}
          </AppText>
        ) : null}
      </View>
      <Icon name="chevronRight" size={14} color={c.onCanvasMuted} />
    </Pressable>
  );
}
