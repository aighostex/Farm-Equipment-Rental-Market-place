import { parsePhoneNumberFromString } from "libphonenumber-js/min";

import type { SignInMethod, SignUpValues } from "@/types";

export function normalizePhone(value: string) {
  const phone = parsePhoneNumberFromString(value.trim(), {
    defaultCountry: "NG",
    extract: false,
  });
  return phone?.isPossible() ? phone.number : null;
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateSignUp(values: SignUpValues) {
  const errors: Partial<Record<keyof SignUpValues, string>> = {};
  const fullName = values.fullName.trim();
  const phone = normalizePhone(values.phone);
  const email = values.email.trim();

  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!phone) errors.phone = "Enter a valid phone number, such as 0803 123 4567.";
  if (email && !validEmail(email)) errors.email = "Enter a valid email address.";
  if (!values.password) errors.password = "Enter a password.";

  return { errors, values: { fullName, phone: phone ?? "", email, password: values.password } };
}

export function validateSignIn(method: SignInMethod, value: string, password: string) {
  const errors: { identifier?: string; password?: string } = {};
  const identifier = method === "phone" ? normalizePhone(value) : value.trim();

  if (method === "phone" && !identifier) {
    errors.identifier = "Enter a valid phone number, such as 0803 123 4567.";
  }
  if (method === "email" && !validEmail(identifier ?? "")) {
    errors.identifier = "Enter the email address on your account.";
  }
  if (!password) errors.password = "Enter your password.";

  return { errors, identifier: identifier ?? "" };
}
