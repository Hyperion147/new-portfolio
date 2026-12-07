"use client";

import { Suspense, type CSSProperties } from "react";
import SeasonPreview from "./SeasonPreview";
import "./seasons.css";

const particles = Array.from({ length: 20 }, (_, index) => ({
    "--particle-x": `${((index * 37) % 97) + 1}%`,
    "--particle-speed": 1 + (index % 6) / 7,
    "--particle-phase": -((index * 7) % 19) / 19,
    "--particle-size": 0.75 + (index % 5) / 8,
} as CSSProperties));

export default function SeasonalDecorations() {
    return (
        <>
            <div className="seasonal-atmosphere" aria-hidden="true">
                {particles.map((style, index) => (
                    <span key={index} className="seasonal-particle" style={style} />
                ))}
            </div>
            <Suspense>
                <SeasonPreview />
            </Suspense>
        </>
    );
}
