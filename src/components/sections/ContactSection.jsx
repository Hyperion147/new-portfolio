"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SocialLinks } from "./LinksSection";
import Image from "next/image";

const ContactSection = () => {
    const [sectionNode, setSectionNode] = useState(null);
    const calLoadedRef = useRef(false);

    const initCal = useCallback(() => {
        if (calLoadedRef.current) return;
        calLoadedRef.current = true;
        import("@calcom/embed-react")
            .then(({ getCalApi }) => getCalApi({ namespace: "15min" }))
            .then((cal) => {
                cal("ui", {
                    theme: "auto",
                    hideEventTypeDetails: false,
                    layout: "month_view",
                });
            })
            .catch(() => {
                calLoadedRef.current = false;
            });
    }, []);

    useEffect(() => {
        if (!sectionNode) return;
        if (typeof IntersectionObserver === "undefined") {
            initCal();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    initCal();
                    observer.disconnect();
                }
            },
            { rootMargin: "250px" },
        );

        observer.observe(sectionNode);
        return () => observer.disconnect();
    }, [sectionNode, initCal]);

    return (
        <section
            ref={setSectionNode}
            id="contact"
            className="text-gray-500 w-full mx-auto h-full flex flex-col md:flex-row gap-8 items-center justify-center md:items-stretch"
        >
            <div className="relative w-1/2 shrink-0 overflow-hidden bg-background md:flex hidden">
                <Image
                    src="/contact-light.jpg"
                    alt="Suryansu Singh portfolio contact section preview"
                    fill
                    sizes="(min-width: 1280px) 512px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover dark:hidden animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s]"
                />
                <Image
                    src="/contact-dark.jpg"
                    alt="Suryansu Singh portfolio contact section dark theme preview"
                    fill
                    sizes="(min-width: 1280px) 512px, (min-width: 768px) 45vw, 100vw"
                    className="hidden object-cover dark:block animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s]"
                />
                <div className="image-noise absolute inset-0 mix-blend-overlay" />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,249,240,0.18),rgba(17,24,39,0.54))] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05),rgba(0,0,0,0.3))]" />
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <div className="isolate py-4 px-8 backdrop-blur-xs rounded-md inset-shadow-2xs bg-white/20 dark:bg-black/20 text-black dark:text-white ring-1 ring-black/5 dark:ring-white/5">
                        <p className="text-center pixeltext text-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                            Do it yourself
                        </p>
                        <p className="text-end text-xs drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                            - gpt5.6sol
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 flex-col justify-center items-center md:items-start gap-2 animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s]">
                <h2 className="sr-only">Contact</h2>
                <button
                    className="cursor-pointer relative font-semibold leading-6 dark:text-slate-200 text-slate-800 overflow-hidden dark:hover:text-slate-300 hover:text-slate-600"
                    onMouseEnter={initCal}
                    onFocus={initCal}
                    data-cal-namespace="15min"
                    data-cal-link="suryansu/15min"
                    data-cal-config='{"layout":"month_view","theme":"auto"}'
                >
                    <span className="block py-2 px-4 border-slate-500 border-2 rounded-md border-dashed transition-all duration-300 inset-shadow-sm hover:inset-shadow-gray-500 inset-shadow-gray-500/50">
                        Schedule a meet
                    </span>
                </button>
                <nav
                    aria-label="Social links"
                    className="md:flex hidden"
                >
                    <SocialLinks compact />
                </nav>
                <p className="text-sm text-slate-500 dark:text-slate-400 pixeltext md:pl-1 w-70 md:w-full text-center md:text-left">
                    let&apos;s talk about your project and how I can help you
                    with it.
                </p>
            </div>
        </section>
    );
};

export default ContactSection;
