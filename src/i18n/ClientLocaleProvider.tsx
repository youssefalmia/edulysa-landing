"use client";

import { ReactNode, useEffect, useState } from "react";
import I18nProvider from "./provider";
import { LocaleProvider, useLocale } from "./use-locale";

function Inner({ children }: { children: ReactNode }) {
  const { locale, isSwitching } = useLocale();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <I18nProvider locale={locale}>
      {!mounted && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-white">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
        </div>
      )}
      {mounted && isSwitching && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/90 backdrop-blur-sm">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
        </div>
      )}
      {mounted ? children : null}
    </I18nProvider>
  );
}

export default function ClientLocaleProvider({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <Inner>{children}</Inner>
    </LocaleProvider>
  );
}