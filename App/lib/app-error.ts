import {
  isAuthError,
  isAuthRetryableFetchError,
  isAuthWeakPasswordError,
} from "@supabase/supabase-js";

export class AppError extends Error {}

export function messageForError(error: unknown, fallback: string) {
  if (error instanceof AppError) return error.message;

  if (isAuthRetryableFetchError(error)) {
    return "We couldn’t reach the sign-in service. Check your internet connection and try again.";
  }

  if (isAuthWeakPasswordError(error)) {
    if (error.reasons.includes("pwned")) {
      return "Choose a different password. This one has appeared in a data breach.";
    }
    return "Choose a longer password with a mix of letters and numbers.";
  }

  if (isAuthError(error)) {
    switch (error.code) {
      case "invalid_credentials":
        return "Those sign-in details didn’t match. Check them and try again.";
      case "phone_not_confirmed":
        return "Verify your phone number before signing in.";
      case "email_not_confirmed":
        return "Verify your email address before signing in.";
      case "over_sms_send_rate_limit":
      case "over_request_rate_limit":
        return "Too many attempts. Wait a few minutes and try again.";
      case "phone_exists":
      case "user_already_exists":
        return "If you already have an account, sign in instead.";
      case "phone_provider_disabled":
        return "Phone signup is unavailable right now. Try again later.";
    }
  }

  return fallback;
}
