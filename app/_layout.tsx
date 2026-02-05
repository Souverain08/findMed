import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "./global.css";

import * as NavigationBar from "expo-navigation-bar";
import * as SystemUI from "expo-system-ui";
import React, { useEffect } from "react";
import { Platform, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#0F1729",
    card: "#0F1729",
  },
};

export const unstable_settings = {
  anchor: "onboarding/index",
};

export default function RootLayout() {
  useEffect(() => {
    async function configureSystemUI() {
      if (Platform.OS === "android") {
        try {
          // Set system-level background color to avoid white flashes/gaps
          await SystemUI.setBackgroundColorAsync("#0F1729");

          // Hide navigation bar but keep it accessible on swipe
          await NavigationBar.setVisibilityAsync("hidden");
          await NavigationBar.setBehaviorAsync("overlay-swipe");

          // Ensure navigation bar area is transparent
          await NavigationBar.setBackgroundColorAsync("#00000000");
        } catch (e) {
          console.error("Error setting system UI", e);
        }
      }
    }
    configureSystemUI();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#0F1729" }}>
      <StatusBar style="light" backgroundColor="#0F1729" translucent />
      <ThemeProvider value={CustomDarkTheme}>
        <View style={{ flex: 1, backgroundColor: "#0F1729" }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "#0F1729" },
            }}
          >
            <Stack.Screen name="onboarding/index" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="modal"
              options={{ presentation: "modal", title: "Modal" }}
            />
          </Stack>
        </View>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
