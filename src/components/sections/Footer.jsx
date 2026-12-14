"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

const clock = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    timeStyle: "short",
});

function subscribeToClock(onChange) {
    let timer;
    function schedule() {
        timer = setTimeout(() => {
            onChange();
            schedule();
        }, 60_000 - (Date.now() % 60_000));
    }

    schedule();
    return () => clearTimeout(timer);
}

const Footer = () => {
    const [hoveredItem, setHoveredItem] = useState(false);

    const istTime = useSyncExternalStore(subscribeToClock, () => clock.format(), () => "");

    return (
        <footer className="lg:mx-28 mx-0 [--pattern-color:var(--color-gray-500)]/20 mt-4">
            <div
                className="shadow-sm h-16 w-full shadow-black/10 bg-[repeating-linear-gradient(-45deg,var(--pattern-color)_0,var(--pattern-color)_1px,transparent_0,transparent_50%)]"
                style={{ backgroundSize: "8px 8px" }}
            >
                <div className="flex md:flex-row flex-col justify-between pt-2 md:pt-4 px-4">
                    <div className="flex gap-2 items-end">
                        <p className="text-gray-400 text-xs md:text-sm">
                            Designed and Developed by
                        </p>
                        <div
                            className="relative"
                            onMouseEnter={() => setHoveredItem(true)}
                            onMouseLeave={() => setHoveredItem(false)}
                        >
                            {hoveredItem && (
                                <a
                                    href="https://x.com/suryansu87"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="animate-enter-fade-up [--enter-y:10px] [--enter-duration:0.2s] absolute bottom-6 left-1/2 z-40 flex w-48 -translate-x-1/2 items-center gap-2 rounded-md border border-gray-300 px-2 py-2 dark:text-white backdrop-blur-2xl"
                                >
                                    <Image
                                        src="/profile.jpg"
                                        alt="Suryansu Singh"
                                        width={48}
                                        height={48}
                                        className="size-12 shrink-0 rounded-md object-cover"
                                    />
                                    <div className="min-w-0">
                                        <p className="whitespace-nowrap">suryansu.in</p>
                                        <p className="text-xs leading-tight">
                                            Part Time College ~ Full time dev
                                        </p>
                                    </div>
                                </a>
                            )}
                            <a
                                href="https://x.com/suryansu87"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dark:text-white text-black text-sm md:text-base md:translate-y-[1px] translate-y-[2px] flex"
                            >
                                @x.com/suryansu87
                            </a>
                        </div>
                    </div>
                    <div className="flex gap-2 items-end text-sm md:text-base">
                        <p className="text-gray-400 text-sm">HR, IN</p>
                        <p className="dark:text-white">{istTime}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
