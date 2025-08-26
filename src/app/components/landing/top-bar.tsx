"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Gem } from "lucide-react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../language-switcher";

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("landing");
  const t = useTranslations("nav");

  const items = useMemo(
    () => [
      { id: "landing", label: t("home") },
      { id: "how-it-works", label: t("howItWorks") },
      { id: "progression-system", label: t("progression") },
      { id: "for-parents", label: t("parents") },
      { id: "live-stats", label: t("stats") },
      { id: "interactive-exams", label: t("exams") },
      { id: "pricing", label: t("pricing"), badge: t("pricingBadge") },
      { id: "contact", label: t("contact") },
    ],
    [t]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  // Dynamic header height (works better on mobile)
  const getHeaderHeight = () => {
    const hdr = document.querySelector(
      "header[data-topbar]"
    ) as HTMLElement | null;
    return hdr ? hdr.getBoundingClientRect().height : 72;
  };

  const doScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = getHeaderHeight();
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  // ✅ Fix for small screens: close menu first, then scroll after it collapses
  const scrollTo = (id: string) => {
    if (open) {
      setOpen(false);
      setTimeout(() => doScroll(id), 260); // matches the menu's close animation
    } else {
      doScroll(id);
    }
  };

  const startNow = () => {
    const landingSection = document.querySelector("#landing");
    const startButton = document.querySelector("#start-button");
    if (landingSection) {
      const top =
        (landingSection as HTMLElement).getBoundingClientRect().top +
        window.scrollY -
        getHeaderHeight();
      window.scrollTo({ top, behavior: "smooth" });
    }
    if (!startButton) return;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            (startButton as HTMLButtonElement).click();
            obs.disconnect();
          }, 600);
        }
      },
      { threshold: 1 }
    );
    observer.observe(landingSection!);
  };

  return (
    <header
      data-topbar
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "backdrop-blur bg-white/75 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo("landing")}
            className="flex items-center gap-2 group"
            aria-label="Retour à l'accueil"
          >
            <img
              src="/images/logoEdulysa.webp"
              alt="Edulysa"
              className="h-10 w-10 md:h-11 md:w-11 transition-transform group-hover:scale-105"
            />
            <img
              src="/images/logo_text.webp"
              alt="Edulysa"
              className="h-8 md:h-9"
            />
            <span className="-ml-1 mb-4 hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold uppercase bg-yellow-300 text-yellow-900 rounded-full animate-pulse shadow">
              Beta
            </span>
          </button>


          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-4">
            {items.map((it) => {
              const isActive = active === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.id)}
                  className={`relative px-1 py-2 text-sm font-semibold transition-colors ${
                    isActive ? "text-blue-700" : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {it.label}
                    {it.id === "pricing" && (
                      <span className="hidden mb-5 -ms-1 uppercase lg:inline-block text-[10px] px-1.5 py-0.3 rounded-full bg-emerald-500 animate-pulse text-white font-bold">
                        {it.badge}
                      </span>
                    )}
                  </span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-opacity ${
                      isActive ? "bg-blue-600 opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
            {/* Language switcher next to Contact */}
            <div className="pl-2 ml-1 border-l border-gray-200/70">
              <LanguageSwitcher />
            </div>
          </nav>

          {/* CTA & Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={startNow}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95"
            >
              <Gem className="h-4 w-4" /> {t("start")}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 border border-gray-200 bg-white/90"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 130, damping: 18 }}
            className="lg:hidden border-t border-gray-200 bg-white/95 backdrop-blur"
          >
            <div className="mx-auto max-w-7xl px-4 py-3 grid grid-cols-1 gap-1">
              {items.map((it) => (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.id)}
                  className={`text-left px-2.5 py-2 rounded-lg text-sm transition ${
                    active === it.id
                      ? "bg-blue-50 text-blue-700"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {it.label}
                    {it.id === "pricing" && (
                      <span className="text-[10px] mb-4 ms-0 px-1.5 py-0.3 rounded-full bg-emerald-500 animate-pulse uppercase text-white font-bold">
                        {it.badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
              {/* Language switcher (mobile) */}
              <div className="py-1">
                <LanguageSwitcher />
              </div>
              <button
                onClick={startNow}
                className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95"
              >
                <Gem className="h-4 w-4" /> {t("startNow")}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
