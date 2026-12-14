import { DateTimePicker } from "@expo/ui/community/datetime-picker";
import { useState } from "react";
import { Pressable, View, useColorScheme } from "react-native";

import { radius, spacing, useColors } from "@/theme";
import { dateFromTime, formatLongDay, formatTime, parseISODate, timeFromDate, toISODate } from "@/utils/date";
import { AppText } from "./app-text";
import { Icon, type IconName } from "./icon";

type Props = {
  label: string;
  icon: IconName;
  mode: "date" | "time";
  /** "YYYY-MM-DD" for date mode, "HH:mm" for time mode. */
  value: string;
  onChange: (value: string) => void;
  minimumDate?: string;
  maximumDate?: string;
};

/**
 * A settings-style row with the platform's own picker:
 * iOS shows the compact inline control, Android opens the Material dialog.
 */
export function DateField({ label, icon, mode, value, onChange, minimumDate, maximumDate }: Props) {
  const c = useColors();
  const scheme = useColorScheme();
  const [androidOpen, setAndroidOpen] = useState(false);

  const asDate = mode === "date" ? parseISODate(value) : dateFromTime(value);
  const display = mode === "date" ? formatLongDay(value) : formatTime(value);
  const commit = (date: Date) => onChange(mode === "date" ? toISODate(date) : timeFromDate(date));

  const picker = (
    <DateTimePicker
      value={asDate}
      mode={mode}
      display={process.env.EXPO_OS === "ios" ? "compact" : "default"}
      minimumDate={minimumDate ? parseISODate(minimumDate) : undefined}
      maximumDate={maximumDate ? parseISODate(maximumDate) : undefined}
      accentColor={c.ink}
      themeVariant={scheme === "dark" ? "dark" : "light"}
      onValueChange={(_, date) => {
        setAndroidOpen(false);
        commit(date);
      }}
      onDismiss={() => setAndroidOpen(false)}
    />
  );

  const row = (trailing: React.ReactNode) => (
    <View
      style={{
        minHeight: 54,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        backgroundColor: c.surfaceSunken,
        borderRadius: radius.md,
        borderCurve: "continuous",
      }}
    >
      <Icon name={icon} size={18} color={c.inkMuted} />
      <AppText variant="body" color={c.ink} style={{ flex: 1 }}>
        {label}
      </AppText>
      {trailing}
    </View>
  );

  if (process.env.EXPO_OS === "ios") return row(picker);

  return (
    <>
      <Pressable
        onPress={() => setAndroidOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${display}`}
        accessibilityHint="Opens a picker"
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        {row(
          <AppText variant="bodyStrong" color={c.ink}>
            {display}
          </AppText>,
        )}
      </Pressable>
      {androidOpen ? picker : null}
    </>
  );
}
