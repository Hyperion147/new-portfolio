import { educationInfo } from "@/constants/educationInfo";

const EducationSection = () => {
  return (
    <section
      id="education"
      className="p-6 bg-background animate-enter-blur-up [--enter-y:50px] [--enter-blur:15px] [--enter-duration:1s] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="heading">Education</h2>

        <div className="space-y-10">
          {educationInfo.map((edu) => (
            <div
              key={edu.id}
              className="border-b border-gray-300 dark:border-gray-600 pb-8 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div className="flex items-start gap-3">
                  <div className="space-y-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-sm sm:text-lg text-indigo-400 dark:text-indigo-300 font-semibold">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {edu.field}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-start sm:items-end gap-1 shrink-0 sm:pl-0">
                  <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {edu.duration}
                  </span>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 pl-4">
                    {edu.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
