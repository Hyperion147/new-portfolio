"use client";

import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { BiChevronRight } from "react-icons/bi";
import useGithubContributions from "@/lib/useGithubContributions";

export function GithubStatCard() {
    const { data } = useGithubContributions();

    return (
        <div className="flex flex-col justify-center items-center h-full">
            <BiChevronRight className="w-6 h-6 absolute top-5 right-5 text-indigo-200" />
            <div className="text-4xl mb-2 dark:text-indigo-300 text-indigo-500">
                <FaGithub />
            </div>
            <p className="text-3xl md:text-4xl font-bold bg-linear-to-r from-indigo-200 to-gray-500 dark:to-white bg-clip-text text-transparent">
                {data ? `${data.total.lastYear.toLocaleString()}+` : "—"}
            </p>
            <a
                href="https://github.com/Hyperion147"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base dark:text-slate-300 text-slate-700 font-semibold mt-1"
            >
                Github
                <FiArrowUpRight className="w-4 h-4 inline-block ml-1" />
            </a>
            <p className="text-xs dark:text-slate-400 text-slate-500 mt-1">
                Contribution (past year)
            </p>
        </div>
    );
}
