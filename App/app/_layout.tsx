import "@/global.css";
import { DMSans_400Regular } from "@expo-google-fonts/dm-sans/400Regular";
import { DMSans_600SemiBold } from "@expo-google-fonts/dm-sans/600SemiBold";
import { DMSans_700Bold } from "@expo-google-fonts/dm-sans/700Bold";
import { useFonts, type FontFamilyDefinition } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Text, View } from "react-native";

import { AuthProvider, useSession } from "@/providers/AuthProvider";

const appFonts: FontFamilyDefinition[] = [
  {
    fontFamily: "DM Sans",
    fontDefinitions: [
      { path: DMSans_400Regular, weight: 400 },
      { path: DMSans_600SemiBold, weight: 600 },
      { path: DMSans_700Bold, weight: 700 },
    ],
  },
];

function RootNavigator() {
  const { session, loading, isPreview } = useSession();
  const [fontsLoaded, fontError] = useFonts(appFonts);
  const canOpenTabs = !!session || isPreview;

  if (loading || (!fontsLoaded && !fontError)) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-canvas">
        <ActivityIndicator className="text-primary" />
        <Text className="text-[16px] text-ink">Opening the marketplace…</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!canOpenTabs} redirectTo="marketplace">
        <Stack.Screen name="index" />
        <Stack.Screen name="sign-up" />
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
      <Stack.Protected guard={canOpenTabs} redirectTo="index">
        <Stack.Screen name="marketplace" />
      </Stack.Protected>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="account" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
      <StatusBar style="dark" />
    </AuthProvider>
  );
}
