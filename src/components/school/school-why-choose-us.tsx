import Link from "next/link";
import {
  Activity,
  BookOpen,
  Bot,
  GraduationCap,
  Heart,
  Mic,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { whyChooseUs } from "@/config/school-content";
import styles from "./school-why-choose-us.module.css";

const icons = {
  activities: Activity,
  discipline: ShieldCheck,
  communication: Mic,
  robotics: Bot,
  iit: BookOpen,
  cambridge: GraduationCap,
  classSize: Users,
  sports: Trophy,
  taranga: Heart,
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
            <span className={styles.eyebrow}>WHY GURUKUL?</span>
            <h2 id="why-choose-us-title">
              An ecosystem for
              <br />
              <em>future leaders.</em>
            </h2>
          </div>
          <p>
            Nine reasons why forward-thinking parents choose Gurukul in
            Tadipatri.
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
