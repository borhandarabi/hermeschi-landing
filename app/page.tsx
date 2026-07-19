"use client";

import { useEffect, useState } from "react";
import { BackgroundEffects } from "./components/background-effects";
import { FeaturesSection } from "./components/features-section";
import { FooterSection } from "./components/footer-section";
import { HermesChiWorldSection } from "./components/hermeschiworld-section";
import { HeroSection } from "./components/hero-section";
import { LandingNav } from "./components/landing-nav";
import { ScreenshotsSection } from "./components/screenshots-section";
import { SetupSection } from "./components/setup-section";
import { StickyMobileCta } from "./components/sticky-mobile-cta";
import { getLocale, getDir, setLocale as setGlobalLocale } from "@/lib/i18n";
import type { LocaleId } from "@/lib/i18n";

export default function Home() {
  const [locale, setLocale] = useState<LocaleId>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getLocale();
    setLocale(stored);
    // Ensure <html> attributes are in sync
    if (typeof document !== "undefined") {
      document.documentElement.lang = stored;
      document.documentElement.dir = getDir(stored);
    }
    setReady(true);
  }, []);

  // Listen for locale changes from the toggle
  useEffect(() => {
    const handleChange = (e: Event) => {
      const detail = (e as CustomEvent<LocaleId>).detail;
      if (detail) {
        setLocale(detail);
        if (typeof document !== "undefined") {
          document.documentElement.lang = detail;
          document.documentElement.dir = getDir(detail);
        }
      }
    };
    window.addEventListener("locale-change", handleChange);
    return () => window.removeEventListener("locale-change", handleChange);
  }, []);

  // Show nothing until locale is determined to avoid flash
  if (!ready) {
    return (
      <div className="relative min-h-screen bg-background" />
    );
  }

  return (
    <div
      className="relative min-h-screen overflow-x-clip bg-background text-foreground"
      dir={getDir(locale)}
      lang={locale}
    >
      <BackgroundEffects />

      <LandingNav />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <HeroSection />
        <SetupSection />
        <ScreenshotsSection />
        <FeaturesSection />
        <HermesChiWorldSection />
      </main>

      <FooterSection />
      <StickyMobileCta />
    </div>
  );
}
