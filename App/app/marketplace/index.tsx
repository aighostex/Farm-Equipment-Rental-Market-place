import { useRouter } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/Button";
import { MarketplaceScreen } from "@/components/MarketplaceScreen";
import { FormMessage } from "@/components/auth/FormMessage";
import { useSession } from "@/providers/AuthProvider";

export default function HomeScreen() {
  const router = useRouter();
  const { isPreview } = useSession();

  return (
    <MarketplaceScreen title="Home">
      {isPreview && <FormMessage>You’re previewing the app tabs.</FormMessage>}
      <View className="surface-card">
        <Button label="Find equipment" onPress={() => router.navigate("/marketplace/equipment")} />
        <Button label="View rentals" variant="tertiary" onPress={() => router.navigate("/marketplace/rentals")} />
      </View>
    </MarketplaceScreen>
  );
}
