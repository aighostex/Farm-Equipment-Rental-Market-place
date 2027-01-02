import { Text, View } from "react-native";

import { MarketplaceScreen } from "@/components/MarketplaceScreen";

export default function RentalsScreen() {
  return (
    <MarketplaceScreen title="Rentals">
      <View className="surface-card">
        <Text className="body-text">Your rental requests, offers, and bookings will appear here.</Text>
      </View>
    </MarketplaceScreen>
  );
}
