"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "../../i18n/use-locale";
import type { Locale } from "../../i18n/config";

const LANG_META: Record<Locale, { label: string; flag: string }> = {
  en: { label: "English", flag: "🇬🇧" },
  fr: { label: "Français", flag: "🇫🇷" },
  ar: { label: "العربية", flag: "🇸🇦" }
};

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, changeLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  // Close the menu whenever locale changes
  useEffect(() => {
    if (open) setOpen(false);
  }, [locale]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`relative z-10 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-white ${compact ? "py-1 px-2 text-xs" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-base">{LANG_META[locale].flag}</span>
        <span className="whitespace-nowrap">{LANG_META[locale].label}</span>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-44 rounded-md border border-gray-200 bg-white shadow-lg z-[60]"
          role="listbox"
        >
          {(["en", "fr", "ar"] as Locale[]).map((l) => (
            <button
              key={l}
              role="option"
              aria-selected={l === locale}
              onClick={() => {
                changeLocale(l);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-sm bg-white text-gray-900 hover:bg-gray-50 ${l === locale ? "font-bold" : ""}`}
            >
              <span className="text-base">{LANG_META[l].flag}</span>
              <span className="whitespace-nowrap">{LANG_META[l].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}