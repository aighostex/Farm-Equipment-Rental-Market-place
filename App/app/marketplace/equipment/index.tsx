import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useUnstableNativeVariable } from "nativewind";
import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { EquipmentCard } from "@/components/equipment/EquipmentListing";
import { defaultEquipmentFilters, equipmentCategories, filterEquipment } from "@/lib/equipment";
import { sampleEquipment } from "@/lib/sample-equipment";
import type { EquipmentCategory, EquipmentFilters } from "@/types";

const categories = Object.entries(equipmentCategories) as [EquipmentCategory, string][];
const categoryOptions = [["all", "All"], ...categories] as const;

interface SearchFieldProps {
  label: string;
  placeholder: string;
  icon: "magnify" | "map-marker-outline";
  value: string;
  onChangeText: (value: string) => void;
}

function SearchField({ label, placeholder, icon, value, onChangeText }: SearchFieldProps) {
  const muted = useUnstableNativeVariable("--color-muted") ?? "#4f5b50";
  const [focused, setFocused] = useState(false);

  return (
    <View className={`equipment-search-row ${focused ? "equipment-search-row-focused" : ""}`}>
      <MaterialCommunityIcons name={icon} size={20} color={muted} />
      <View className="flex-1 justify-center py-1.5">
        <Text className="equipment-search-label">{label}</Text>
        <TextInput
          accessibilityLabel={label}
          className="equipment-search-input placeholder:text-muted"
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          returnKeyType="search"
        />
      </View>
      {!!value && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Clear ${label.toLowerCase()}`}
          className="equipment-icon-button"
          onPress={() => onChangeText("")}
        >
          <MaterialCommunityIcons name="close" size={19} color={muted} />
        </Pressable>
      )}
    </View>
  );
}

export default function EquipmentScreen() {
  const [filters, setFilters] = useState(defaultEquipmentFilters);
  const results = filterEquipment(sampleEquipment, filters);
  const primary = useUnstableNativeVariable("--color-primary") ?? "#237447";

  function updateFilter<Key extends keyof EquipmentFilters>(key: Key, value: EquipmentFilters[Key]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-canvas">
      <FlatList
        className="w-full max-w-[560px] self-center"
        contentContainerClassName="px-5 pb-5 pt-5"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={results}
        keyExtractor={(listing) => listing.id}
        renderItem={({ item }) => <EquipmentCard listing={item} />}
        ItemSeparatorComponent={() => <View className="equipment-divider" />}
        ListHeaderComponent={(
          <View className="gap-3 pb-1">
            <Text accessibilityRole="header" className="equipment-title">Equipment</Text>

            <View className="equipment-panel">
              <SearchField
                label="Search equipment"
                placeholder="Tractor, water pump…"
                icon="magnify"
                value={filters.keyword}
                onChangeText={(value) => updateFilter("keyword", value)}
              />
              <View className="equipment-divider mx-4" />
              <SearchField
                label="Location"
                placeholder="Town or state"
                icon="map-marker-outline"
                value={filters.location}
                onChangeText={(value) => updateFilter("location", value)}
              />
            </View>

            <View className="equipment-categories">
              {categoryOptions.map(([category, label]) => {
                const selected = filters.category === category;
                return (
                  <Pressable
                    key={category}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    className={`equipment-category ${selected ? "equipment-category-selected" : ""}`}
                    onPress={() => updateFilter("category", category)}
                  >
                    <Text className={`equipment-control-label ${selected ? "text-primary" : "text-muted"}`}>
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View className="flex-row flex-wrap items-center justify-between gap-x-3">
              <View className="gap-0.5">
                <Text accessibilityRole="header" className="equipment-heading">Sample listings</Text>
                <Text accessibilityLiveRegion="polite" className="helper-text">
                  {results.length} {results.length === 1 ? "result" : "results"}
                </Text>
              </View>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel="Available only"
                accessibilityState={{ checked: filters.availableOnly }}
                className="min-h-[48px] flex-row items-center gap-2"
                onPress={() => setFilters((current) => ({ ...current, availableOnly: !current.availableOnly }))}
              >
                <MaterialCommunityIcons
                  name={filters.availableOnly ? "checkbox-marked" : "checkbox-blank-outline"}
                  size={21}
                  color={primary}
                />
                <Text className="equipment-control-label text-ink">Available only</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={(
          <View className="items-start gap-4 py-6">
            <View className="gap-1">
              <Text accessibilityRole="header" className="equipment-heading">No equipment found</Text>
              <Text className="body-text text-muted">Try a different equipment name or location.</Text>
            </View>
            <Button label="Clear filters" variant="tertiary" onPress={() => setFilters(defaultEquipmentFilters)} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
