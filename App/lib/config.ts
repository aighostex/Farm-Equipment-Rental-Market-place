import "react-native-url-polyfill/auto";

function readUrl(value: string | undefined) {
  if (!value?.trim()) return null;

  try {
    const url = new URL(value.trim());
    const validProtocol =
      url.protocol === "https:" || (__DEV__ && url.protocol === "http:");

    if (!validProtocol || url.username || url.password || url.search || url.hash) {
      return null;
    }

    return url.href.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export const config = {
  supabaseUrl: readUrl(process.env.EXPO_PUBLIC_SUPABASE_URL),
  supabaseKey: supabaseKey?.startsWith("sb_publishable_") ? supabaseKey : null,
  apiUrl: readUrl(process.env.EXPO_PUBLIC_API_URL),
};
