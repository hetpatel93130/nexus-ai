"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";

import ExperiencePreview from "./ExperiencePreview";
import ExperienceTabs from "./ExperienceTabs";

export default function ExperienceShowcase() {
    const [active, setActive] = useState("Think");

    return (
        <Section id="experience">
            <Heading
                title="Experience Nexus"
                subtitle="See how Nexus AI adapts to the way you think, build, create, discover, and connect."
            />

            <motion.div
                initial={{
                    opacity: 0,
                    y: 24,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.2,
                }}
                transition={{
                    duration: 0.45,
                }}
                className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl"
            >
                <ExperienceTabs
                    active={active}
                    onChange={setActive}
                />

                <ExperiencePreview
                    active={active}
                />
            </motion.div>
        </Section>
    );
}