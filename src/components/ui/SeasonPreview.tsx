"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { getSeason, previewMonthParam, seasonsByMonth } from "@/lib/season";
import ToggleDark from "@/components/utils/ToggleDark";

const seasonLabels = {
    winter: "Winter",
    spring: "Spring",
    summer: "Summer",
    monsoon: "Monsoon",
    "post-monsoon": "Post-monsoon",
    christmas: "Christmas",
} satisfies Record<(typeof seasonsByMonth)[number], string>;

const monthFormat = new Intl.DateTimeFormat("en-IN", { month: "long", timeZone: "UTC" });
const buttonClass = "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40";

function setPreviewMonth(month: number | null) {
    const url = new URL(window.location.href);

    if (month === null) {
        url.searchParams.delete(previewMonthParam);
    } else {
        url.searchParams.set(previewMonthParam, String(month));
    }

    window.history.replaceState(null, "", url);
}

export default function SeasonPreview() {
    const searchParams = useSearchParams();
    const month = Number(searchParams.get(previewMonthParam));
    const previewSeason = seasonsByMonth[month - 1];

    useEffect(() => {
        const refreshSeason = () => {
            const { dataset } = document.documentElement;
            const season = previewSeason ?? getSeason();

            if (dataset.season !== season) dataset.season = season;
        };

        // Restore the theme after hydration recovery and refresh it in open tabs.
        refreshSeason();
        if (previewSeason) return;

        const timer = window.setInterval(refreshSeason, 30_000);
        window.addEventListener("pageshow", refreshSeason);
        document.addEventListener("visibilitychange", refreshSeason);

        return () => {
            window.clearInterval(timer);
            window.removeEventListener("pageshow", refreshSeason);
            document.removeEventListener("visibilitychange", refreshSeason);
        };
    }, [previewSeason]);

    if (!previewSeason) return null;

    const monthLabel = monthFormat.format(new Date(Date.UTC(2026, month - 1, 1)));
    const seasonLabel = seasonLabels[previewSeason];

    return (
        <section aria-label="Season preview" className="fixed inset-x-3 bottom-24 z-[60] mx-auto w-auto max-w-sm rounded-2xl border border-border bg-card p-4 text-foreground shadow-xl md:bottom-5">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <h2 className="text-xs font-medium text-muted-foreground">Season preview</h2>
                    <p className="text-base font-semibold" aria-live="polite">
                        {monthLabel} <span className="text-primary">· {seasonLabel}</span>
                    </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    <ToggleDark />
                    <button type="button" className={buttonClass} aria-label="Exit season preview" onClick={() => setPreviewMonth(null)}>
                        <FiX aria-hidden="true" />
                    </button>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button type="button" className={buttonClass} aria-label="Previous month" disabled={month === 1} onClick={() => setPreviewMonth(month - 1)}>
                    <FiChevronLeft aria-hidden="true" />
                </button>
                <input
                    type="range"
                    min={1}
                    max={seasonsByMonth.length}
                    value={month}
                    aria-label="Preview month"
                    aria-valuetext={`${monthLabel}, ${seasonLabel}`}
                    onChange={event => setPreviewMonth(event.currentTarget.valueAsNumber)}
                    className="h-9 min-w-0 flex-1 cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-primary"
                />
                <button type="button" className={buttonClass} aria-label="Next month" disabled={month === seasonsByMonth.length} onClick={() => setPreviewMonth(month + 1)}>
                    <FiChevronRight aria-hidden="true" />
                </button>
            </div>
        </section>
    );
}
