import { useState } from 'react';
import { CONTACT, PROFILE } from '../data/portfolioData';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-gray-200 py-16 dark:border-gray-800 sm:py-20"
    >
      <Reveal>
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900/70 sm:p-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {CONTACT.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-3xl">
            {CONTACT.title}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            {CONTACT.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#0B0F19] dark:hover:bg-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-gray-900"
            >
              <MailIcon />
              <span>Email me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:border-blue-600 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-[#0B0F19] dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-gray-900"
            >
              {copied ? <CheckIcon className="h-4 w-4 text-emerald-500" /> : <CopyIcon />}
              <span>{copied ? 'Copied!' : 'Copy email'}</span>
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-gray-200 pt-6 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300 dark:decoration-gray-700 dark:hover:text-blue-400 dark:hover:decoration-blue-400 dark:focus-visible:ring-blue-400"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300 dark:decoration-gray-700 dark:hover:text-blue-400 dark:hover:decoration-blue-400 dark:focus-visible:ring-blue-400"
              >
                <PhoneIcon />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex items-center gap-5">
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
        </div>
      </Reveal>
    </section>
  );
}
