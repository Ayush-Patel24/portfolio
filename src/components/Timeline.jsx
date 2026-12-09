import { TIMELINE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Timeline() {
  return (
    <section
      id="timeline"
      className="border-t border-gray-200 py-16 dark:border-gray-800 sm:py-20"
    >
      <Reveal>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {TIMELINE.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
              {TIMELINE.title}
            </h2>
          </div>

          <div className="md:col-span-8">
            <ol className="relative space-y-8 border-l border-gray-200 pl-6 dark:border-gray-800">
              {TIMELINE.items.map((entry) => (
                <li key={entry.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-[#FAFAFA] dark:border-blue-400 dark:bg-[#0B0F19]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {entry.kind}
                    </span>
                    <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                      {entry.period}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-gray-900 dark:text-gray-50">
                    {entry.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {entry.org}
                    <span className="text-gray-500 dark:text-gray-400"> · {entry.meta}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
