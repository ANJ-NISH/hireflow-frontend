import { Link } from "react-router-dom";
import { SITE } from "../lib/siteConfig";

type FooterLink = { label: string; to: string } | { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Candidates",
    links: [
      { label: "Browse jobs", to: "/jobs" },
      { label: "Saved jobs", to: "/candidate/saved-jobs" },
      { label: "Recently viewed", to: "/candidate/recently-viewed" },
      { label: "My applications", to: "/candidate/applications" },
    ],
  },
  {
    title: "Recruiters",
    links: [
      { label: "Post a job", to: "/recruiter/jobs/new" },
      { label: "My jobs", to: "/recruiter/jobs" },
      { label: "Search candidates", to: "/recruiter/candidates/search" },
      { label: "Company profile", to: "/recruiter/company" },
    ],
  },
  {
    title: "HireFlow",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "GitHub", href: SITE.githubUrl }, 
    ],
  },
];

const linkClass = "text-sm text-ink-soft hover:text-primary";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-white">
                H
              </span>
              <span className="font-display text-lg font-semibold text-ink">HireFlow</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              A clearer way to search, apply, and hire — one visible pipeline
              for every application.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="font-display text-sm font-semibold text-ink">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"to" in link ? (
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row">
          <span>© {new Date().getFullYear()} HireFlow. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-primary">Privacy</Link>
            <Link to="/terms" className="hover:text-primary">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}