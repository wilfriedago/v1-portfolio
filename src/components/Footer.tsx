import Link from 'next/link'

export const Footer = () => {
  return (
    <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
      <p>
        Loosely designed in&nbsp;
        <Link
          href="https://www.figma.com"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Figma
        </Link>
        &nbsp;and coded in&nbsp;
        <Link
          href="https://code.visualstudio.com"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Visual Studio Code
        </Link>
        &nbsp;by yours truly. Built with&nbsp;
        <Link
          href="https://nextjs.org"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Next.js
        </Link>
        &nbsp;and&nbsp;
        <Link
          href="https://tailwindcss.com"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Tailwind CSS
        </Link>
        , deployed with&nbsp;
        <Link
          href="https://vercel.com"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Vercel
        </Link>
        . All text is set in the&nbsp;
        <Link
          href="https://rsms.me/inter"
          className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
          target="_blank"
          rel="noreferrer"
        >
          Inter
        </Link>
        &nbsp;typeface.
      </p>
    </footer>
  )
}
