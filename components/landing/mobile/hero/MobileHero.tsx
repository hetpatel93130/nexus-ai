"use client";

import { memo } from "react";

import MobileContainer from "../components/MobileContainer";
import MobileSection from "../components/MobileSection";

import MobileAiOrb from "../MobileAiOrb";
import MobileScrollIndicator from "./MobileScrollIndicator";
import MobileHeroActions from "./MobileHeroActions";
import MobileHeroBackground from "./MobileHeroBackground";
import MobileHeroBadge from "./MobileHeroBadge";
import MobileHeroDescription from "./MobileHeroDescription";
import MobileHeroHeading from "./MobileHeroHeading";
import MobileHeroStats from "./MobileHeroStats";

function MobileHero() {
    return (
        <MobileSection
            className="
                relative

                overflow-hidden

                pt-4

                pb-24
            "
        >
            <MobileHeroBackground />

            <MobileContainer>
                <div
                    className="
                        relative
                        z-10

                        flex
                        flex-col
                        items-center

                        text-center
                    "
                >
                    <MobileHeroBadge />

                    <MobileHeroHeading />

                    <div
                        className="
                            my-8
                        "
                    >
                        <MobileAiOrb />
                    </div>

                    <MobileHeroDescription />

                    <div
                        className="
                            mt-2
                            w-full
                        "
                    >
                        <MobileHeroActions />
                    </div>

                    <div
                        className="
        mt-3
        w-full
    "
                    >
                        <MobileHeroStats />
                    </div>

                    <MobileScrollIndicator />
                </div>
            </MobileContainer>
        </MobileSection>
    );
}

export default memo(MobileHero);