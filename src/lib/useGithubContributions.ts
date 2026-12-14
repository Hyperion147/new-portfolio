import { useEffect, useState } from "react";

const API_URL =
    "https://github-contributions-api.jogruber.de/v4/Hyperion147?y=last";

export interface GithubContributionDay {
    date: string;
    count: number;
    level: number;
}

interface GithubContributionsData {
    total: { lastYear: number };
    contributions: GithubContributionDay[];
}

export default function useGithubContributions() {
    const [data, setData] = useState<GithubContributionsData | null>();
    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;

        async function load() {
            try {
                const res = await fetch(API_URL, { cache: "no-store", signal });
                if (!res.ok) throw new Error(`GitHub contributions returned ${res.status}`);

                const result: GithubContributionsData = await res.json();
                if (!Number.isFinite(result?.total?.lastYear) ||
                    !Array.isArray(result.contributions) ||
                    !result.contributions.every(day =>
                        typeof day?.date === "string" &&
                        Number.isFinite(day.count) && Number.isInteger(day.level)
                    )) {
                    throw new Error("Invalid GitHub contributions data");
                }
                if (!signal.aborted) setData(result);
            } catch (error) {
                if (signal.aborted) return;
                console.error("Error fetching GitHub contributions:", error);
                setData(null);
            }
        }

        load();
        return () => controller.abort();
    }, []);

    return { data, loading: data === undefined };
}
