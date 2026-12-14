import type { ReactNode } from "react";
import { View } from "react-native";

import { spacing, useColors } from "@/theme";
import { AppText } from "./app-text";

/** A titled block on the canvas, with an optional count and trailing action. */
export function Section({
  title,
  count,
  action,
  children,
}: {
  title: string;
  count?: number;
  action?: ReactNode;
  children: ReactNode;
}) {
  const c = useColors();
  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing.sm }}>
        <AppText variant="headline" color={c.onCanvas} accessibilityRole="header">
          {title}
        </AppText>
        {count ? (
          <AppText variant="subhead" color={c.onCanvasMuted}>
            {count}
          </AppText>
        ) : null}
        <View style={{ flex: 1 }} />
        {action}
      </View>
      {children}
    </View>
  );
}
