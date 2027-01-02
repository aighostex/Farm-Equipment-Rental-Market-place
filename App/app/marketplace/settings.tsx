import { Text, View } from "react-native";

import { Button } from "@/components/Button";
import { MarketplaceScreen } from "@/components/MarketplaceScreen";
import { FormMessage } from "@/components/auth/FormMessage";
import { useRequest } from "@/hooks/useRequest";
import { signOut } from "@/lib/auth";
import { useAccountConnection } from "@/providers/AccountConnectionProvider";
import { useSession } from "@/providers/AuthProvider";

export default function SettingsScreen() {
  const { isPreview, stopPreview } = useSession();
  const { connected, profileSaved, loading, error, check } = useAccountConnection();
  const signOutRequest = useRequest("We couldn’t sign you out. Try again.");

  if (isPreview) {
    return (
      <MarketplaceScreen title="Settings">
        <View className="surface-card">
          <Text className="body-text">You’re previewing the app tabs.</Text>
          <Button label="Exit preview" variant="tertiary" onPress={stopPreview} />
        </View>
      </MarketplaceScreen>
    );
  }

  let message = "Checking your marketplace account…";
  if (connected && !loading) {
    message = profileSaved
      ? "Connected to the marketplace. Your profile was saved."
      : "Connected to the marketplace. Your sign-in was verified.";
  }

  return (
    <MarketplaceScreen title="Settings">
      <View className="surface-card">
        <Text accessibilityRole="header" className="field-label">Account</Text>
        <FormMessage tone={error ? "error" : "info"}>{error ?? message}</FormMessage>
        <Button
          label={error ? "Try again" : "Check connection"}
          onPress={check}
          loading={loading}
          disabled={signOutRequest.loading}
        />
        {signOutRequest.error && <FormMessage tone="error">{signOutRequest.error}</FormMessage>}
        <Button
          label="Sign out"
          variant="tertiary"
          onPress={() => { void signOutRequest.run(signOut); }}
          loading={signOutRequest.loading}
          disabled={loading}
        />
      </View>
    </MarketplaceScreen>
  );
}
