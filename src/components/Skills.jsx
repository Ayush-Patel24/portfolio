import { SKILLS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-gray-200 py-16 dark:border-gray-800 sm:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {SKILLS.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            {SKILLS.title}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.categories.map((category) => (
            <div
              key={category.name}
              className="rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/70 dark:hover:border-gray-700"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {category.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-[#FAFAFA] px-2.5 py-1 text-sm font-medium text-gray-800 dark:border-gray-800 dark:bg-[#0B0F19] dark:text-gray-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
