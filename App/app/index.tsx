import { useRouter } from "expo-router";
import { useUnstableNativeVariable, vars } from "nativewind";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const canvas = useUnstableNativeVariable("--color-canvas");
  const textColor = useUnstableNativeVariable("--color-ink");

  const cream = typeof canvas === "string" && /^#[0-9a-f]{6}$/i.test(canvas) ? canvas : "#fcf9f2";
  const ink = typeof textColor === "string" && /^#[0-9a-f]{6}$/i.test(textColor) ? textColor : "#20291f";
  const statusBarFade = `linear-gradient(180deg, ${cream}b3 0%, ${cream}00 100%)`;
  const contentFade = `linear-gradient(180deg, ${ink}00 0px, ${ink}cf 76px, ${ink}e3 100%)`;
  const welcomeButtons = vars({
    "--color-canvas": `${cream}0a`,
    "--color-tertiary": cream,
    "--color-tertiary-pressed": `${cream}26`,
  });

  return (
    <View className="flex-1 bg-ink">
      <Image
        accessible
        accessibilityLabel="A farmer driving a compact tractor through a maize field"
        className="h-full w-full"
        resizeMode="cover"
        source={require("@/assets/welcome-tractor.jpg")}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        className="absolute inset-x-0 top-0"
        style={{
          height: Math.max(64, insets.top + 20),
          backgroundImage: statusBarFade,
        }}
      />

      <ScrollView
        contentContainerClassName="flex-grow justify-end"
        contentContainerStyle={{ paddingTop: insets.top }}
        contentInsetAdjustmentBehavior="never"
      >
        <SafeAreaView
          edges={["left", "right", "bottom"]}
          className="pt-[76px]"
          style={{ backgroundImage: contentFade }}
        >
          <View className="w-full max-w-[460px] gap-6 self-center px-[26px] pb-[22px]">
            <View className="gap-3">
              <Text accessibilityRole="header" className="welcome-title">
                Farm Equipment Rental
              </Text>
              <Text className="body-text text-canvas">
                Rent the farm equipment you need. Earn money by renting out equipment you own.
              </Text>
            </View>

            <View className="gap-3" style={welcomeButtons}>
              <Button label="Create account" onPress={() => router.navigate("/sign-up")} />
              <Button
                label="Sign in"
                variant="tertiary"
                onPress={() => router.navigate("/sign-in")}
              />
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}
