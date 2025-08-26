"use client";

import { ReactNode, useEffect, useMemo } from "react";
import { NextIntlClientProvider } from "next-intl";
import en from "./messages/en.json";
import fr from "./messages/fr.json";
import ar from "./messages/ar.json";
import { Locale, defaultLocale, isRtl } from "./config";

function getMessages(locale: Locale) {
  switch (locale) {
    case "en":
      return en;
    case "fr":
      return fr;
    case "ar":
      return ar;
    default:
      return ar;
  }
}

export default function I18nProvider({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  const messages = useMemo(() => getMessages(locale), [locale]);

  // set dir/lang on html for RTL support
  useEffect(() => {
    if (typeof document !== "undefined") {
      const html = document.documentElement;
      html.lang = locale;
      html.dir = isRtl(locale) ? "rtl" : "ltr";
    }
  }, [locale]);

  return (
    <NextIntlClientProvider messages={messages} locale={locale} timeZone="UTC">
      {children}
    </NextIntlClientProvider>
  );
}