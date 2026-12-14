import { Stack } from "expo-router";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router/react-navigation";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";

import { TripsProvider, useTrips } from "@/store/trips";
import { useColors } from "@/theme";

export default function RootLayout() {
  return (
    <TripsProvider>
      <RootStack />
    </TripsProvider>
  );
}

function RootStack() {
  const scheme = useColorScheme();
  const c = useColors();
  const { onboarded } = useTrips();

  const base = scheme === "dark" ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: { ...base.colors, background: c.canvas, card: c.canvas, text: c.onCanvas, primary: c.onCanvas },
  };

  const sheet = {
    presentation: "modal" as const,
    headerStyle: { backgroundColor: c.surface },
    headerTintColor: c.ink,
    headerTitleStyle: { color: c.ink },
    contentStyle: { backgroundColor: c.surface },
  };

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.canvas },
          headerTintColor: c.onCanvas,
          headerTitleStyle: { color: c.onCanvas },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: "minimal",
          contentStyle: { backgroundColor: c.canvas },
        }}
      >
        {/* Onboarding shows until the traveller finishes it (or replays it from "You"). */}
        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="onboarding" options={{ headerShown: false, animation: "fade" }} />
        </Stack.Protected>

        <Stack.Protected guard={onboarded}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, animation: "fade" }} />
          <Stack.Screen
            name="trip/[id]/index"
            options={{
              title: "",
              headerTransparent: true,
              headerTintColor: "#FFFFFF",
              headerStyle: { backgroundColor: "transparent" },
            }}
          />
          <Stack.Screen name="trip/editor" options={{ title: "New trip", ...sheet }} />
          <Stack.Screen name="trip/[id]/activity" options={{ title: "New activity", ...sheet }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
