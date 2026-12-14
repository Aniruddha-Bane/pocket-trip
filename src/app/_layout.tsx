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
        {/* The welcome screen is shown until the traveller taps "Let's start". */}
        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="welcome" options={{ headerShown: false, animation: "fade" }} />
        </Stack.Protected>

        <Stack.Protected guard={onboarded}>
          <Stack.Screen
            name="index"
            options={{
              title: "Pocket Trip",
              headerLargeTitleEnabled: true,
              headerLargeStyle: { backgroundColor: c.canvas },
              headerLargeTitleStyle: { color: c.onCanvas },
            }}
          />
          <Stack.Screen
            name="trip/[id]/index"
            options={{
              title: "",
              headerTransparent: true,
              headerTintColor: "#FFFFFF",
              headerStyle: { backgroundColor: "transparent" },
            }}
          />
          <Stack.Screen
            name="trip/new"
            options={{
              title: "New trip",
              presentation: "modal",
              headerStyle: { backgroundColor: c.surface },
              headerTintColor: c.ink,
              headerTitleStyle: { color: c.ink },
              contentStyle: { backgroundColor: c.surface },
            }}
          />
          <Stack.Screen
            name="trip/[id]/add-activity"
            options={{
              title: "New activity",
              presentation: "modal",
              headerStyle: { backgroundColor: c.surface },
              headerTintColor: c.ink,
              headerTitleStyle: { color: c.ink },
              contentStyle: { backgroundColor: c.surface },
            }}
          />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
