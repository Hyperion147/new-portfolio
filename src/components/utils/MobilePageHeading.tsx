export default function MobilePageHeading({ eyebrow, title }: {
    eyebrow: string;
    title: string;
}) {
    return (
        <div className="animate-enter-blur-down relative mb-8 pt-2 px-4 md:hidden">
            <span className="absolute -top-1 -left-0.5 h-2.5 w-2 border-l-2 border-t-2 border-slate-800 dark:border-white" />
            <span className="absolute -top-0.5 -right-0.5 size-2 border-r-2 border-t-2 border-slate-800 dark:border-white" />
            <span className="absolute -bottom-[18px] -left-0.5 size-2 border-l-2 border-b-2 border-slate-800 dark:border-white" />
            <span className="absolute -bottom-[18px] -right-0.5 size-2 border-r-2 border-b-2 border-slate-800 dark:border-white" />
            <p className="pixeltext text-xs uppercase text-slate-500 dark:text-slate-400">
                {eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-none text-slate-950 dark:text-white">
                {title}
            </h1>
        </div>
    );
}
