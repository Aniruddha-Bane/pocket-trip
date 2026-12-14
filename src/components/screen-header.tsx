import type { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { spacing, useColors } from "@/theme";
import { AppText } from "./app-text";

/**
 * Title row for the tab screens: a small eyebrow line, a large title and an
 * optional trailing action. Sits inside the scroll content, below the status bar.
 */
export function ScreenHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: insets.top + spacing.md,
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: spacing.md,
      }}
    >
      <View style={{ flex: 1, gap: spacing.xxs }}>
        {eyebrow ? (
          <AppText variant="subhead" color={c.onCanvasMuted}>
            {eyebrow}
          </AppText>
        ) : null}
        <AppText variant="title" color={c.onCanvas} accessibilityRole="header">
          {title}
        </AppText>
      </View>
      {action}
    </View>
  );
}
