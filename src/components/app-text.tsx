import { Text, type ColorValue, type TextProps } from "react-native";

import { type } from "@/theme";

/** Text that always draws from the type ramp. Screens never set fontSize. */
export function AppText({
  variant = "body",
  color,
  style,
  ...props
}: TextProps & { variant?: keyof typeof type; color: ColorValue }) {
  return <Text style={[type[variant], { color }, style]} {...props} />;
}
