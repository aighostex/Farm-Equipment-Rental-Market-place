import type { ComponentRef } from "react";
import type { ImageSourcePropType, PressableProps, TextInput } from "react-native";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

export interface ButtonProps {
  label: string;
  onPress: NonNullable<PressableProps["onPress"]>;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
}

export type SignInMethod = "phone" | "email";
export type TextInputRef = ComponentRef<typeof TextInput>;

export interface SignUpValues {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

export type EquipmentCategory = "tractor" | "tiller" | "pump" | "sheller";

export interface EquipmentListing {
  id: string;
  name: string;
  category: EquipmentCategory;
  town: string;
  state: string;
  dailyRate: number;
  available: boolean;
  description: string;
  image: ImageSourcePropType;
}

export interface EquipmentFilters {
  keyword: string;
  location: string;
  category: EquipmentCategory | "all";
  availableOnly: boolean;
}

export interface RentalRequestValues {
  operation: string;
  location: string;
  date: string;
  duration: string;
  proposedDailyRate?: string;
}
