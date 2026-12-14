import { useColorScheme } from "react-native";

/**
 * Pocket Trip palette: warm taupe "stone" canvas, white paper surfaces,
 * and one sunny accent used only for selection and the primary action.
 *
 * Brand colors are explicit light/dark pairs (hook-only). They are plain
 * strings, so they are safe to pass to Reanimated styles.
 */
const palette = {
  light: {
    canvas: "#85746B", // screen background
    canvasRaised: "#94847B", // chips / inactive controls on canvas
    onCanvas: "#FFFFFF", // text directly on canvas
    onCanvasMuted: "rgba(255, 255, 255, 0.74)",
    surface: "#FFFFFF", // sheets and panels
    surfaceSunken: "#F4EFEB", // inputs and wells inside a surface
    ink: "#1F1915", // text on surface
    inkMuted: "#76695F",
    separator: "rgba(31, 25, 21, 0.10)",
    accent: "#F4D63E",
    onAccent: "#1F1915",
    danger: "#C2412D",
    glass: "rgba(255, 255, 255, 0.20)",
    scrim: "rgba(20, 15, 12, 0.55)",
  },
  dark: {
    canvas: "#181310",
    canvasRaised: "#2A231E",
    onCanvas: "#F6F0EB",
    onCanvasMuted: "rgba(246, 240, 235, 0.64)",
    surface: "#231D19",
    surfaceSunken: "#2F2722",
    ink: "#F6F0EB",
    inkMuted: "#A99C92",
    separator: "rgba(246, 240, 235, 0.10)",
    accent: "#F4D63E",
    onAccent: "#1F1915",
    danger: "#F0715C",
    glass: "rgba(255, 255, 255, 0.14)",
    scrim: "rgba(0, 0, 0, 0.6)",
  },
} as const;

export type Palette = { [K in keyof typeof palette.light]: string };

export function useColors(): Palette {
  const scheme = useColorScheme();
  return palette[scheme === "dark" ? "dark" : "light"];
}

/** Fixed colors for content laid over photography, in both modes. */
export const photo = {
  text: "#FFFFFF",
  textMuted: "rgba(255, 255, 255, 0.82)",
  glass: "rgba(255, 255, 255, 0.22)",
  fadeTop: "rgba(20, 15, 12, 0)",
  fadeBottom: "rgba(20, 15, 12, 0.72)",
} as const;
