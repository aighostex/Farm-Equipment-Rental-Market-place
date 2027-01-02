import { useRef, useState } from "react";
import { Keyboard, View } from "react-native";

import { Button } from "@/components/Button";
import { AuthFooterLink, AuthScreen } from "@/components/auth/AuthScreen";
import { FormField, PasswordField } from "@/components/auth/FormField";
import { FormMessage } from "@/components/auth/FormMessage";
import { useRequest } from "@/hooks/useRequest";
import { signUpWithPhone } from "@/lib/auth";
import { validateSignUp } from "@/lib/auth-input";
import { checkMarketplaceHealth } from "@/lib/marketplace-api";
import type { SignUpValues, TextInputRef } from "@/types";

const emptyForm: SignUpValues = { fullName: "", phone: "", email: "", password: "" };

function ConnectionTest() {
  const request = useRequest("We couldn’t check the marketplace connection.");
  const [connected, setConnected] = useState(false);

  function check() {
    void request.run(async () => {
      setConnected(false);
      await checkMarketplaceHealth();
      setConnected(true);
    });
  }

  return (
    <View className="gap-2">
      <Button label="Check API connection" variant="tertiary" onPress={check} loading={request.loading} />
      {request.error && <FormMessage tone="error">{request.error}</FormMessage>}
      {connected && <FormMessage>API reachable. Sign in to check your account connection.</FormMessage>}
    </View>
  );
}

export default function SignUpScreen() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof SignUpValues, string>>>({});
  const [verificationPending, setVerificationPending] = useState(false);
  const request = useRequest("We couldn’t create your account. Try again.");
  const fullNameInput = useRef<TextInputRef>(null);
  const phoneInput = useRef<TextInputRef>(null);
  const emailInput = useRef<TextInputRef>(null);
  const passwordInput = useRef<TextInputRef>(null);

  function updateField(field: keyof SignUpValues, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    request.clearError();
  }

  function submit() {
    const { errors: nextErrors, values } = validateSignUp(form);
    setErrors(nextErrors);

    const fields = [
      [nextErrors.fullName, fullNameInput],
      [nextErrors.phone, phoneInput],
      [nextErrors.email, emailInput],
      [nextErrors.password, passwordInput],
    ] as const;
    const firstInvalidField = fields.find(([error]) => error);
    if (firstInvalidField) {
      firstInvalidField[1].current?.focus();
      return;
    }

    Keyboard.dismiss();
    void request.run(async () => {
      const status = await signUpWithPhone(values);
      if (status === "verification-pending") {
        setForm(emptyForm);
        setVerificationPending(true);
      }
    });
  }

  const signInLink = (
    <AuthFooterLink prompt="Already have an account?" label="Sign in" href="/sign-in" />
  );

  if (verificationPending) {
    return (
      <AuthScreen
        title="Phone verification needed"
        showWelcomeLink
        footer={<AuthFooterLink prompt="Verified your number?" label="Sign in" href="/sign-in" />}
      >
        <FormMessage>Once your number is verified, use your phone number and password to sign in.</FormMessage>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      title="Create your account"
      description="Rent farm equipment or list your own to earn money."
      showWelcomeLink
      footer={
        <View>
          {signInLink}
          {__DEV__ && <ConnectionTest />}
        </View>
      }
    >
      <FormField
        label="Full name"
        autoCapitalize="words"
        autoComplete="name"
        editable={!request.loading}
        error={errors.fullName}
        maxLength={120}
        onChangeText={(value) => updateField("fullName", value)}
        onSubmitEditing={() => phoneInput.current?.focus()}
        ref={fullNameInput}
        returnKeyType="next"
        value={form.fullName}
      />
      <FormField
        label="Phone number"
        autoComplete="tel"
        editable={!request.loading}
        error={errors.phone}
        keyboardType="phone-pad"
        maxLength={40}
        onChangeText={(value) => updateField("phone", value)}
        onSubmitEditing={() => emailInput.current?.focus()}
        placeholder="0803 123 4567"
        ref={phoneInput}
        returnKeyType="next"
        value={form.phone}
      />
      <FormField
        label="Email address (optional)"
        hint="For now, you’ll sign in with your phone number."
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        editable={!request.loading}
        error={errors.email}
        keyboardType="email-address"
        maxLength={254}
        onChangeText={(value) => updateField("email", value)}
        onSubmitEditing={() => passwordInput.current?.focus()}
        ref={emailInput}
        returnKeyType="next"
        value={form.email}
      />
      <PasswordField
        autoComplete="new-password"
        editable={!request.loading}
        error={errors.password}
        onChangeText={(value) => updateField("password", value)}
        onSubmitEditing={submit}
        ref={passwordInput}
        returnKeyType="go"
        value={form.password}
      />
      {request.error && <FormMessage tone="error">{request.error}</FormMessage>}
      <Button label="Create account" onPress={submit} loading={request.loading} />
    </AuthScreen>
  );
}
