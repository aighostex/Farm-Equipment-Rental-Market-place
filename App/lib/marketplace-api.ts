import type { Session } from "@supabase/supabase-js";

import { AppError } from "@/lib/app-error";
import { config } from "@/lib/config";
import { fetchWithTimeout } from "@/lib/fetch";

type ApiResponse = {
  success?: boolean;
  user?: { id?: string };
  profile?: { id?: string };
};

async function request(path: string, failureMessage: string, options?: RequestInit) {
  if (!config.apiUrl) {
    throw new AppError(
      __DEV__
        ? "Set the shared API URL in App/.env, then reload the app."
        : "The marketplace is unavailable right now.",
    );
  }

  let response: Response;
  try {
    response = await fetchWithTimeout(`${config.apiUrl}/api/v1${path}`, options);
  } catch {
    throw new AppError("We couldn’t reach the marketplace. Check your connection and try again.");
  }

  if (response.status === 401) {
    throw new AppError("The marketplace could not verify this sign-in. Try signing in again.");
  }

  const body = await response.json().catch(() => null) as ApiResponse | null;
  if (!response.ok || body?.success !== true) throw new AppError(failureMessage);
  return body;
}

export async function checkMarketplaceHealth() {
  await request("/health", "The marketplace API did not respond as expected.");
}

export async function verifyMarketplaceSession(session: Session) {
  const body = await request("/auth/me", "We couldn’t check your marketplace account.", {
    headers: { Authorization: `Bearer ${session.access_token}` },
  });

  if (body.user?.id !== session.user.id) {
    throw new AppError("The marketplace returned a different account. Try signing in again.");
  }
}

export async function saveMarketplaceProfile(
  session: Session,
  profile: { fullName: string; phone?: string },
) {
  const failureMessage = "We couldn’t save your profile. Try again.";
  const body = await request("/auth/profile", failureMessage, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profile),
  });

  if (body.profile?.id !== session.user.id) throw new AppError(failureMessage);
}
