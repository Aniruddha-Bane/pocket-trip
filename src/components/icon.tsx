import { SymbolView } from "expo-symbols";
import type { ColorValue, StyleProp, ViewStyle } from "react-native";

/**
 * One icon vocabulary for the app: SF Symbols on iOS, Material Symbols on
 * Android (and web). Add a name here before using it in a screen.
 */
const icons = {
  add: { ios: "plus", android: "add" },
  back: { ios: "chevron.left", android: "arrow_back" },
  check: { ios: "checkmark", android: "check" },
  more: { ios: "ellipsis", android: "more_horiz" },
  calendar: { ios: "calendar", android: "calendar_today" },
  clock: { ios: "clock", android: "schedule" },
  trash: { ios: "trash", android: "delete" },
  pin: { ios: "mappin.and.ellipse", android: "location_on" },
  plane: { ios: "airplane", android: "flight" },
  takeoff: { ios: "airplane.departure", android: "flight_takeoff" },
  suitcase: { ios: "suitcase.rolling", android: "luggage" },
  compass: { ios: "safari", android: "explore" },
  close: { ios: "xmark", android: "close" },
  chevronRight: { ios: "chevron.right", android: "chevron_right" },
  notes: { ios: "note.text", android: "notes" },
  agenda: { ios: "list.bullet.rectangle", android: "event_note" },
  person: { ios: "person.crop.circle", android: "account_circle" },
  edit: { ios: "pencil", android: "edit" },
  replay: { ios: "arrow.counterclockwise", android: "restart_alt" },
  globe: { ios: "globe.europe.africa", android: "public" },
  checkCircle: { ios: "checkmark.circle", android: "task_alt" },
  sparkles: { ios: "sparkles", android: "auto_awesome" },
  moon: { ios: "moon", android: "dark_mode" },
  erase: { ios: "trash", android: "delete_forever" },
  route: { ios: "point.topleft.down.to.point.bottomright.curvepath", android: "route" },
} as const;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 20,
  color,
  weight = "medium",
  style,
}: {
  name: IconName;
  size?: number;
  color: ColorValue;
  weight?: "regular" | "medium" | "semibold" | "bold";
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <SymbolView
      // Web uses the same Material Symbols as Android.
      name={{ ...icons[name], web: icons[name].android }}
      size={size}
      tintColor={color}
      weight={weight}
      resizeMode="scaleAspectFit"
      style={[{ width: size, height: size }, style]}
    />
  );
}
