import { AppError } from "@/lib/app-error";
import { normalizePhone } from "@/lib/auth-input";
import { saveMarketplaceProfile, verifyMarketplaceSession } from "@/lib/marketplace-api";
import { requireSupabase } from "@/lib/supabase";
import type { SignInMethod, SignUpValues } from "@/types";

export async function signUpWithPhone({ fullName, phone, email, password }: SignUpValues) {
  const { data, error } = await requireSupabase().auth.signUp({
    phone,
    password,
    options: {
      data: {
        full_name: fullName,
        mobile_profile_pending: true,
        ...(email ? { pending_contact_email: email } : {}),
      },
    },
  });

  if (error) throw error;
  return data.session ? "signed-in" : "verification-pending";
}

export async function signIn(method: SignInMethod, identifier: string, password: string) {
  const credentials = method === "phone"
    ? { phone: identifier, password }
    : { email: identifier, password };
  const { data, error } = await requireSupabase().auth.signInWithPassword(credentials);
  if (error) throw error;
  if (!data.session) throw new AppError("We couldn’t start your session. Try signing in again.");
}

export async function checkAccount() {
  const client = requireSupabase();
  const { data: { session }, error } = await client.auth.getSession();
  if (error) throw error;
  if (!session) throw new AppError("Your session ended. Sign in again.");

  await verifyMarketplaceSession(session);
  const details = session.user.user_metadata;
  if (details.mobile_profile_pending !== true) return { profileSaved: false };

  const fullName = typeof details.full_name === "string" ? details.full_name.trim() : "";
  if (fullName.length < 2) throw new AppError("We couldn’t find your signup name to save your profile.");
  const phone = session.user.phone ? normalizePhone(session.user.phone) : null;
  await saveMarketplaceProfile(session, { fullName, phone: phone ?? undefined });

  const { error: updateError } = await client.auth.updateUser({
    data: { mobile_profile_pending: false },
  });
  if (updateError) {
    throw new AppError("Your profile was saved. Try again to finish setting up your account.");
  }

  return { profileSaved: true };
}

export async function signOut() {
  const { error } = await requireSupabase().auth.signOut({ scope: "local" });
  if (error) throw error;
}
