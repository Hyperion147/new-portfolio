"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiArrowUpRight } from "react-icons/fi";

const steps = [
    {
        image: "/highlightedProject/landing.webp",
        caption: "Landing",
        label: "Discover",
        sub: "Landing",
        description: "The landing page presents the core promise clearly: research FPS gear without the rabbit hole through discovery and product clarity.",
    },
    {
        image: "/highlightedProject/compare.webp",
        caption: "Compare",
        label: "Compare",
        sub: "Popular comparisons",
        description: "Popular comparison pages help players stack mousepads side by side and evaluate speed, control, stopping power, and feel in context.",
    },
    {
        image: "/highlightedProject/best.webp",
        caption: "Best guides",
        label: "Best guides",
        sub: "Recommendations",
        description: "Best guides turn broad gear research into practical recommendations for control, speed, glasspads, and FPS-specific play styles.",
    },
    {
        image: "/highlightedProject/showcase.webp",
        caption: "Showcase",
        label: "Showcase",
        sub: "Feature highlights",
        description: "The showcase section highlights the product experience in a more editorial format, emphasizing premium visuals and clear product positioning.",
    },
    {
        image: "/highlightedProject/listings.webp",
        caption: "Listings",
        label: "Listings",
        sub: "Catalog cards",
        description: "Catalog cards surface product details quickly, helping users scan surfaces, specs, and matchups without getting lost in dense information.",
    },
    {
        image: "/highlightedProject/trust.webp",
        caption: "Trust",
        label: "Trust",
        sub: "Community signals",
        description: "The trust-focused experience reinforces review credibility, community context, and practical buying logic for higher-confidence decisions.",
    },
];

const techStack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Custom CMS", "Drizzle ORM", "PostgreSQL"];

