import { useState, type ReactNode } from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated from "react-native-reanimated";

import { motion } from "@/theme";

/**
 * Press feedback for buttons and cards: a 3% scale in 120ms, applied on
 * press-in. Not for full-width list rows — those highlight instead.
 */
export function PressableScale({
  children,
  style,
  scaleTo = 0.97,
  ...props
}: Omit<PressableProps, "style" | "children"> & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      hitSlop={8}
      pressRetentionOffset={16}
      {...props}
      onPressIn={(e) => {
        setPressed(true);
        props.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        props.onPressOut?.(e);
      }}
    >
      <Animated.View
        style={[
          {
            transform: [{ scale: pressed ? scaleTo : 1 }],
            transitionProperty: "transform",
            transitionDuration: motion.press,
            transitionTimingFunction: motion.cssEaseOut,
          },
          style,
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}
