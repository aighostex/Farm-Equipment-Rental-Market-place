import type { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function MarketplaceScreen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-canvas">
      <ScrollView contentContainerClassName="grow px-[20px] py-[22px]">
        <View className="w-full max-w-[520px] gap-5 self-center">
          <Text accessibilityRole="header" className="screen-title">{title}</Text>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