const ImageGallery = ({ activeIndex }: { activeIndex: number }) => {
    const [failed, setFailed] = useState<string[]>([]);

    return (
        <div className="relative min-h-[12rem] overflow-hidden md:min-h-[30rem]">
            {/* Keep slides mounted so the next image loads before the crossfade. */}
            {steps.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                    <motion.div
                        key={item.image}
                        initial={false}
                        animate={{
                            opacity: isActive ? 1 : 0,
                            scale: isActive ? 1 : 1.02,
                        }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute inset-0"
                        style={{ pointerEvents: isActive ? "auto" : "none" }}
                        aria-hidden={!isActive}
                    >
                        <Image
                            src={failed.includes(item.image) ? steps[0].image : item.image}
                            alt={item.caption}
                            fill
                            loading="lazy"
                            onError={() => setFailed(prev => prev.includes(item.image) ? prev : [...prev, item.image])}
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 1024px"
                        />
                    </motion.div>
                );
            })}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-slate-950/80 via-slate-900/35 to-transparent p-3 text-white">
                <p className="mt-1 text-sm font-semibold tracking-wide">
                    {steps[activeIndex].caption}
                </p>
                <div className="flex items-center gap-2">
                    {steps.map((item, index) => (
                        <span
                            key={item.image}
                            className={`h-1 transition-all duration-300 ${
                                activeIndex === index
                                    ? "w-8 bg-white"
                                    : "w-3 bg-white/35"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const FlowDiagram = ({ activeIndex, onSelectStep }: {
    activeIndex: number;
    onSelectStep: (index: number) => void;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.from(".flow-step", {
                opacity: 0,
                y: 10,
                stagger: 0.06,
                duration: 0.45,
                ease: "power3.out",
            });
        },
        { scope: containerRef },
    );

    const activeStep = steps[activeIndex];
    const progress = ((activeIndex + 1) / steps.length) * 100;

    return (
        <div
            ref={containerRef}
            className="flex w-full select-none flex-col overflow-hidden text-left"
        >
            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {steps.map((step, index) => {
                    const isActive = activeIndex === index;
                    const isReached = index <= activeIndex;

                    return (
                        <button
                            key={step.image}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => onSelectStep(index)}
                            className={`flow-step relative overflow-hidden border px-3 py-2 text-left transition-all duration-300 ${
                                isActive
                                    ? "border-slate-900 bg-slate-900 text-white shadow-[6px_6px_0_rgba(15,23,42,0.14)] dark:border-white dark:bg-white dark:text-slate-950"
                                    : "border-dashed border-slate-300 bg-white/40 text-slate-600 hover:-translate-y-0.5 hover:border-slate-500 dark:border-slate-700 dark:bg-slate-950/30 dark:text-slate-300 dark:hover:border-slate-500"
                            }`}
                        >
                            <span
                                className="absolute inset-x-0 bottom-0 h-0.5 origin-left transition-transform duration-500"
                                style={{
                                    backgroundColor: isReached ? "#0f172a" : "#cbd5e1",
                                    transform: isReached ? "scaleX(1)" : "scaleX(0)",
                                }}
                            />
                            <span className="mb-1 flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] uppercase tracking-widest">
                                    0{index + 1}
                                </span>
                                <span
                                    className="h-2 w-2 rounded-full"
                                    style={{
                                        backgroundColor: isReached ? "#475569" : "#cbd5e1",
                                    }}
                                />
                            </span>
                            <span className="block text-sm font-semibold leading-tight">
                                {step.label}
                            </span>
                            <span
                                className={`mt-0.5 block text-[10px] ${
                                    isActive
                                        ? "text-white/70 dark:text-slate-600"
                                        : "text-slate-400 dark:text-slate-500"
                                }`}
                            >
                                {step.sub}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col justify-between border border-dashed border-slate-300 bg-white/50 p-4 dark:border-slate-700 dark:bg-slate-950/30">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeStep.image}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24 }}
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span
                                    className="h-3 w-3 rounded-full"
                                    style={{ backgroundColor: "#475569" }}
                                />
                                <p className="pixeltext text-sm uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                                    {activeStep.sub}
                                </p>
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                                step 0{activeIndex + 1}
                            </span>
                        </div>
                        <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                            {activeStep.label}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {activeStep.description}
                        </p>
                    </motion.div>
                </AnimatePresence>

                <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        <span>handoff progress</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden bg-slate-200 dark:bg-slate-800">
                        <motion.div
                            className="h-full bg-slate-700 dark:bg-slate-200"
                            initial={false}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const HighlightedProject = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((current) => (current + 1) % steps.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    useGSAP(
        () => {
            gsap.from(".hp-card", {
                opacity: 0,
                y: 15,
                stagger: 0.08,
                duration: 0.5,
                ease: "power2.out",
            });
        },
        { scope: containerRef },
    );

    return (
        <div ref={containerRef} className="grid w-full grid-cols-1 gap-3">
            <div className="hp-card border-2 border-dashed border-slate-300 dark:border-slate-700 p-2 bg-background">
                <ImageGallery activeIndex={activeIndex} />
            </div>

            <div className="hp-card border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 bg-background flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                <a
                    href="https://fragbasic.fun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col shrink-0 text-start"
                >
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight mb-1 flex gap-1 items-center">
                        FragBasic
                        <FiArrowUpRight className="size-5" />
                    </h3>
                    <p className="pixeltext text-xs tracking-wide text-slate-500 dark:text-slate-400">
                        fragbasic.fun
                    </p>
                </a>

                <p className="text-xs text-start text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    FragBasic is a searchable FPS gear database that helps players compare mousepads, glasspads, gaming IEMs, and mouse skates through structured feel profiles, buying notes, and curated recommendation guides.
                </p>

                <div className="flex flex-wrap gap-1.5 md:max-w-70 md:justify-end">
                    {techStack.map((t) => (
                        <span
                            key={t}
                            className="text-[10px] px-2 py-0.5 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 rounded-none"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>

            <div className="hp-card border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 bg-background">
                <FlowDiagram activeIndex={activeIndex} onSelectStep={setActiveIndex} />
            </div>
        </div>
    );
};

export default HighlightedProject;
