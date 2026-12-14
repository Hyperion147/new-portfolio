import { cn } from "@/lib/utils";

interface BentoProps {
  className?: string;
  children: React.ReactNode;
}

export function BentoGrid({ className, children }: BentoProps) {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({ className, children }: BentoProps) {
  return (
    <div
      className={cn(
        "portfolio-card row-span-1 relative p-4 bg-background border-2 border-dashed border-slate-300 dark:border-slate-700 justify-between flex flex-col",
        className
      )}
    >
      <span className="corner-line -top-0.5 -left-0.5 border-t-2 border-l-2" />
      <span className="corner-line -top-0.5 -right-0.5 border-t-2 border-r-2" />
      <span className="corner-line -bottom-0.5 -left-0.5 border-b-2 border-l-2" />
      <span className="corner-line -bottom-0.5 -right-0.5 border-b-2 border-r-2" />
      {children}
    </div>
  );
}
