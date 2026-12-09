import { ABOUT } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="border-t border-gray-200 py-16 dark:border-gray-800 sm:py-20"
    >
      <Reveal>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {ABOUT.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
              {ABOUT.title}
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
              {ABOUT.bio}
            </p>

            <div className="mt-8">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Interests
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ABOUT.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
