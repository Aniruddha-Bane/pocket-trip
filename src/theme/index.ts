import type { TextStyle } from "react-native";
import { cubicBezier, Easing } from "react-native-reanimated";

export { photo, useColors, type Palette } from "./colors";

/** 4-point grid. Row gap < group gap < section gap. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

/** Screen edge padding, used everywhere for a shared left/right axis. */
export const gutter = spacing.xl;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
} as const;

/** Type ramp. Colors are applied by components, never baked in here. */
export const type = {
  display: { fontSize: 40, lineHeight: 44, fontWeight: "600", letterSpacing: -0.8 },
  title: { fontSize: 28, lineHeight: 32, fontWeight: "600", letterSpacing: -0.4 },
  headline: { fontSize: 20, lineHeight: 24, fontWeight: "600", letterSpacing: -0.2 },
  body: { fontSize: 16, lineHeight: 22, fontWeight: "400" },
  bodyStrong: { fontSize: 16, lineHeight: 22, fontWeight: "600" },
  subhead: { fontSize: 14, lineHeight: 19, fontWeight: "400" },
  label: { fontSize: 13, lineHeight: 16, fontWeight: "600", letterSpacing: 0.2 },
  caption: { fontSize: 12, lineHeight: 15, fontWeight: "500" },
  /** Large light numerals (day of month on trip tiles). */
  numeral: {
    fontSize: 44,
    lineHeight: 46,
    fontWeight: "300",
    letterSpacing: -1.5,
    fontVariant: ["tabular-nums"],
  },
} as const satisfies Record<string, TextStyle>;

export const shadows = {
  card: "0 2px 6px rgba(20, 15, 12, 0.08)",
  raised: "0 10px 24px rgba(20, 15, 12, 0.16)",
} as const;

export const motion = {
  press: 120,
  fast: 160,
  base: 250,
  slow: 400,
  /** Strong ease-out for CSS transitions. */
  cssEaseOut: cubicBezier(0.23, 1, 0.32, 1),
  /** Strong ease-out for withTiming / layout animations. */
  easeOut: Easing.bezier(0.23, 1, 0.32, 1),
} as const;
