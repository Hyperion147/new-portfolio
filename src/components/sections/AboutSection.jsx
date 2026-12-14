import { educationInfo } from "@/constants/educationInfo";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="flex h-full items-center bg-background px-4"
    >
      <div className="grid w-full gap-6 md:items-start">
        <h2 className="sr-only">Education Snapshot</h2>
        <div className="animate-enter-blur-up [--enter-y:18px] [--enter-blur:8px] [--enter-duration:0.8s] space-y-3">
          {educationInfo.map((edu) => (
            <div key={edu.id} className="border-b border-dashed border-slate-300 pb-3 last:border-b-0 last:pb-0 dark:border-slate-700">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {edu.field}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {edu.duration}
                  </p>
                  {edu.location && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {edu.location}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
