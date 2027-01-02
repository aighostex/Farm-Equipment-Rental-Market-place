import type { EquipmentListing } from "@/types";

// Sample listings keep the mobile flow testable until the shared API exposes equipment.
export const sampleEquipment: readonly EquipmentListing[] = [
  {
    id: "massey-ferguson-tractor",
    name: "Massey Ferguson Tractor",
    category: "tractor",
    town: "Nsukka",
    state: "Enugu",
    dailyRate: 35000,
    available: true,
    description: "A farm tractor for ploughing and preparing larger fields. Tell the provider what work you need so they can confirm which attachments and operator services are available.",
    image: require("@/assets/equipment/tractor.jpg"),
  },
  {
    id: "walk-behind-tiller",
    name: "Walk-behind Power Tiller",
    category: "tiller",
    town: "Zaria",
    state: "Kaduna",
    dailyRate: 15000,
    available: true,
    description: "A compact power tiller for loosening soil and preparing seed beds. It suits smaller plots and fields where a larger tractor cannot easily turn.",
    image: require("@/assets/equipment/tiller.jpg"),
  },
  {
    id: "petrol-water-pump",
    name: "Irrigation Water Pump",
    category: "pump",
    town: "Ibadan",
    state: "Oyo",
    dailyRate: 8500,
    available: true,
    description: "A portable petrol pump for moving water from a source to your field. Check the hose length and fuel arrangements with the provider before agreeing to rent.",
    image: require("@/assets/equipment/pump.jpg"),
  },
  {
    id: "motorised-maize-sheller",
    name: "Motorised Maize Sheller",
    category: "sheller",
    town: "Agbani",
    state: "Enugu",
    dailyRate: 12000,
    available: false,
    description: "A motorised sheller that separates dry maize kernels from the cob after harvest. It is useful when there is too much maize to shell by hand.",
    image: require("@/assets/equipment/sheller.jpg"),
  },
];

export function findSampleEquipment(id: string | undefined) {
  return sampleEquipment.find((listing) => listing.id === id);
}
