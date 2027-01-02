import { useState, type ReactNode, type Ref } from "react";
import { Pressable, Text, TextInput, View, type TextInputProps } from "react-native";

import type { TextInputRef } from "@/types";

interface FormFieldProps extends TextInputProps {
  label: string;
  hint?: string;
  error?: string;
  trailing?: ReactNode;
  ref?: Ref<TextInputRef>;
}

export function FormField({
  label,
  hint,
  error,
  trailing,
  ref,
  onFocus,
  onBlur,
  ...inputProps
}: FormFieldProps) {
  const [focused, setFocused] = useState(false);
  const stateStyle = error ? "field-box-error" : focused ? "field-box-focused" : "";

  return (
    <View className="gap-[5px]">
      <Text className="field-label">{label}</Text>
      <View className={`field-box ${stateStyle}`}>
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          className="field-input placeholder:text-muted"
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          ref={ref}
        />
        {trailing}
      </View>
      {error ? (
        <Text accessibilityLiveRegion="polite" className="field-error-text">{error}</Text>
      ) : hint && (
        <Text className="helper-text">{hint}</Text>
      )}
    </View>
  );
}

export function PasswordField(props: Omit<FormFieldProps, "label" | "trailing">) {
  const [visible, setVisible] = useState(false);

  return (
    <FormField
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      label="Password"
      secureTextEntry={!visible}
      trailing={
        <Pressable
          accessibilityLabel={visible ? "Hide password" : "Show password"}
          accessibilityRole="button"
          className="auth-link min-w-[56px] items-center"
          onPress={() => setVisible((previous) => !previous)}
        >
          <Text className="auth-link-label">{visible ? "Hide" : "Show"}</Text>
        </Pressable>
      }
    />
  );
}
