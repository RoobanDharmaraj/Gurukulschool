import Link from "next/link";
import {
  BookOpen,
  Heart,
  Lightbulb,
  Palette,
  Trophy,
  Users,
} from "lucide-react";
import { whyChooseUs } from "@/config/school-content";
import styles from "./school-why-choose-us.module.css";

const icons = {
  curriculum: BookOpen,
  olympiad: Trophy,
  discovery: Lightbulb,
  character: Heart,
  creativity: Palette,
  families: Users,
};

export function SchoolWhyChooseUs() {
  return (
    <section
      className={styles.section}
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <div>
            <span className={styles.eyebrow}>WHY CHOOSE US</span>
            <h2 id="why-choose-us-title">
              A school for learning.
              <br />
              <em>A place for growing.</em>
            </h2>
          </div>
          <p>
            A thoughtful balance of strong academics, everyday values and space
            for every child to find their confidence.
          </p>
        </div>

        <div className={styles.grid}>
          {whyChooseUs.map((reason) => {
            const Icon = icons[reason.icon];
            return (
              <article className={styles.card} key={reason.icon} data-animate>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={28} strokeWidth={1.5} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            );
          })}
        </div>

        <div className={styles.invitation}>
          <p>Let’s find the right beginning for your child.</p>
          <Link href="/contact/#enquiry">Talk to admissions</Link>
        </div>
      </div>
    </section>
  );
}
