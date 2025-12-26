import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { MatchProvider } from "../src/context/MatchContext"; /* ← TAMBAHAN SAJA */

export default function RootLayout() {
  return (
    <MatchProvider> 
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="light" />

        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </GestureHandlerRootView>
    </MatchProvider>
  );
}
