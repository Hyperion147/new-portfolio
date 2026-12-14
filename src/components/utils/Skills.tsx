import Image from "next/image";
import { cn } from "@/lib/utils";

const skills = [
  { name: "HTML", image: "/tech/html.png" },
  { name: "CSS", image: "/tech/css.png" },
  { name: "Javascript", image: "/tech/javascript.png" },
  { name: "React", image: "/tech/reactjs.png" },
  { name: "Next.js", image: "/tech/next.png" },
  { name: "Tailwind", image: "/tech/tailwind.png" },
  { name: "Typescript", image: "/tech/typescript.png" },
  { name: "GIT", image: "/tech/git.png" },
  { name: "Figma", image: "/tech/figma.png" },
  { name: "Supabase", image: "/tech/supabase.png" },
  { name: "Tanstack", image: "/tech/tanstack.png" },
  { name: "Material UI", image: "/tech/mui.png" },
  { name: "GSAP", image: "/tech/gsap.png" },
  { name: "n8n workflow", image: "/tech/n8n.png" },
];

export default function Skills() {
  return (
    <section
      className="animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s] flex h-full w-full flex-wrap items-center justify-center gap-2"
      aria-label="Technologies and skills"
    >
      <h2 className="sr-only">Fullstack Development Skills</h2>
      {skills.map(({ name, image }) => (
        <div
          className="group relative -mr-4"
          key={name}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute whitespace-nowrap -top-16 left-1/2 z-50 flex -translate-x-1/2 translate-y-2 scale-90 flex-col items-center justify-center rounded-md bg-slate-400 dark:bg-slate-950 px-4 py-2 text-xs opacity-0 shadow-xl transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          >
            <div className="absolute inset-x-5 -bottom-px z-30 h-px w-[50%] bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
            <div className="absolute -bottom-px left-5 z-30 h-px w-[50%] bg-linear-to-r from-transparent via-sky-500 to-transparent" />
            <div className="relative z-30 text-base font-bold text-black dark:text-white">
              {name}
            </div>
          </div>
          <Image
            height={56}
            width={56}
            src={image}
            alt={name}
            className={cn(
              "relative size-14 rounded-full border-2 border-slate-500 object-cover object-top transition duration-500 group-hover:z-30 group-hover:scale-105",
              name === "Next.js" && "dark:bg-slate-600"
            )}
          />
        </div>
      ))}
    </section>
  );
}
