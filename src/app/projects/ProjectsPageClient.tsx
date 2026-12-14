"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { projectInfo, templateInfo, type Project } from "@/constants/projectInfo";

const ProjectDetails = dynamic(() => import("@/components/utils/ProjectDetails"));

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function stopPreview() {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }

  return (
    <BentoGridItem className="group/card isolate">
      <h3 className="flex flex-auto">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`View ${project.heading} details`}
          className="flex min-w-0 w-full flex-col justify-between text-left cursor-pointer"
          onClick={() => setOpen(true)}
        >
          <span
            className="relative w-full overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800"
            onMouseEnter={() => {
              // Keep the still image visible if playback is blocked or interrupted.
              videoRef.current?.play().catch(() => {});
            }}
            onMouseLeave={stopPreview}
          >
            <Image
              src={project.image}
              alt={project.heading}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover/card:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            {project.video && (
              <video
                ref={videoRef}
                src={project.video}
                onPlaying={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onError={() => setPlaying(false)}
                className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 ease-in-out group-hover/card:scale-105 ${playing ? "opacity-100" : "opacity-0"}`}
                loop
                muted
                playsInline
                preload="none"
              />
            )}
            <span className="absolute inset-0 group-hover/card:bg-black/20 transition-colors duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 text-white text-sm pixeltext">
                click to view
              </span>
            </span>
          </span>
          <span className="pixeltext text-sm font-bold w-full truncate text-neutral-600 dark:text-neutral-200">
            {project.title}
          </span>
        </button>
      </h3>
      <div className="flex flex-col gap-2 mt-1 font-sans text-xs text-neutral-600 dark:text-neutral-300">
        <p className="line-clamp-2 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-1 mt-1">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-1.5 py-0.5 border border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="text-[10px] px-1.5 py-0.5 text-slate-400">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>
      {open && <ProjectDetails project={project} onClose={() => setOpen(false)} />}
    </BentoGridItem>
  );
}

const groups = [
  { title: "Selected Projects", projects: projectInfo, delay: "0.15s" },
  { title: "UI Templates", projects: templateInfo, delay: "0.3s" },
];

export default function ProjectsPageClient() {
  return groups.map(({ title, projects, delay }) => (
    <section
      key={title}
      className="animate-enter-fade-up [--enter-y:30px]"
      style={{ ["--enter-delay" as string]: delay }}
    >
      <h2 className="sr-only">{title}</h2>
      <BentoGrid className="md:auto-rows-auto">
        {projects.map((project) => (
          <ProjectCard key={project.href} project={project} />
        ))}
      </BentoGrid>
    </section>
  ));
}
