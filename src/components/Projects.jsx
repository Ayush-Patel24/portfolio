import { PROJECTS } from '../data/portfolioData';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-gray-200 py-16 dark:border-gray-800 sm:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {PROJECTS.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            {PROJECTS.title}
          </h2>
        </div>

        <div className="space-y-8">
          {PROJECTS.items.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900/70"
            >
              <div className="border-b border-gray-200 p-6 dark:border-gray-800 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-gray-300 bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:border-blue-600 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-[#0B0F19] dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-gray-900"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#0B0F19] dark:hover:bg-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-gray-900"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Key Capabilities
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {project.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    System Architecture
                  </h4>
                  <dl className="mt-4 space-y-3">
                    {project.architecture.map((arch) => (
                      <div
                        key={arch.layer}
                        className="rounded-md border border-gray-200 bg-[#FAFAFA] p-3 dark:border-gray-800 dark:bg-[#0B0F19]"
                      >
                        <dt className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {arch.layer}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {arch.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="border-t border-gray-200 bg-[#FAFAFA]/70 px-6 py-4 dark:border-gray-800 dark:bg-[#0B0F19]/50 sm:px-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Stack:
                  </span>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-gray-200 bg-white px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
