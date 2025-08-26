"use client";

import Contact from "./components/landing/contact";
import FinalCta from "./components/landing/final-cta";
import ForParents from "./components/landing/for-parents";
import HowItWorks from "./components/landing/how-it-works";
import InteractiveExams from "./components/landing/interactive-exams";
import Landing from "./components/landing/landing";
import LiveStats from "./components/landing/live-stats";
import Pricing from "./components/landing/pricing";
import ProgressionSystem from "./components/landing/progression-system";
import { useRouter } from "next/navigation";
import TopBar from "./components/landing/top-bar";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen overflow-x-hidden">
        <>
        <section>
            <TopBar />
          </section>
          <section id="landing">
            <Landing onStart={() => {}} />
          </section>

          {/* How It Works Section */}
          <section id="how-it-works">
            <HowItWorks />
          </section>

          {/* Progression System */}
          <section id="progression-system">
            <ProgressionSystem />
          </section>

          {/* For Parents */}
          <section id="for-parents">
            <ForParents />
          </section>

          {/* Live Stats */}
          <section id="live-stats">
            <LiveStats />
          </section>

          {/* Interactive Exams */}
          <section id="interactive-exams">
            <InteractiveExams />
          </section>

          {/* Pricing Section - New */}
          <section id="pricing">
            <Pricing />
          </section>

          {/* Final CTA and contacy */}
          <section id="contact">
            <FinalCta />
            <Contact />
          </section>
        </>
    </main>
  );
}
