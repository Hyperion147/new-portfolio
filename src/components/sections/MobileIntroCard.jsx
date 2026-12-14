import Image from "next/image";
import { getSuryansuAge } from "@/lib/getAge";

const MobileIntroCard = () => {
    return (
        <section className="overflow-hidden text-slate-900 dark:text-white">
            <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] relative h-40 overflow-hidden border-b border-dashed border-slate-300 dark:border-slate-700">
                <Image
                    src="/light-mobile.jpg"
                    alt="Light theme mobile portfolio preview"
                    fill
                    sizes="(max-width: 768px) 100vw"
                    className="object-cover dark:hidden"
                    preload
                />
                <Image
                    src="/dark-mobile.jpg"
                    alt="Dark theme mobile portfolio preview"
                    fill
                    sizes="(max-width: 768px) 100vw"
                    className="hidden object-cover dark:block"
                />
                <div className="image-noise absolute inset-0 opacity-35 mix-blend-overlay" />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,249,240,0.08),rgba(17,24,39,0.24))] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05),rgba(0,0,0,0.3))]" />

                <p className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center pixeltext text-xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                    Manners Maketh Man
                </p>
            </div>

            <div className="relative px-5 pb-6 pt-14">
                <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:80ms] absolute -top-12 left-5 h-24 w-24 overflow-hidden rounded-full border-4 border-background bg-slate-200 shadow-[0_10px_24px_rgba(15,23,42,0.22)] dark:bg-slate-800">
                    <Image
                        src="/profile.jpg"
                        alt="Suryansu Singh"
                        fill
                        sizes="96px"
                        className="object-cover"
                    />
                </div>

                <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:160ms] mb-4 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-semibold leading-none text-slate-950 dark:text-white">
                            Suryansu Singh
                            <span className="sr-only">
                                {" "}
                                — Fullstack Developer
                            </span>
                        </h1>
                        <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                            {getSuryansuAge()} | Fullstack &gt; Frontend
                        </p>
                        <span className="text-sm">
                            Part time college, full time dev
                        </span>
                    </div>
                </div>

                <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:10px] [--enter-delay:240ms] border-slate-300 text-[15px] leading-7 text-slate-700 dark:border-slate-700 dark:text-slate-300">
                    I build fast, polished web experiences that feel good to use
                    and easy to ship. My tech stack includes React, Next.js,
                    TypeScript, motion, and UI craft.
                </div>
            </div>
        </section>
    );
};

export default MobileIntroCard;
