import StaticPage, { Section, List } from "../components/StaticPage";
import { SITE } from "../lib/siteConfig";

export default function PrivacyPage() {
  return (
    <StaticPage eyebrow="Legal" title="Privacy policy" updated={SITE.lastPolicyUpdate}>
      <p className="rounded-xl bg-primary-soft p-4 text-ink">
        HireFlow is a portfolio project, not a commercial service. Please don't upload documents or
        details you wouldn't want stored in a demonstration environment.
      </p>

      <Section title="What we collect">
        <List
          items={[
            "Your account: name, email address and role. Your password is stored only as a one-way hash, never in readable form.",
            "For candidates: the profile details you choose to add (headline, bio, location, phone number, skills, languages, work experience, education, certifications, projects and years of experience), the resumes you upload, your applications and cover letters, saved jobs, and your last 20 viewed jobs.",
            "For recruiters: your company details, the jobs you post, and your private notes and interview details about applicants.",
            "Notifications and emails about your activity, such as application updates, interview details, email verification and password resets.",
            "Security records: for important actions (signing in, failed sign-ins, admin actions, and viewing a candidate's contact details or resume) we keep the time, your IP address and browser details.",
          ]}
        />
      </Section>

      <Section title="Who can see your information">
        <List
          items={[
            "Everyone can see published job listings and the company name and details on them.",
            "Recruiters can find you in candidate search, and open your profile without your phone number or resume, only if you turn on \"Let recruiters find me\" in your profile. It is off by default.",
            "When you apply to a job, that job's recruiter can see your full profile, including your phone number, and the resume you attached to that application.",
            "Administrators can see account details, companies, jobs and complaints so they can moderate the site.",
            "We don't sell your information and we don't use advertising or analytics trackers. Email delivery and file storage are handled by service providers that process data only to deliver those functions.",
          ]}
        />
      </Section>

      <Section title="Cookies and local storage">
        <List
          items={[
            "One cookie keeps you signed in for up to 7 days. It is marked HttpOnly, so scripts on the page can't read it, and it is sent only to the sign-in endpoints.",
            "Your browser's local storage keeps your basic account details (id, name, email and role) so the site can remember who is signed in.",
            "A short-lived access token is kept in memory and disappears when you close or reload the tab.",
            "We don't set advertising or tracking cookies.",
          ]}
        />
      </Section>

      <Section title="Your choices">
        <List
          items={[
            "Edit or remove any part of your profile, delete resumes, and turn candidate search on or off at any time.",
            "Withdraw an application, remove saved jobs, and clear your viewing history.",
            "To correct your information or ask for your account and data to be deleted, email us. Deleting an account is not self-service yet.",
            "Security records may be kept after an account is deleted, so that past actions can still be investigated.",
          ]}
        />
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy:{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="font-semibold text-primary hover:text-primary-deep">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </Section>
    </StaticPage>
  );
}