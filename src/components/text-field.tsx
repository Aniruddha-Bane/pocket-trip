import { TextInput, View, type TextInputProps } from "react-native";

import { radius, spacing, type, useColors } from "@/theme";
import { AppText } from "./app-text";

/** Labeled text input on a sunken well, with an inline error slot. */
export function TextField({
  label,
  error,
  multiline,
  ...props
}: TextInputProps & { label: string; error?: string }) {
  const c = useColors();
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="label" color={c.inkMuted}>
        {label}
      </AppText>
      <TextInput
        placeholderTextColor={c.inkMuted}
        selectionColor={c.ink}
        accessibilityLabel={label}
        multiline={multiline}
        style={[
          type.body,
          {
            color: c.ink,
            backgroundColor: c.surfaceSunken,
            borderRadius: radius.md,
            borderCurve: "continuous",
            paddingHorizontal: spacing.lg,
            paddingVertical: spacing.md + spacing.xxs,
            minHeight: multiline ? 96 : 50,
            textAlignVertical: multiline ? "top" : "center",
            borderWidth: error ? 1.5 : 0,
            borderColor: c.danger,
          },
        ]}
        {...props}
      />
      {error ? (
        <AppText variant="caption" color={c.danger} accessibilityLiveRegion="polite" selectable>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
