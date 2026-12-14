import type { Metadata } from "next";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import Navbar from "@/components/utils/Navbar";
import MobilePageHeading from "@/components/utils/MobilePageHeading";
import { getMonkeyProfile, monkeyUser, type PersonalBestEntry } from "@/lib/monkeytype";
import { FaGamepad, FaMedal } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { MdSchool } from "react-icons/md";
import { HiDesktopComputer } from "react-icons/hi";
import { GithubStatCard } from "./StatsClient";

export const revalidate = 3600;

const title = "Developer Stats & Setup";
const description =
  "Typing, GitHub, academic, setup, and gaming stats for Suryansu Singh, a fullstack developer based in Haryana, India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/stats",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/stats",
    siteName: "Suryansu Singh",
    title: `${title} | Suryansu Singh`,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Suryansu Singh — developer stats and setup",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@suryansu87",
    creator: "@suryansu87",
    title: `${title} | Suryansu Singh`,
    description,
    images: [
      {
        url: "/og-image.png",
        alt: "Suryansu Singh — developer stats and setup",
      },
    ],
  },
};

const CategorySection = ({
    category,
    stats,
    icon,
}: {
    category: string;
    stats: Array<{ label: string; value: string }>;
    icon: React.ReactNode;
}) => {
    return (
        <div className="flex flex-col h-full p-4">
            <h2 className="text-xl font-bold dark:text-white text-slate-800 mb-4 flex items-center gap-2">
                <span className="dark:text-indigo-300 text-indigo-500">{icon}</span>
                {category}
            </h2>
            <div className="flex flex-col gap-3 flex-1 justify-center">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4"
                    >
                        <span className="text-sm dark:text-slate-300 text-slate-700 shrink-0">
                            {stat.label}
                        </span>
                        <span className="text-sm font-bold dark:text-white text-slate-800 sm:text-right text-left wrap-break-word">
                            {stat.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

function getBest(
    entries: PersonalBestEntry[] | undefined,
): PersonalBestEntry | null {
    if (!Array.isArray(entries)) return null;
    let best: PersonalBestEntry | null = null;
    for (const entry of entries) {
        if (!Number.isFinite(entry?.wpm)) continue;
        if (!best || entry.wpm >= best.wpm) best = entry;
    }
    return best;
}

function formatTypingTime(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

const PersonalBest = ({ entry }: { entry: PersonalBestEntry | null }) => {
    if (!entry || ![entry.acc, entry.raw, entry.consistency].every(Number.isFinite)) {
        return <span className="text-slate-400 text-xs">—</span>;
    }
    return (
        <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold dark:text-white text-slate-800">
                {Math.round(entry.wpm)} WPM
            </span>
            <span className="text-xs dark:text-slate-400 text-slate-500">
                {Math.round(entry.acc)}% acc · {Math.round(entry.raw)} raw ·{" "}
                {Math.round(entry.consistency)}% con
            </span>
        </div>
    );
};

export default async function StatsPage() {
    const profile = await getMonkeyProfile();
    const best60 = getBest(profile?.personalBests?.time?.["60"]);
    const stats = [
        {
            label: "tests completed",
            value: profile?.typingStats.completedTests.toLocaleString() ?? "—",
            border: "border-r-2 md:border-gray-500",
        },
        {
            label: "time typing",
            value: profile ? formatTypingTime(profile.typingStats.timeTyping) : "—",
            border: "border-x-2 border-gray-500",
        },
        {
            label: "best 60s",
            value: best60 ? `${Math.round(best60.wpm)} WPM` : "—",
            border: "border-l-2 border-gray-500",
        },
    ];
    const personalBests = [
        {
            mode: "Time",
            label: "15s",
            entry: getBest(profile?.personalBests?.time?.["15"]),
            border: "border-r-2",
        },
        {
            mode: "Words",
            label: "10 words",
            entry: getBest(profile?.personalBests?.words?.["10"]),
            border: "border-l-2",
        },
    ];

    return (
        <div className="bg-background min-h-screen overflow-x-hidden">
            <Navbar />
            <div className="pt-4 md:pt-28 px-4 pb-28 max-w-7xl mx-auto">
                <h1 className="sr-only hidden md:block">Suryansu Singh Personal Stats</h1>
                <MobilePageHeading eyebrow="numbers" title="Stats" />
                <BentoGrid className="max-w-5xl animate-enter-blur-up [--enter-y:50px] [--enter-blur:10px] [--enter-duration:1.2s] [--enter-delay:0.3s]">
                    <BentoGridItem className="md:col-span-3">
                        <div className="flex flex-col h-full px-4 gap-4">
                            <div className="flex w-full items-center justify-between">
                                <p className="text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider">
                                    Typing Stats
                                </p>
                                {monkeyUser && (
                                    <a
                                        href={`https://monkeytype.com/profile/${encodeURIComponent(monkeyUser)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2"
                                    >
                                        <span className="text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider flex">
                                            Profile <FiArrowUpRight className="w-4 h-4" />
                                        </span>
                                        {profile?.isPremium && (
                                            <span className="text-xs bg-yellow-400/20 text-yellow-600 dark:text-yellow-300 px-2 rounded-full font-semibold">
                                                Premium
                                            </span>
                                        )}
                                    </a>
                                )}
                            </div>
                            <div className="grid grid-cols-3 gap-3 text-center">
                                {stats.map(({ label, value, border }) => (
                                    <div key={label} className={`border-b-2 p-2 ${border}`}>
                                        <p className="text-2xl font-bold dark:text-white text-slate-800">{value}</p>
                                        <p className="text-xs dark:text-slate-400 text-slate-500 mt-0.5">{label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-4">
                                {personalBests.map(({ mode, label, entry, border }) => (
                                    <div key={mode} className="flex-1">
                                        <p className="text-xs font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider mb-2">
                                            {mode} Mode Personal Bests
                                        </p>
                                        <div className={`border-t-2 p-2 border-gray-500 ${border}`}>
                                            <p className="text-xs dark:text-slate-400 text-slate-500 mb-1">{label}</p>
                                            <PersonalBest entry={entry} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoGridItem>
                    <BentoGridItem>
                        <GithubStatCard />
                    </BentoGridItem>
                    <BentoGridItem className="md:col-span-2">
                        <CategorySection
                            category="Academic Achievements"
                            icon={<MdSchool />}
                            stats={[
                                { label: "JEE Mains Percentile", value: "88.5%" },
                                { label: "Class 12th Score", value: "60%" },
                                { label: "College GPA", value: "8.2" },
                                { label: "Hackathons Participated", value: "3 (cooked)" },
                            ]}
                        />
                    </BentoGridItem>
                    <BentoGridItem className="md:col-span-3">
                        <CategorySection
                            category="Setup"
                            icon={<HiDesktopComputer />}
                            stats={[
                                { label: "Laptop", value: "Lenovo Legion 5 ( 1650 | 16gb | 750gb | 120Hz )" },
                                { label: "Monitor", value: "Lenovo Legion R24e ( 180Hz )" },
                                { label: "Keyboard", value: "Aula F75 ( Ice Blue | Akko V3 Yellow Pros Switches )" },
                                { label: "Mouse", value: "ATK A9 Ultra ( 8k Hz | 53 grams )" },
                                { label: "Audio", value: "KZ Edx Pro 2 ( Mic | 3.5mm )" },
                            ]}
                        />
                    </BentoGridItem>
                    <BentoGridItem className="md:col-span-2">
                        <CategorySection
                            category="Gaming Stats"
                            icon={<FaGamepad />}
                            stats={[
                                { label: "Valorant", value: "Diamond 2" },
                                { label: "CS2 (Premier)", value: "21,745" },
                                { label: "CS2 (Faceit)", value: "Level 6" },
                                { label: "Clash of Clans", value: "Champion 2" },
                                { label: "Battlegrounds", value: "Crown 4 (2019)" },
                            ]}
                        />
                    </BentoGridItem>
                    <BentoGridItem>
                        <CategorySection
                            category="Misc."
                            icon={<FaMedal />}
                            stats={[
                                { label: "Skating", value: "State Level" },
                                { label: "Baseball", value: "District Level" },
                                { label: "Olympiads", value: "Silver" },
                            ]}
                        />
                    </BentoGridItem>
                </BentoGrid>

                <p className="mt-8 text-center text-xs dark:text-slate-500 text-slate-600">
                    Typing and GitHub stats are live •{" "}
                    <span className="italic">Other stats updated manually (March 2026)</span>
                </p>
            </div>
        </div>
    );
}
