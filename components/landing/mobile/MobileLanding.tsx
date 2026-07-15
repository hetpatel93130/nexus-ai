"use client";

import MobileNavbar from "./MobileNavbar";
import MobileHero from "./MobileHero";
import MobileFeatureGrid from "./MobileFeatureGrid";
import MobileExperienceShowcase from "./MobileExperienceShowcase";
import MobileFounder from "./MobileFounder";
import MobileFooter from "./MobileFooter";

export default function MobileLanding() {
    return (
        <main className="min-h-screen bg-black text-white">
            <MobileNavbar />

            <MobileHero />

            <MobileFeatureGrid />

            <MobileExperienceShowcase />

            <MobileFounder />

            <MobileFooter />
        </main>
    );
}