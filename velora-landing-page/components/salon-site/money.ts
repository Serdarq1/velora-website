import type { SiteCopy } from "./view";

export const money = (amount: number, currency: string, language: "tr" | "en") => {
  const digits = Number.isInteger(amount) ? 0 : 2;
  try {
    return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-GB", {
      style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
};

export const duration = (minutes: number, t: SiteCopy) => {
  const hours = Math.floor(minutes / 60);
  return [hours ? `${hours} ${t.hour}` : "", minutes % 60 || !hours ? `${minutes % 60} ${t.minutes}` : ""].filter(Boolean).join(" ");
};
