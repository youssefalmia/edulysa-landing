"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, type Locale, locales } from "./config";

const COOKIE_NAME = "locale";

function readCookie(name: string) {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

function writeCookie(name: string, value: string, days = 365) {
  if (typeof document === "undefined") return;
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${d.toUTCString()}; path=/`;
}

// Compute initial locale immediately to avoid flicker
function getInitialLocale(): Locale {
  if (typeof document !== "undefined") {
    const fromCookie = readCookie(COOKIE_NAME);
    if (fromCookie && locales.includes(fromCookie as Locale)) {
      return fromCookie as Locale;
    }
  }
  if (typeof navigator !== "undefined") {
    const n = navigator.language?.split("-")[0] as Locale | undefined;
    if (n && locales.includes(n)) {
      return n;
    }
  }
  return defaultLocale;
}

export type LocaleContextValue = {
  locale: Locale;
  changeLocale: (l: Locale) => void;
  isSwitching: boolean;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  changeLocale: () => {},
  isSwitching: false,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    const fromCookie = readCookie(COOKIE_NAME);
    if (!fromCookie || fromCookie !== locale) {
      writeCookie(COOKIE_NAME, locale);
    }
  }, [locale]);

  const changeLocale = (l: Locale) => {
    if (l === locale) return;
    setIsSwitching(true);
    setLocale(l);
    writeCookie(COOKIE_NAME, l);
    // Allow provider/consumers to re-render before removing overlay
    setTimeout(() => setIsSwitching(false), 180);
  };

  const value = useMemo(() => ({ locale, changeLocale, isSwitching }), [locale, isSwitching]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}