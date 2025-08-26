export const locales = ["en", "fr", "ar"] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = "ar";

export function isRtl(locale: Locale) {
  return locale === "ar";
}