"use client";

import { memo } from "react";

import Hero from "./hero/MobileHero";

function MobileHero() {
    return <Hero />;
}

export default memo(MobileHero);