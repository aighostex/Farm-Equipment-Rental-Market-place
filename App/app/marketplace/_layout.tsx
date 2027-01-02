import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import { useUnstableNativeVariable } from "nativewind";
import { Platform, StyleSheet, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AccountConnectionProvider } from "@/providers/AccountConnectionProvider";
import { useSession } from "@/providers/AuthProvider";

export const unstable_settings = { anchor: "index" };

const tabs = [
  { name: "index", label: "Home", icon: "home-variant-outline", selectedIcon: "home-variant" },
  { name: "equipment", label: "Equipment", icon: "tractor", selectedIcon: "tractor" },
  { name: "rentals", label: "Rentals", icon: "calendar-clock-outline", selectedIcon: "calendar-clock" },
  { name: "settings", label: "Settings", icon: "cog-outline", selectedIcon: "cog" },
] as const;

export default function MarketplaceLayout() {
  const { session } = useSession();
  const insets = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const floating = Platform.OS === "ios";
  const canvas = useUnstableNativeVariable("--color-canvas") ?? "#fcf9f2";
  const surface = useUnstableNativeVariable("--color-form-surface") ?? "#fffdf7";
  const border = useUnstableNativeVariable("--color-card-border") ?? "#ddc9a6";
  const active = useUnstableNativeVariable("--color-primary") ?? "#237447";
  const inactive = useUnstableNativeVariable("--color-muted") ?? "#4f5b50";
  const barHeight = Math.max(64, 44 + Math.ceil(18 * fontScale));
  const barStyle = {
    backgroundColor: surface,
    borderTopColor: border,
    height: barHeight + (floating ? 0 : insets.bottom),
  };

  return (
    <AccountConnectionProvider key={session?.user.id ?? "preview"}>
      <Tabs
        backBehavior="initialRoute"
        safeAreaInsets={floating ? { bottom: 0, left: 0, right: 0 } : undefined}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: canvas },
          tabBarLabelPosition: "below-icon",
          tabBarActiveTintColor: active,
          tabBarInactiveTintColor: inactive,
          tabBarItemStyle: styles.item,
          tabBarLabelStyle: styles.label,
          tabBarStyle: floating
            ? [barStyle, styles.floatingBar, {
                borderColor: border,
                marginBottom: Math.max(insets.bottom, 8) + 6,
                marginLeft: insets.left + 16,
                marginRight: insets.right + 16,
              }]
            : barStyle,
        }}
      >
        {tabs.map(({ name, label, icon, selectedIcon }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title: label,
              tabBarIcon: ({ focused }) => (
                <MaterialCommunityIcons
                  name={focused ? selectedIcon : icon}
                  size={24}
                  color={focused ? active : inactive}
                />
              ),
            }}
          />
        ))}
      </Tabs>
    </AccountConnectionProvider>
  );
}

const styles = StyleSheet.create({
  floatingBar: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 26,
    marginTop: 6,
    paddingHorizontal: 5,
    shadowColor: "#20291f",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
  },
  item: {
    borderRadius: 17,
    marginHorizontal: 3,
    marginVertical: 5,
  },
  label: {
    fontFamily: "DM Sans",
    fontSize: 12,
    fontWeight: "600",
  },
});
