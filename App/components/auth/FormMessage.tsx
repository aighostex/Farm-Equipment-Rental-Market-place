import { Text, View } from "react-native";

export function FormMessage({
  children,
  tone = "info",
}: {
  children: string;
  tone?: "info" | "error";
}) {
  const isError = tone === "error";

  return (
    <View className={isError ? "form-message form-message-error" : "form-message"}>
      <Text
        accessibilityLiveRegion={isError ? "assertive" : "polite"}
        accessibilityRole={isError ? "alert" : undefined}
        className={isError ? "field-error-text" : "helper-text"}
      >
        {children}
      </Text>
    </View>
  );
}
