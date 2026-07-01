"use client";

import {
  BackgroundEffects,
  ExperienceShowcase,
  FeatureGrid,
  Footer,
  Founder,
  Hero,
  Navbar,
  Stats,
} from "@/components/landing";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <BackgroundEffects />

      <div className="relative z-10">
        <Navbar />

        <Hero />

        <FeatureGrid />

        <ExperienceShowcase />

        <Stats />

        <Founder />

        <Footer />
      </div>
    </main>
  );
}