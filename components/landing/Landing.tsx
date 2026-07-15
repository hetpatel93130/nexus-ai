"use client";

import { memo } from "react";

import DesktopLanding from "./DesktopLanding";
import MobileLanding from "./mobile/MobileLanding";

function Landing() {
    return (
        <>
            {/* Desktop */}

            <div className="hidden md:block">
                <DesktopLanding />
            </div>

            {/* Mobile */}

            <div className="block md:hidden">
                <MobileLanding />
            </div>
        </>
    );
}

export default memo(Landing);