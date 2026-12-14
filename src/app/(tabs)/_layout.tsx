import { BlurTargetView } from "expo-blur";
import { Tabs } from "expo-router/tabs";
import { useRef, type ComponentRef } from "react";
import { View } from "react-native";

import { GlassTabBar } from "@/components/glass-tab-bar";
import { useColors } from "@/theme";

export default function TabsLayout() {
  const c = useColors();
  // The tab screens live inside this view so the glass bar can blur them on Android.
  const blurTarget = useRef<ComponentRef<typeof View>>(null);
  return (
    <BlurTargetView ref={blurTarget} style={{ flex: 1, backgroundColor: c.canvas }}>
      <Tabs
        tabBar={(props) => <GlassTabBar {...props} blurTarget={blurTarget} />}
        screenOptions={{
          headerShown: false,
          animation: "none",
          sceneStyle: { backgroundColor: c.canvas },
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Trips" }} />
        <Tabs.Screen name="agenda" options={{ title: "Agenda" }} />
        <Tabs.Screen name="explore" options={{ title: "Explore" }} />
        <Tabs.Screen name="profile" options={{ title: "You" }} />
      </Tabs>
    </BlurTargetView>
  );
}
