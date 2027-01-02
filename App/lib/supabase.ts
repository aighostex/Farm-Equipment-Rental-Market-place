import { createClient } from "@supabase/supabase-js";

import { AppError } from "@/lib/app-error";
import { config } from "@/lib/config";
import { fetchWithTimeout } from "@/lib/fetch";
import { secureStorage } from "@/lib/secure-storage";

export const supabase = config.supabaseUrl && config.supabaseKey
  ? createClient(config.supabaseUrl, config.supabaseKey, {
      auth: {
        storage: secureStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
      global: { fetch: fetchWithTimeout },
    })
  : null;

export function requireSupabase() {
  if (!supabase) {
    throw new AppError(
      __DEV__
        ? "Set the Supabase URL and publishable key in App/.env, then reload the app."
        : "The sign-in service is unavailable right now.",
    );
  }
  return supabase;
}
