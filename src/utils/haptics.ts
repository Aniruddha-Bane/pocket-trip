import * as Haptics from "expo-haptics";

/**
 * Haptics are iOS-only here: most Android hardware renders them poorly, and
 * every haptic is paired with a visual change anyway.
 */
const enabled = process.env.EXPO_OS === "ios";

export const haptics = {
  /** A selection ticked: day chip, cover choice. */
  select: () => enabled && Haptics.selectionAsync(),
  /** Something committed: activity checked off. */
  tap: () => enabled && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  /** A save succeeded. */
  success: () => enabled && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  /** Validation failed. */
  error: () => enabled && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
};
