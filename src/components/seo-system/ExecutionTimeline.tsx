"use client";

const weeks = [
  {
    week: "Week 1",
    title: "Fix the Foundation",
    description: "Category audit and attributes audit. Fastest fixes with the most immediate ranking impact. You could see changes within days.",
    prompts: ["GBP Category Audit", "GBP Attributes Audit"],
    color: "bg-blue-500",
  },
  {
    week: "Week 2",
    title: "Optimize Your Listing",
    description: "Services section and description optimization. Fill your GBP with keyword-rich content Google can index.",
    prompts: ["Services Section Optimization", "GBP Description Optimization"],
    color: "bg-purple-500",
  },
  {
    week: "Week 3",
    title: "Review Strategy",
    description: "Review teardown and response templates. Now you have a velocity target and a system that turns every review into a ranking signal.",
    prompts: ["Competitor Review Teardown", "Review Response Strategy"],
    color: "bg-amber-500",
  },
  {
    week: "Week 4",
    title: "Content Engine",
    description: "GBP posts calendar and photo audit. An ongoing content system that keeps your listing active and builds location relevance week after week.",
    prompts: ["GBP Posts Strategy", "GBP Photo Audit"],
    color: "bg-green-500",
  },
  {
    week: "Week 5+",
    title: "Execute & Compound",
    description: "Post consistently. Upload photos weekly. Respond to every review. 90 days of consistent execution and you will outrank businesses established for years.",
    prompts: [],
    color: "bg-blue-600",
  },
];

export function ExecutionTimeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-0 hidden h-full w-0.5 bg-gray-200 sm:block" />

      <div className="space-y-6">
        {weeks.map((week, i) => (
          <div key={week.week} className="relative flex gap-5">
            {/* Dot */}
            <div className="hidden shrink-0 sm:block">
              <div
                className={`relative z-10 mt-1 flex h-10 w-10 items-center justify-center rounded-full ${week.color} text-xs font-bold text-white shadow-sm`}
              >
                {i + 1}
              </div>
            </div>

            {/* Card */}
            <div className="flex-1 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex rounded-full ${week.color} px-3 py-1 text-xs font-bold text-white sm:hidden`}
                >
                  {week.week}
                </span>
                <span className="hidden text-xs font-bold uppercase tracking-wider text-gray-400 sm:inline">
                  {week.week}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-gray-900">
                {week.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-500">
                {week.description}
              </p>
              {week.prompts.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {week.prompts.map((p) => (
                    <span
                      key={p}
                      className="inline-flex rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-900"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
