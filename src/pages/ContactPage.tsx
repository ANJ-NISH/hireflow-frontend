import StaticPage, { Section } from "../components/StaticPage";
import { SITE, FRONTEND_REPO_URL, BACKEND_REPO_URL } from "../lib/siteConfig";

const linkClass = "font-semibold text-primary hover:text-primary-deep";

export default function ContactPage() {
  return (
    <StaticPage eyebrow="Get in touch" title="Contact">
      <p>
        HireFlow is a portfolio project, and feedback is welcome. Email us about questions, bugs, a
        listing or account that looks wrong, or a request about your data.
      </p>

      <p>
        <a href={`mailto:${SITE.contactEmail}`} className={`${linkClass} text-base`}>
          {SITE.contactEmail}
        </a>
      </p>

      <Section title="Reporting a problem">
        <p>
          Please include the page address, what you expected to happen and what happened instead. If
          you're reporting a job or a user, include a link to it.
        </p>
      </Section>

      <Section title="Source code">
        <p>
          You can also open an issue on{" "}
          <a href={FRONTEND_REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            the frontend
          </a>{" "}
          or{" "}
          <a href={BACKEND_REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            the backend
          </a>{" "}
          repository.
        </p>
      </Section>
    </StaticPage>
  );
}