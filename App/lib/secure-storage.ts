import * as SecureStore from "expo-secure-store";

type Slot = "a" | "b";

const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
const chunkSize = 450;
const maxChunks = 128;
let lastOperation: Promise<unknown> = Promise.resolve();

function inOrder<T>(operation: () => Promise<T>): Promise<T> {
  const next = lastOperation.then(operation, operation);
  lastOperation = next;
  return next;
}

async function activeSlot(key: string): Promise<Slot | null> {
  const slot = await SecureStore.getItemAsync(key, options);
  return slot === "a" || slot === "b" ? slot : null;
}

async function chunkCount(base: string) {
  const count = Number(await SecureStore.getItemAsync(base, options));
  return Number.isInteger(count) && count > 0 && count <= maxChunks ? count : 0;
}

async function clearSlot(key: string, slot: Slot) {
  const base = `${key}.${slot}`;
  const count = await chunkCount(base);

  for (let index = 0; index < count; index++) {
    await SecureStore.deleteItemAsync(`${base}.${index}`, options);
  }

  await SecureStore.deleteItemAsync(base, options);
}

// Keep each value below the native size limit. Publish a replacement only after
// every part is saved so an interrupted write leaves the previous session usable.
export const secureStorage = {
  getItem: (key: string) => inOrder(async () => {
    const slot = await activeSlot(key);
    if (!slot) return null;

    const base = `${key}.${slot}`;
    const count = await chunkCount(base);
    if (!count) return null;

    const chunks = await Promise.all(
      Array.from({ length: count }, (_, index) =>
        SecureStore.getItemAsync(`${base}.${index}`, options),
      ),
    );
    return chunks.includes(null) ? null : chunks.join("");
  }),

  setItem: (key: string, value: string) => inOrder(async () => {
    const previous = await activeSlot(key);
    const slot = previous === "a" ? "b" : "a";
    const base = `${key}.${slot}`;
    const characters = Array.from(value);
    const count = Math.max(1, Math.ceil(characters.length / chunkSize));
    if (count > maxChunks) throw new Error("Session is too large to store.");

    await clearSlot(key, slot);
    await SecureStore.setItemAsync(base, String(count), options);

    for (let index = 0; index < count; index++) {
      const start = index * chunkSize;
      const chunk = characters.slice(start, start + chunkSize).join("");
      await SecureStore.setItemAsync(`${base}.${index}`, chunk, options);
    }

    await SecureStore.setItemAsync(key, slot, options);
    if (previous) await clearSlot(key, previous).catch(() => undefined);
  }),

  removeItem: (key: string) => inOrder(async () => {
    await SecureStore.deleteItemAsync(key, options);
    await Promise.allSettled([clearSlot(key, "a"), clearSlot(key, "b")]);
  }),
};
