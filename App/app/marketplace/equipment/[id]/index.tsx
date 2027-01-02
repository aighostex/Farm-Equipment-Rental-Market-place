import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";

import { Button } from "@/components/Button";
import { EquipmentAvailability, EquipmentLocation, EquipmentPhoto, EquipmentRate } from "@/components/equipment/EquipmentListing";
import { EquipmentPage } from "@/components/equipment/EquipmentPage";
import { findSampleEquipment } from "@/lib/sample-equipment";

export default function EquipmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const listing = findSampleEquipment(id);

  if (!listing) {
    return (
      <EquipmentPage backTo="/marketplace/equipment" backLabel="Equipment">
        <Text accessibilityRole="header" className="equipment-title">Listing unavailable</Text>
        <Text className="body-text text-muted">Go back to see equipment you can browse.</Text>
      </EquipmentPage>
    );
  }

  const footer = (
    <View className="flex-row flex-wrap items-center gap-x-5 gap-y-2">
      <View>
        <Text className="helper-text">Listed rate</Text>
        <EquipmentRate dailyRate={listing.dailyRate} />
      </View>
      <View className="min-w-[145px] flex-1">
        <Button
          label={listing.available ? "Request rental" : "Currently booked"}
          disabled={!listing.available}
          onPress={() => router.push({ pathname: "/marketplace/equipment/[id]/request", params: { id: listing.id } })}
        />
      </View>
    </View>
  );

  return (
    <EquipmentPage backTo="/marketplace/equipment" backLabel="Equipment" footer={footer}>
      <View className="equipment-detail-photo">
        <EquipmentPhoto listing={listing} describe />
      </View>
      <View className="gap-2">
        <Text className="helper-text">Sample listing</Text>
        <Text accessibilityRole="header" className="equipment-title">{listing.name}</Text>
        <View className="flex-row flex-wrap items-center gap-x-4 gap-y-2">
          <EquipmentLocation listing={listing} />
          <EquipmentAvailability available={listing.available} />
        </View>
      </View>
      <View className="equipment-divider" />
      <View className="gap-2">
        <Text accessibilityRole="header" className="equipment-heading">About this equipment</Text>
        <Text className="body-text text-muted">{listing.description}</Text>
      </View>
      {listing.available && (
        <View className="gap-2">
          <Text accessibilityRole="header" className="equipment-heading">How rental requests work</Text>
          <Text className="body-text text-muted">
            Tell the provider what work you need and when. You can suggest a price and exchange offers before confirming a booking.
          </Text>
        </View>
      )}
    </EquipmentPage>
  );
}
