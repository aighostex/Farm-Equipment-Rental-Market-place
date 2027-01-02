import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Keyboard, Text, View } from "react-native";

import { Button } from "@/components/Button";
import { FormField } from "@/components/auth/FormField";
import { FormMessage } from "@/components/auth/FormMessage";
import { EquipmentRate } from "@/components/equipment/EquipmentListing";
import { EquipmentPage } from "@/components/equipment/EquipmentPage";
import { formatNaira } from "@/lib/equipment";
import { formatRequestDate, formatRequestDateInput, parseProposedDailyRate, validateRentalRequest } from "@/lib/rental-request";
import { findSampleEquipment } from "@/lib/sample-equipment";
import type { RentalRequestValues } from "@/types";

const emptyRequest: RentalRequestValues = {
  operation: "",
  location: "",
  date: "",
  duration: "",
  proposedDailyRate: "",
};

export default function EquipmentRequestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const listing = findSampleEquipment(id);
  const [values, setValues] = useState(emptyRequest);
  const [attempted, setAttempted] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const errors = attempted ? validateRentalRequest(values) : {};

  function updateValue(field: keyof RentalRequestValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function reviewRequest() {
    setAttempted(true);
    if (Object.keys(validateRentalRequest(values)).length) return;
    Keyboard.dismiss();
    setReviewing(true);
  }

  if (!listing?.available) {
    return (
      <EquipmentPage backTo="/marketplace/equipment" backLabel="Equipment">
        <Text accessibilityRole="header" className="equipment-title">Equipment unavailable</Text>
        <Text className="body-text text-muted">Choose an available listing to start a rental request.</Text>
      </EquipmentPage>
    );
  }

  const days = Number(values.duration);
  const proposedRate = parseProposedDailyRate(values.proposedDailyRate);
  const summary = [
    { label: "Farm work", value: values.operation.trim() },
    { label: "Work location", value: values.location.trim() },
    { label: "Start date", value: formatRequestDate(values.date) },
    { label: "Number of days", value: String(days) },
    {
      label: proposedRate === null ? "Requested price (listed rate)" : "Your proposed price",
      value: `${formatNaira(proposedRate ?? listing.dailyRate)} / day`,
    },
  ];

  return (
    <EquipmentPage
      key={reviewing ? "review" : "form"}
      backTo={{ pathname: "/marketplace/equipment/[id]", params: { id: listing.id } }}
      backLabel="Equipment details"
    >
      <View className="gap-2">
        <Text accessibilityRole="header" className="equipment-title">
          {reviewing ? "Review rental request" : "Request rental"}
        </Text>
        <Text className="body-text">{listing.name}</Text>
        <View>
          <Text className="helper-text">Listed rate</Text>
          <EquipmentRate dailyRate={listing.dailyRate} />
        </View>
      </View>
      {reviewing ? (
        <>
          <View className="surface-card">
            {summary.map(({ label, value }) => (
              <View key={label} className="gap-1">
                <Text className="field-label">{label}</Text>
                <Text className="body-text">{value}</Text>
              </View>
            ))}
          </View>
          <FormMessage>Preview only. Your request hasn’t been sent to a provider.</FormMessage>
          <Button label="Edit request" variant="tertiary" onPress={() => setReviewing(false)} />
        </>
      ) : (
        <>
          <View className="surface-card">
            <FormField
              label="Farm work"
              placeholder="e.g. Ploughing"
              autoCapitalize="sentences"
              value={values.operation}
              error={errors.operation}
              onChangeText={(value) => updateValue("operation", value)}
            />
            <FormField
              label="Work location"
              placeholder="e.g. Nsukka, Enugu"
              autoCapitalize="words"
              value={values.location}
              error={errors.location}
              onChangeText={(value) => updateValue("location", value)}
            />
            <FormField
              label="Start date"
              placeholder="DD/MM/YYYY"
              hint="Use day, month and year."
              inputMode="numeric"
              value={values.date}
              error={errors.date}
              onChangeText={(value) => updateValue("date", formatRequestDateInput(value))}
            />
            <FormField
              label="Number of days"
              placeholder="e.g. 2"
              inputMode="numeric"
              value={values.duration}
              error={errors.duration}
              onChangeText={(value) => updateValue("duration", value)}
            />
            <FormField
              label="Your price per day (optional)"
              placeholder="Enter amount in naira"
              hint={`Leave blank to request the listed rate of ${formatNaira(listing.dailyRate)} per day.`}
              inputMode="numeric"
              value={values.proposedDailyRate ?? ""}
              error={errors.proposedDailyRate}
              onChangeText={(value) => updateValue("proposedDailyRate", value)}
            />
          </View>
          <Button label="Review request" onPress={reviewRequest} />
        </>
      )}
    </EquipmentPage>
  );
}
