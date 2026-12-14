"use client"

import { type MouseEvent, useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const subscribeToTheme = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
    return () => observer.disconnect();
};

const getTheme = () => document.documentElement.classList.contains("dark");
const getServerTheme = () => null;

const ToggleDark = () => {
    const isDark = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);

    const toggleTheme = async (event: MouseEvent<HTMLButtonElement>) => {
        const root = document.documentElement;
        if (isDark === null || root.classList.contains("theme-switching")) return;
        const button = event.currentTarget;

        const updateTheme = () => {
            root.classList.toggle("dark", !isDark);
            try {
                localStorage.setItem("theme", isDark ? "light" : "dark");
            } catch {
                // Storage may be disabled. Keep the selection for this page.
            }
        };

        if (
            !document.startViewTransition ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            updateTheme();
            return;
        }

        root.classList.add("theme-switching");

        const transition = document.startViewTransition(() => {
            root.classList.add("theme-pixel-wave");
            updateTheme();
        });

        try {
            await transition.ready;

            const { top, left, width, height } =
                button.getBoundingClientRect();
            const x = left + width / 2;
            const y = top + height / 2;

            const maxRadius = Math.ceil(Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            )) + 32;

            const duration = 1400;
            const easing = "cubic-bezier(0.35, 0, 0.2, 1)";

            root.animate(
                { filter: ["blur(0px)", "blur(30px)"] },
                { duration, easing, pseudoElement: "::view-transition-old(root)" }
            );

            root.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${maxRadius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration,
                    easing,
                    pseudoElement: "::view-transition-new(root)",
                }
            );

            root.style.setProperty("--theme-wave-origin", `${x}px ${y}px`);
            root.animate(
                { "--theme-wave-radius": ["0px", `${maxRadius}px`] },
                {
                    duration,
                    easing,
                    pseudoElement: "::view-transition-new(theme-pixels)",
                }
            );

            await transition.finished;
        } catch (error) {
            if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
        } finally {
            root.style.removeProperty("--theme-wave-origin");
            root.classList.remove("theme-switching", "theme-pixel-wave");
        }
    };

    if (isDark === null) return null;

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300/80 bg-white/70 text-slate-700 shadow-sm transition-[color,background-color,transform] duration-200 hover:bg-slate-900 hover:text-white active:scale-95 focus-visible:bg-slate-900 focus-visible:text-white focus-visible:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-950 dark:focus-visible:bg-white dark:focus-visible:text-slate-950"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
            <span
                key={isDark ? "moon" : "sun"}
                className="inline-flex items-center justify-center animate-in fade-in zoom-in-75 duration-200"
            >
                {isDark ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
            </span>
        </button>
    );
};

export default ToggleDark;
