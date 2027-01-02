import { useRef, useState } from "react";
import { Keyboard, Pressable, Text, View } from "react-native";

import { Button } from "@/components/Button";
import { AuthFooterLink, AuthScreen } from "@/components/auth/AuthScreen";
import { FormField, PasswordField } from "@/components/auth/FormField";
import { FormMessage } from "@/components/auth/FormMessage";
import { useRequest } from "@/hooks/useRequest";
import { signIn } from "@/lib/auth";
import { validateSignIn } from "@/lib/auth-input";
import type { SignInMethod, TextInputRef } from "@/types";

const methods = [
  { value: "phone", label: "Phone number" },
  { value: "email", label: "Email address" },
] as const;

export default function SignInScreen() {
  const [method, setMethod] = useState<SignInMethod>("phone");
  const [identifiers, setIdentifiers] = useState({ phone: "", email: "" });
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const request = useRequest("We couldn’t sign you in. Try again.");
  const identifierInput = useRef<TextInputRef>(null);
  const passwordInput = useRef<TextInputRef>(null);
  const phoneSelected = method === "phone";

  function changeMethod(value: SignInMethod) {
    if (value === method) return;
    setMethod(value);
    setErrors({});
    request.clearError();
  }

  function updateIdentifier(value: string) {
    setIdentifiers((previous) => ({ ...previous, [method]: value }));
    setErrors((previous) => ({ ...previous, identifier: undefined }));
    request.clearError();
  }

  function updatePassword(value: string) {
    setPassword(value);
    setErrors((previous) => ({ ...previous, password: undefined }));
    request.clearError();
  }

  function submit() {
    const { errors: nextErrors, identifier } = validateSignIn(method, identifiers[method], password);
    setErrors(nextErrors);

    if (nextErrors.identifier || nextErrors.password) {
      const input = nextErrors.identifier ? identifierInput : passwordInput;
      input.current?.focus();
      return;
    }

    Keyboard.dismiss();
    void request.run(() => signIn(method, identifier, password));
  }

  return (
    <AuthScreen
      title="Sign in"
      description="Use the phone number or email address on your account."
      showWelcomeLink
      footer={<AuthFooterLink prompt="New here?" label="Create account" href="/sign-up" />}
    >
      <View className="flex-row gap-2">
        {methods.map(({ value, label }) => {
          const selected = value === method;
          return (
            <Pressable
              key={value}
              accessibilityLabel={`Sign in with ${label.toLowerCase()}`}
              accessibilityRole="button"
              accessibilityState={{ selected, disabled: request.loading }}
              className={selected ? "method-option method-option-selected" : "method-option"}
              disabled={request.loading}
              onPress={() => changeMethod(value)}
            >
              <Text className="field-label text-center">{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <FormField
        label={phoneSelected ? "Phone number" : "Email address"}
        autoCapitalize="none"
        autoComplete="username"
        autoCorrect={false}
        editable={!request.loading}
        error={errors.identifier}
        keyboardType={phoneSelected ? "phone-pad" : "email-address"}
        maxLength={phoneSelected ? 40 : 254}
        onChangeText={updateIdentifier}
        onSubmitEditing={() => passwordInput.current?.focus()}
        placeholder={phoneSelected ? "0803 123 4567" : "you@example.com"}
        ref={identifierInput}
        returnKeyType="next"
        value={identifiers[method]}
      />
      <PasswordField
        autoComplete="current-password"
        editable={!request.loading}
        error={errors.password}
        onChangeText={updatePassword}
        onSubmitEditing={submit}
        ref={passwordInput}
        returnKeyType="go"
        value={password}
      />
      {request.error && <FormMessage tone="error">{request.error}</FormMessage>}
      <Button label="Sign in" onPress={submit} loading={request.loading} />
    </AuthScreen>
  );
}
