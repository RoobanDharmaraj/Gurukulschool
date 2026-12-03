import Image from "next/image";
import Link from "next/link";
import { BookOpen, School, Sprout, Trophy } from "lucide-react";
import { school } from "@/config/school";
import { schoolIntroduction } from "@/config/school-content";
import styles from "./heritage-about.module.css";

const icons = [BookOpen, Sprout, Trophy];

export function HeritageAbout() {
  return (
    <section
      className={styles.section}
      id="school"
      aria-labelledby="school-title"
    >
      <div className={styles.wrap}>
        <div className={styles.layout}>
          <div className={styles.copy} data-animate>
            <span className={styles.eyebrow}>{schoolIntroduction.eyebrow}</span>
            <h2 id="school-title">
              Welcome to
              <br />
              <em>{school.name}.</em>
            </h2>
            <p className={styles.tagline}>{schoolIntroduction.title}</p>
            <div className={styles.description}>
              <p>
                In 2026-27, we made history by becoming one of Tadipatri&apos;s
                first schools to introduce{" "}
                <strong>Robotics &amp; Artificial Intelligence</strong> into
                our curriculum.
              </p>
              <p>
                Gurukul Next Gen English, Robotics &amp; AI (ERA) school was
                founded with a vision to redefine modern education. We are
                moving beyond traditional textbooks to provide hands-on,
                experiential learning.
              </p>
            </div>
            <div className={styles.actions}>
              <Link className={styles.primaryAction} href="/about/">
                Discover our school
              </Link>
              <Link className={styles.secondaryAction} href="/contact/#enquiry">
                Talk to admissions
              </Link>
            </div>
          </div>

          <figure className={styles.visual} data-animate>
            <figcaption className={styles.imageCaption}>
              Illustrative school architecture
            </figcaption>
            <div className={styles.image}>
              <Image
                src="/images/school-building.png"
                alt="Illustration of a contemporary Indian school building"
                fill
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
            <div className={styles.visualStatement}>
              <span className={styles.schoolIcon} aria-hidden="true">
                <School size={30} strokeWidth={1.3} />
              </span>
              <p>
                A thoughtful education.
                <strong>A world of possibility.</strong>
              </p>
            </div>
          </figure>
        </div>

        <ul className={styles.highlights} aria-label="School at a glance">
          {schoolIntroduction.highlights.map((fact, index) => {
            const Icon = icons[index];
            return (
              <li className={styles.highlight} key={fact.label} data-animate>
                <div className={styles.highlightHeading}>
                  <span className={styles.highlightIcon} aria-hidden="true">
                    <Icon size={25} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3>{index === 1 ? "Nursery to Grade 5" : fact.value}</h3>
                    <span className={styles.highlightLabel}>{fact.label}</span>
                  </div>
                </div>
                <p>{fact.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
