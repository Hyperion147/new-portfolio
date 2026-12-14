"use client";

import { linksInfo } from "@/constants/linksInfo";
import { motion, useReducedMotion } from "motion/react";

export function SocialLinks({ compact = false }) {
    const reducedMotion = useReducedMotion();
    const linkClass = compact
        ? "flex items-center gap-3 p-2"
        : "flex items-center gap-3 px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-sm hover:border-slate-500 dark:hover:border-slate-400 hover:shadow-[4px_4px_0px_0px_rgba(203,213,225)] dark:hover:shadow-[4px_4px_0px_0px_rgba(51,65,85)] transition-all duration-200";

    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {linksInfo.map(({ label, handle, href, Icon }) => (
                <motion.a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={compact ? label : undefined}
                    className={linkClass}
                    initial="normal"
                    animate="normal"
                    whileHover={reducedMotion ? undefined : "animate"}
                >
                    <span className="inline-flex shrink-0 text-gray-600 dark:text-gray-300">
                        <Icon />
                    </span>
                    {!compact && (
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight">
                                {label}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {handle}
                            </p>
                        </div>
                    )}
                </motion.a>
            ))}
        </div>
    );
}

const LinksSection = () => {
    return (
        <section
            id="links"
            className="animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s] px-4 sm:px-8 py-6 bg-background overflow-hidden"
        >
            <div className="max-w-5xl mx-auto">
                <h2 className="sr-only">Social Links</h2>
                <SocialLinks />
            </div>
        </section>
    );
};

export default LinksSection;
