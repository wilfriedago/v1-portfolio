'use client';

import Link from 'next/link';

import { BackArrowIcon } from '@/components/icons';
import { Pages } from '@/shared/constants';

export default function ProjectsPageContent() {
  return (
    <div className="lg:py-24">
      <Link className="group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300" href={Pages.HOME}>
        <BackArrowIcon className="group-hocus:-translate-x-2 mr-1 h-4 w-4 rotate-180 transition-transform" />
        Go back
      </Link>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">All Projects</h1>

      <table className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-slate-900/75 px-6 py-5 backdrop-blur">
          <tr>
            <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Year</th>
            <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Project</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">Made at</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">Built with</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 sm:table-cell">Link</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-300/10 last:border-none">
            <td className="p-4 align-top text-sm">
              <div className="translate-y-px">2023</div>
            </td>
            <td className="p-4 align-top font-semibold leading-snug text-slate-200">
              <div>
                <div className="block sm:hidden">
                  <a
                    className="group/link hocus:text-teal-300 inline-flex items-baseline text-base font-medium leading-tight  text-slate-200 focus-visible:text-teal-300 sm:hidden"
                    href="https://www.emersoncollective.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Emerson Collective (opens in a new tab)"
                  >
                    <span>
                      Emerson Collective
                      <span className="inline-block">
                        Collective
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    </span>
                  </a>
                </div>
                <div className="hidden sm:block">Emerson Collective</div>
              </div>
            </td>
            <td className="hidden p-4 align-top text-sm lg:table-cell">
              <div className="translate-y-px whitespace-nowrap">Upstatement</div>
            </td>
            <td className="hidden p-4 align-top lg:table-cell">
              <ul className="flex -translate-y-1.5 flex-wrap">
                <li className="my-1 mr-1.5">
                  <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300 ">
                    Next.js
                  </div>
                </li>
                <li className="my-1 mr-1.5">
                  <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300 ">
                    TypeScript
                  </div>
                </li>
                <li className="my-1 mr-1.5">
                  <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300 ">
                    SCSS
                  </div>
                </li>
                <li className="my-1 mr-1.5">
                  <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300 ">
                    Contentful
                  </div>
                </li>
              </ul>
            </td>
            <td className="hidden py-4 align-top sm:table-cell">
              <ul className="translate-y-1">
                <li className="mb-1 flex items-center">
                  <a
                    className="group/link hocus:text-teal-300 inline-flex items-baseline text-sm font-medium leading-tight  text-slate-400 focus-visible:text-teal-300"
                    href="https://www.emersoncollective.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="emersoncollective.com (opens in a new tab)"
                  >
                    <span>
                      <span className="inline-block">
                        emersoncollective.com
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="ml-0.5 inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
