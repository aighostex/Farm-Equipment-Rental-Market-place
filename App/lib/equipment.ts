import type { EquipmentCategory, EquipmentFilters, EquipmentListing } from "@/types";

export const equipmentCategories: Record<EquipmentCategory, string> = {
  tractor: "Tractors",
  tiller: "Tillers",
  pump: "Pumps",
  sheller: "Shellers",
};

export const defaultEquipmentFilters: EquipmentFilters = {
  keyword: "",
  location: "",
  category: "all",
  availableOnly: false,
};

const naira = new Intl.NumberFormat("en-NG");

export function formatNaira(amount: number) {
  return `₦${naira.format(amount)}`;
}

function normalizeSearch(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}+/gu, "");
}

function searchTerms(value: string) {
  return normalizeSearch(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

export function filterEquipment(listings: readonly EquipmentListing[], filters: EquipmentFilters) {
  const keywords = searchTerms(filters.keyword);
  const locations = searchTerms(filters.location).filter((word) => word !== "state");

  return listings.filter((listing) => {
    if (filters.category !== "all" && filters.category !== listing.category) return false;
    if (filters.availableOnly && !listing.available) return false;

    const equipment = normalizeSearch(`${listing.name} ${equipmentCategories[listing.category]}`);
    const location = normalizeSearch(`${listing.town} ${listing.state}`);
    return keywords.every((word) => equipment.includes(word)) && locations.every((word) => location.includes(word));
  });
}
