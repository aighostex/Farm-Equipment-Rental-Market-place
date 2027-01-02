import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Link, type Href } from "expo-router";
import { useUnstableNativeVariable } from "nativewind";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface EquipmentPageProps {
  backTo: Href;
  backLabel: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function EquipmentPage({ backTo, backLabel, children, footer }: EquipmentPageProps) {
  const primary = useUnstableNativeVariable("--color-primary") ?? "#237447";

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-canvas">
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerClassName="pb-6 pt-2"
        >
          <View className="w-full max-w-[560px] gap-4 self-center px-5">
            <Link href={backTo} dismissTo asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={backLabel}
                className="min-h-[48px] flex-row items-center gap-2 self-start pr-2"
              >
                <MaterialCommunityIcons name="arrow-left" color={primary} size={22} />
                <Text className="equipment-control-label text-primary">{backLabel}</Text>
              </Pressable>
            </Link>
            {children}
          </View>
        </ScrollView>
        {footer && (
          <View className="equipment-footer">
            <View className="w-full max-w-[560px] self-center px-5 py-3">{footer}</View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
