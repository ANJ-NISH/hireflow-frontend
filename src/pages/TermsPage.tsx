import { Link } from "react-router-dom";
import StaticPage, { Section, List } from "../components/StaticPage";
import { SITE } from "../lib/siteConfig";

export default function TermsPage() {
  return (
    <StaticPage eyebrow="Legal" title="Terms of use" updated={SITE.lastPolicyUpdate}>
      <p className="rounded-xl bg-primary-soft p-4 text-ink">
        HireFlow is a portfolio project provided for demonstration. By using it you agree to these
        terms.
      </p>

      <Section title="Your account">
        <List
          items={[
            "Give accurate information and keep your password to yourself. You're responsible for activity on your account.",
            "An account has one role, either candidate or recruiter. Use separate email addresses if you need both.",
          ]}
        />
      </Section>

      <Section title="Acceptable use">
        <p>Please don't:</p>
        <List
          items={[
            "post fake, misleading or discriminatory jobs, or impersonate a person or company;",
            "create fake accounts, send spam, or harass other users;",
            "upload files containing malware, or anything you don't have the right to share;",
            "scrape the site, or try to bypass its limits and security.",
          ]}
        />
      </Section>

      <Section title="Your content">
        <p>
          You keep ownership of what you add, such as your profile, resumes and job listings. You give
          HireFlow permission to store it and show it to the people described in the{" "}
          <Link to="/privacy" className="font-semibold text-primary hover:text-primary-deep">
            privacy policy
          </Link>
          , for example showing a resume to the recruiter you applied to.
        </p>
      </Section>

      <Section title="Moderation">
        <p>
          Administrators may suspend accounts, withdraw a company's approval, or close job listings that
          break these terms, with or without notice.
        </p>
      </Section>

      <Section title="Hiring and no guarantees">
        <List
          items={[
            "HireFlow is not an employer or a recruitment agency. It doesn't promise jobs, interviews or candidates.",
            "Listings may be sample data. Don't treat any listing as a real offer of employment.",
            "The service is provided as is, without warranties. It may change, be interrupted, or have its data reset at any time.",
          ]}
        />
      </Section>

      <Section title="Changes and contact">
        <p>
          These terms may change; the date at the top shows the latest version. Questions:{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="font-semibold text-primary hover:text-primary-deep">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </Section>
    </StaticPage>
  );
}