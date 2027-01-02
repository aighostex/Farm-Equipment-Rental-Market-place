import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Link } from "expo-router";
import { useUnstableNativeVariable } from "nativewind";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { formatNaira } from "@/lib/equipment";
import type { EquipmentListing } from "@/types";

export function EquipmentPhoto({ listing, describe = false }: { listing: EquipmentListing; describe?: boolean }) {
  return (
    <Image
      source={listing.image}
      style={styles.photo}
      resizeMode="cover"
      accessible={describe}
      accessibilityLabel={describe ? `Illustrative photo of the ${listing.name}` : undefined}
    />
  );
}

export function EquipmentLocation({ listing }: { listing: EquipmentListing }) {
  const muted = useUnstableNativeVariable("--color-muted") ?? "#4f5b50";

  return (
    <View className="flex-row items-center gap-1.5">
      <MaterialCommunityIcons name="map-marker-outline" color={muted} size={17} />
      <Text className="helper-text shrink">{listing.town}, {listing.state}</Text>
    </View>
  );
}

export function EquipmentRate({ dailyRate }: { dailyRate: number }) {
  return (
    <Text className="equipment-rate">
      {formatNaira(dailyRate)} <Text className="helper-text font-normal">/ day</Text>
    </Text>
  );
}

export function EquipmentAvailability({ available }: { available: boolean }) {
  return (
    <View className="equipment-status">
      <View className={`h-[6px] w-[6px] rounded-full ${available ? "bg-primary" : "bg-tertiary"}`} />
      <Text className={`equipment-status-label ${available ? "text-primary" : "text-tertiary"}`}>
        {available ? "Available" : "Currently booked"}
      </Text>
    </View>
  );
}

export function EquipmentCard({ listing }: { listing: EquipmentListing }) {
  const muted = useUnstableNativeVariable("--color-muted") ?? "#4f5b50";

  return (
    <Link href={{ pathname: "/marketplace/equipment/[id]", params: { id: listing.id } }} push asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${listing.name}, ${listing.town}, ${listing.state}, ${formatNaira(listing.dailyRate)} per day, ${listing.available ? "available" : "currently booked"}`}
        className="equipment-list-row"
      >
        <View className="equipment-list-photo">
          <EquipmentPhoto listing={listing} />
        </View>
        <View className="min-w-0 flex-1 gap-2">
          <View className="gap-1">
            <Text className="equipment-list-name">{listing.name}</Text>
            <EquipmentLocation listing={listing} />
          </View>
          <View className="gap-1">
            <EquipmentRate dailyRate={listing.dailyRate} />
            <EquipmentAvailability available={listing.available} />
          </View>
        </View>
        <MaterialCommunityIcons name="chevron-right" color={muted} size={18} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  photo: { width: "100%", height: "100%" },
});
