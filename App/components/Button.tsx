import { ActivityIndicator, Pressable, Text } from "react-native";

import type { ButtonProps, ButtonVariant } from "@/types";

const buttonStyles = {
  primary: {
    container: "button-primary",
    foreground: "button-primary-foreground",
  },
  secondary: { container: "button-secondary", foreground: "text-ink" },
  tertiary: { container: "button-tertiary", foreground: "text-tertiary" },
} satisfies Record<ButtonVariant, { container: string; foreground: string }>;

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
}: ButtonProps) {
  const isUnavailable = disabled || loading;
  const styles =
    disabled && !loading
      ? { container: "button-disabled", foreground: "text-muted" }
      : buttonStyles[variant];

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled: isUnavailable, busy: loading }}
      className={`button ${styles.container}`}
      disabled={isUnavailable}
      onPress={onPress}
    >
      {loading && (
        <ActivityIndicator className={styles.foreground} size="small" />
      )}
      <Text className={`button-label ${styles.foreground}`}>{label}</Text>
    </Pressable>
  );
}
