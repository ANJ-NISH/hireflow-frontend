import StaticPage, { Section, List } from "../components/StaticPage";
import { SITE, FRONTEND_REPO_URL, BACKEND_REPO_URL } from "../lib/siteConfig";

const linkClass = "font-semibold text-primary hover:text-primary-deep";

export default function AboutPage() {
  return (
    <StaticPage eyebrow="About" title="About HireFlow">
      <p>
        HireFlow is a job portal built as a full-stack portfolio project by {SITE.author}. Its idea
        is simple: every application moves through the same visible stages, from applied to hired,
        so candidates always know where they stand and recruiters can manage a pipeline in one place.
      </p>

      <Section title="What you can do">
        <List
          items={[
            "Candidates build a profile, upload resumes, search and save jobs, apply, and track each application.",
            "Recruiters create a company, post and manage jobs, review applicants, keep private notes, schedule interviews and search for candidates.",
            "Admins moderate users, companies and jobs, handle complaints and review an audit log.",
          ]}
        />
      </Section>

      <Section title="Built with">
        <List
          items={[
            "Frontend: React, TypeScript, Vite, Tailwind CSS and React Router.",
            "Backend: Node.js, Express, PostgreSQL and Prisma.",
            "Infrastructure: Redis for caching, rate limiting and live notifications, BullMQ for background jobs, and S3-compatible storage for resumes.",
          ]}
        />
      </Section>

      <Section title="Source code">
        <p>
          The project is open source:{" "}
          <a href={FRONTEND_REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            frontend
          </a>{" "}
          and{" "}
          <a href={BACKEND_REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            backend
          </a>
          .
        </p>
      </Section>

      <Section title="A note on the data">
        <p>
          HireFlow is a demonstration, not a commercial hiring service. Jobs and companies on the site
          may be sample data, so please don't treat any listing as a real offer of employment.
        </p>
      </Section>
    </StaticPage>
  );
}