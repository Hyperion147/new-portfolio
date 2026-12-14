"use client";
import { useState, memo, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import RectTipComp from "../ui/rect-tip";
import { GithubIcon } from "../ui/github-icon";
import useGithubContributions, { type GithubContributionDay } from "@/lib/useGithubContributions";

const levelColors = [
  "bg-white/40 dark:bg-slate-700/50",
  "bg-emerald-200 dark:bg-emerald-900/40",
  "bg-emerald-400 dark:bg-emerald-700/60",
  "bg-emerald-600 dark:bg-emerald-500/80",
  "bg-emerald-800 dark:bg-emerald-400",
];

const ContributionSquare = memo(function ContributionSquare({ day, onHover }: {
  day: GithubContributionDay;
  onHover: (day: GithubContributionDay) => void;
}) {
  return (
    <div
      className={`contribution-square w-[12px] h-[12px] rounded-[2px] ${levelColors[day.level] ?? levelColors[0]} cursor-pointer transition-all duration-200 border border-black/10 dark:border-white/10 hover:scale-110 hover:z-10`}
      onMouseEnter={() => onHover(day)}
    />
  );
});

const GithubSection = () => {
  const { data, loading } = useGithubContributions();
  const [hoveredDay, setHoveredDay] = useState<GithubContributionDay | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!loading && data) {
        gsap.set([".github-title", ".github-stats-item", ".contribution-square"], {
          clearProps: "all",
        });

        const tl = gsap.timeline();
        tl.from(".github-title", {
          opacity: 0,
          x: -20,
          duration: 0.8,
          ease: "power2.out",
        })
          .from(
            ".github-stats-item",
            { opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.5 },
            "-=0.5"
          )
          .from(
            ".contribution-square",
            {
              opacity: 0,
              scale: 0,
              stagger: {
                each: 0.002,
                from: "start",
              },
              duration: 0.4,
              ease: "back.out(1.7)",
            },
            "-=0.3"
          );
      }
    },
    { scope: containerRef, dependencies: [loading, data], revertOnUpdate: true }
  );

  if (loading) {
    return (
      <div
        className="flex items-center justify-center h-full min-h-[150px]"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-500 dark:border-white"></div>
          <p className="text-xs text-slate-500 animate-pulse">
            Fetching contributions...
          </p>
        </div>
      </div>
    );
  }

  if (!data) {
    return <p className="m-auto text-sm text-slate-500 dark:text-slate-400">GitHub contributions unavailable.</p>;
  }

  const todayCount = data.contributions.at(-1)?.count ?? 0;

  return (
    <section
      ref={containerRef}
      className="flex flex-col h-full w-full py-4 px-3 sm:px-6 relative"
    >
      <div className="flex items-center justify-between mb-6">
        <motion.div
          data-cursor-hover
          className="github-title flex items-center gap-0 md:gap-2 bg-slate-100/50 dark:bg-slate-700/30 md:pr-5 px-1 py-1 rounded-md border border-slate-200 dark:border-slate-700/50"
          initial="normal"
          animate="normal"
          whileHover={reducedMotion ? undefined : "animate"}
        >
          <div className="px-2 pt-2 bg-background rounded-md shadow-sm border border-slate-200 dark:border-slate-700">
            <GithubIcon />
          </div>
          <div className="flex-col hidden sm:flex">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-tight">
              GitHub Contributions
            </h2>
          </div>
        </motion.div>

        <div className="flex gap-3 sm:gap-6 items-center overflow-hidden">
          {/* Hover Details */}
          <AnimatePresence mode="wait">
            {hoveredDay ? (
              <motion.div
                key="hovered"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-right hidden md:block github-stats-item"
              >
                <span className="block text-xl sm:text-2xl font-bold text-indigo-500 dark:text-indigo-300 leading-none">
                  {hoveredDay.count}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
                  {hoveredDay.date.split("-").reverse().join("/")}
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Today Count */}
          <div className="text-right github-stats-item">
            <span className="block text-xl sm:text-2xl font-bold text-emerald-500 leading-none">
              {todayCount}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
              Today
            </span>
          </div>

          {/* Past Year Count */}
          <div className="text-right pl-3 sm:pl-6 border-l border-slate-200 dark:border-slate-700 github-stats-item">
            <span className="block text-xl sm:text-2xl font-bold text-emerald-500 leading-none">
              {data.total.lastYear}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
              Past Year
            </span>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-x-auto no-scrollbar relative"
        onMouseLeave={() => setHoveredDay(null)}
      >
        <div className="grid grid-flow-col grid-rows-7 auto-cols-max gap-1 min-w-max justify-end pb-4">
          {data.contributions.map((day) => (
            <ContributionSquare key={day.date} day={day} onHover={setHoveredDay} />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/50">
        <RectTipComp
          heading="@Hyperion147"
          photo="/profile.jpg"
          description="fullstack > frontend"
          link="https://github.com/Hyperion147"
          className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
        />
        <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">
          <span>Less</span>
          <div className="flex gap-0.5">
            {levelColors.map((color) => (
              <div
                key={color}
                className={`w-2.5 h-2.5 rounded-xs shadow-sm border border-black/5 dark:border-white/5 ${color}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </section>
  );
};

export default GithubSection;
