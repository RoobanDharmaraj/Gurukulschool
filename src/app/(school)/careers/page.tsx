import type { Metadata } from "next";
import { BriefcaseBusiness, Check, Clock3, MapPin } from "lucide-react";
import { CareerApplicationForm } from "@/components/forms/career-application-form";
import { PageHero } from "@/components/ui/page-hero";
import styles from "./careers.module.css";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore current teaching vacancies and apply to join Gurukul School in Tadipatri.",
  alternates: { canonical: "/careers/" },
};

const vacancies = [
  {
    title: "PT Teacher",
    summary:
      "Lead engaging physical education lessons, encourage teamwork and help students build healthy, active habits across age groups.",
    requirements: [
      "B.P.Ed or M.P.Ed qualification",
      "Strong knowledge of sports and fitness",
      "Positive classroom and field management",
      "School experience is preferred",
    ],
  },
  {
    title: "English Teacher",
    summary:
      "Build confidence in reading, writing and communication through thoughtful lessons that make language meaningful for students.",
    requirements: [
      "B.A. or M.A. in English with B.Ed",
      "Strong spoken and written English",
      "Creative, student-focused lesson planning",
      "School experience is preferred",
    ],
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Careers"
        label="GROW WITH GURUKUL"
        title={
          <>
            Inspire young minds.
            <br />
            <em>Make a difference.</em>
          </>
        }
        text="An interest in learning. A commitment to children. A belief in the difference a thoughtful education can make. Explore the possibility of joining our school community."
      />

      <section className={styles.openings} aria-labelledby="openings-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>CURRENT OPENINGS</span>
            <h2 id="openings-title">Find your place at Gurukul.</h2>
            <p>
              We are inviting caring, capable educators to apply for the
              following roles at our Tadipatri campus.
            </p>
          </div>

          <ul className={styles.jobs} role="list">
            {vacancies.map((vacancy) => (
              <li className={styles.job} key={vacancy.title}>
                <div className={styles.jobTop}>
                  <span className={styles.jobIcon}>
                    <BriefcaseBusiness size={24} aria-hidden="true" />
                  </span>
                  <span className={styles.badge}>Teaching</span>
                </div>
                <h3>{vacancy.title}</h3>
                <div className={styles.meta}>
                  <span>
                    <MapPin size={15} aria-hidden="true" /> Tadipatri
                  </span>
                  <span>
                    <Clock3 size={15} aria-hidden="true" /> Full-time
                  </span>
                </div>
                <p className={styles.summary}>{vacancy.summary}</p>
                <h4>What we are looking for</h4>
                <ul className={styles.requirements}>
                  {vacancy.requirements.map((requirement) => (
                    <li key={requirement}>
                      <Check size={17} aria-hidden="true" /> {requirement}
                    </li>
                  ))}
                </ul>
                <a className={styles.applyLink} href="#career-application">
                  Apply for {vacancy.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.applicationSection}>
        <CareerApplicationForm />
      </section>
    </>
  );
}
