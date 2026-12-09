import { PROFILE } from '../data/portfolioData';
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons';

export function Hero() {
  return (
    <section id="top" className="py-16 sm:py-24">
      <div className="max-w-3xl">
        <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          {PROFILE.location}
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
          {PROFILE.name}
        </h1>

        <p className="mt-3 text-lg font-medium text-gray-700 dark:text-gray-300 sm:text-xl">
          {PROFILE.role}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
          {PROFILE.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#0B0F19] dark:hover:bg-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#0B0F19]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:border-gray-600 dark:hover:bg-gray-800 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#0B0F19]"
          >
            Contact Me
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-transparent px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-blue-600 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#0B0F19]"
          >
            <DownloadIcon className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="mt-8 flex items-center gap-5 border-t border-gray-200 pt-6 dark:border-gray-800">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-gray-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-gray-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
