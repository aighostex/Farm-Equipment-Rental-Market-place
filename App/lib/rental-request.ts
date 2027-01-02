import type { RentalRequestValues } from "@/types";

const displayDate = new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "long", year: "numeric" });

export function formatRequestDateInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join("/");
}

function parseRequestDate(value: string) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;

  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText) - 1;
  const year = Number(yearText);
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? date : null;
}

export function formatRequestDate(value: string) {
  const date = parseRequestDate(value);
  return date ? displayDate.format(date) : value;
}

export function parseProposedDailyRate(value = "") {
  const amount = value.trim().replace(/^₦\s*/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(amount)) return null;

  const rate = Number(amount.replace(/,/g, ""));
  return Number.isSafeInteger(rate) && rate > 0 ? rate : null;
}

export function validateRentalRequest(values: RentalRequestValues, now = new Date()) {
  const errors: Partial<Record<keyof RentalRequestValues, string>> = {};
  if (!values.operation.trim()) errors.operation = "Enter the work you need done.";
  if (!values.location.trim()) errors.location = "Enter where the work will take place.";

  const date = parseRequestDate(values.date);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!date) errors.date = "Enter a valid date in DD/MM/YYYY format.";
  else if (date < today) errors.date = "Choose today or a future date.";

  const days = Number(values.duration);
  if (!/^\d+$/.test(values.duration) || !Number.isSafeInteger(days) || days < 1) {
    errors.duration = "Enter at least one day as a whole number.";
  }
  const proposedRate = values.proposedDailyRate?.trim();
  if (proposedRate && parseProposedDailyRate(proposedRate) === null) {
    errors.proposedDailyRate = "Enter a price above ₦0 in whole naira, or leave it blank.";
  }

  return errors;
}
