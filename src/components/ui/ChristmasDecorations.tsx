"use client";

import { useEffect, type CSSProperties } from "react";
import "./christmas.css";

const snowflakes = Array.from({ length: 24 }, (_, index) => {
    const crystal = index % 5 === 0;

    return {
        crystal,
        style: {
            "--flake-x": `${((index * 37) % 97) + 1}%`,
            "--flake-size": `${crystal ? 10 + (index % 4) : 2 + (index % 4)}px`,
            "--flake-duration": `${12 + (index % 9)}s`,
            "--flake-delay": `${-((index * 7) % 19)}s`,
            "--flake-drift": `${index % 2 ? -32 : 32}px`,
        } as CSSProperties,
    };
});

const bulbColors = ["#ff6976", "#ffc76a", "#6de2ab", "#7fc8ff", "#f0a6ff"];
const bulbPositions = [
    { x: 12, y: 11, angle: 19 },
    { x: 31, y: 16, angle: 8 },
    { x: 50, y: 17, angle: -3 },
    { x: 69, y: 16, angle: -10 },
    { x: 88, y: 11, angle: -20 },
];

export default function ChristmasDecorations() {
    useEffect(() => {
        // The root can be replaced if React needs to recover during hydration.
        const { dataset } = document.documentElement;
        if (new Date().getMonth() === 11) {
            dataset.season = "christmas";
        } else {
            delete dataset.season;
        }
    }, []);

    return (
        <div className="christmas-decorations" aria-hidden="true">
            <div className="christmas-snow">
                {snowflakes.map(({ crystal, style }, index) => (
                    <span
                        key={index}
                        className={crystal ? "christmas-crystal" : "christmas-flake"}
                        style={style}
                    >
                        {crystal ? "❄" : null}
                    </span>
                ))}
            </div>
            <div className="christmas-lights">
                {bulbColors.map((color, strand) => (
                    <div key={color} className="christmas-strand">
                        {bulbPositions.map(({ x, y, angle }, index) => (
                            <span
                                key={x}
                                className="christmas-bulb"
                                style={{
                                    left: `${x}%`,
                                    top: y,
                                    rotate: `${angle}deg`,
                                    color: bulbColors[(index + strand * 2) % bulbColors.length],
                                }}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
