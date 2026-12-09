import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 dark:border-gray-800">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-gray-500 dark:text-gray-400 sm:flex-row sm:items-center sm:px-6">
        <p>
          © 2026 {PROFILE.fullName}. {PROFILE.location}.
        </p>
        <a
          href="#top"
          className="rounded-md font-medium text-gray-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
