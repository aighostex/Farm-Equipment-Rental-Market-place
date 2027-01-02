import { Link } from "expo-router";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { DottedBackground } from "@/components/DottedBackground";
import { useSession } from "@/providers/AuthProvider";

interface AuthScreenProps {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  showWelcomeLink?: boolean;
}

export function AuthScreen({
  title,
  description,
  children,
  footer,
  showWelcomeLink = false,
}: AuthScreenProps) {
  const { startPreview } = useSession();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <DottedBackground />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-[20px] py-[24px]"
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          keyboardShouldPersistTaps="handled"
        >
          <View className="w-full max-w-[440px] gap-[18px] self-center">
            {showWelcomeLink && (
              <View className="flex-row flex-wrap items-center justify-between gap-2">
                <Link href="/" dismissTo asChild>
                  <Pressable
                    accessibilityLabel="Back to welcome"
                    accessibilityRole="link"
                    className="auth-back"
                  >
                    <View className="h-[22px] w-[22px] justify-center">
                      <View className="ml-[3px] h-[2px] w-[16px] rounded-full bg-primary" />
                      <View className="absolute left-[4px] top-[6px] h-[10px] w-[10px] rotate-45 border-b-2 border-l-2 border-primary" />
                    </View>
                  </Pressable>
                </Link>
                {__DEV__ && (
                  <Button label="Continue to tabs" variant="tertiary" onPress={startPreview} />
                )}
              </View>
            )}
            <View className="gap-2 px-1">
              <Text className="brand-text">Farm Equipment Rental</Text>
              <Text accessibilityRole="header" className="screen-title">{title}</Text>
              {description && <Text className="body-text">{description}</Text>}
            </View>
            <View className="surface-card">{children}</View>
            {footer}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

interface AuthFooterLinkProps {
  prompt: string;
  label: string;
  href: "/sign-in" | "/sign-up";
}

export function AuthFooterLink({ prompt, label, href }: AuthFooterLinkProps) {
  return (
    <View className="flex-row flex-wrap items-center justify-center">
      <Text className="body-text">{prompt}</Text>
      <Link href={href} replace asChild>
        <Pressable accessibilityRole="link" className="auth-link">
          <Text className="auth-link-label">{label}</Text>
        </Pressable>
      </Link>
    </View>
  );
}
