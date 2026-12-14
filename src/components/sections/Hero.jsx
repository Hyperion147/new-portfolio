import Image from "next/image";
import { getSuryansuAge } from "@/lib/getAge";

const Hero = () => {
    return (
        <section
            id="home"
            className="flex h-full flex-col justify-between gap-4 text-slate-900 dark:text-white p-4"
        >
            <div className="flex items-start gap-6">
                <div className="animate-enter-blur-up [--enter-y:14px] [--enter-duration:1s] relative h-24 w-24 shrink-0 overflow-hidden border-2 border-dashed border-slate-300 bg-slate-200 shadow-[7px_7px_0_rgba(15,23,42,0.08)] dark:border-slate-700 dark:bg-slate-800 dark:shadow-[7px_7px_0_rgba(226,232,240,0.05)]">
                    <Image
                        src="/profile.jpg"
                        alt="Suryansu Singh"
                        fill
                        priority
                        sizes="96px"
                        className="object-cover"
                    />
                </div>

                <div className="min-w-0">
                    <h1 className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] text-3xl font-semibold leading-tight text-slate-950 dark:text-white">
                        Suryansu Singh
                        <span className="sr-only"> — Fullstack Developer</span>
                    </h1>
                    <p className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:80ms] text-lg font-medium text-slate-700 dark:text-slate-300">
                        {getSuryansuAge()}{" "}
                        <span className="text-sm">| Fullstack Developer</span>
                    </p>
                    <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:160ms] flex items-center gap-2 text-sm font-medium mt-2">
                        <span className="flex gap-1">
                            available for
                            <span className="availability flex flex-wrap items-center justify-center gap-1 select-none">
                                <span>work</span>
                                <span>freelance</span>
                            </span>
                        </span>
                    </div>
                </div>
            </div>

            <div>
                <p className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:240ms] pixeltext text-xl text-slate-800 dark:text-slate-100">
                    Part time student, full time builder
                </p>
                <p
                    className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:320ms] mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300"
                    aria-label="Introduction"
                >
                    I build fast, polished web experiences that feel good to use
                    and easy to ship. My tech stack includes React, Next.js,
                    TypeScript, motion, and UI craft, with enough backend sense
                    to move from idea to working product without getting stuck
                    at the handoff.
                </p>
            </div>
        </section>
    );
};

export default Hero;
