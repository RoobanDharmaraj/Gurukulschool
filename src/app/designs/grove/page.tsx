import {
  SchoolAbout,
  SchoolPurpose,
  SchoolFamilies,
} from "@/components/school/school-about";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  Leaf,
  Sprout,
  Sun,
} from "lucide-react";
import { DesignHeader } from "@/components/landing-pages/design-header";
import {
  AdmissionCta,
  DesignFooter,
  Photo,
  StageCards,
} from "@/components/landing-pages/shared";
import { indianSchoolImages as images } from "@/config/designs";
import styles from "@/components/landing-pages/landing-pages.module.css";

export const metadata: Metadata = {
  title: "Home 3",
  description:
    "A calm, nature-inspired Indian school landing page for Oakfield School, Bengaluru. Rooted in care, LKG to Class 12.",
  alternates: { canonical: "/designs/grove/" },
};
export default function GrovePage() {
  return (
    <div className={styles.grove}>
      <DesignHeader variant="grove" />
      <main id="main">
        <section className={styles.groveHero}>
          <div className={styles.wrap}>
            <span className={styles.groveEyebrow}>
              <Leaf size={17} strokeWidth={1.2} />A BENGALURU SCHOOL. A SENSE OF
              BELONGING.
            </span>
            <h1>
              Learning with purpose.
              <br />
              <em>Growing with heart.</em>
            </h1>
            <p>
              Good roots. Open minds. Room to become.
              <br />
              An Indian school journey from LKG to Class 12.
            </p>
            <a href="#admissions" className={styles.primaryButton}>
              Find your place at Oakfield <ArrowUpRight size={17} />
            </a>
            <div className={styles.grovePanorama}>
              <Photo {...images.classroom} priority sizes="100vw" />
              <span className={styles.grovePhotoNote}>
                <Sun size={25} strokeWidth={1.2} />
                <span>
                  THE BEST THINGS GROW
                  <br />
                  WHEN THEY FEEL AT HOME.
                </span>
              </span>
              <a
                href="#school"
                className={styles.groveScroll}
                aria-label="Discover our school"
              >
                <ArrowDown size={22} />
              </a>
            </div>
          </div>
          <span className={styles.groveOutline} aria-hidden="true" />
        </section>
        <SchoolAbout variant="grove" />
        <SchoolPurpose variant="grove" />
        <section className={styles.groveLearning} id="learning">
          <div className={styles.wrap}>
            <div className={styles.groveLearningHeading}>
              <span className={styles.kicker}>A NATURAL PROGRESSION</span>
              <h2>
                Every age.
                <br />
                <em>A new way to grow.</em>
              </h2>
              <p>
                From a first school bag to the possibilities after Class 12.
                <br />
                An education that grows alongside the child.
              </p>
            </div>
            <StageCards />
          </div>
        </section>
        <section id="life" className={styles.section}>
          <div className={`${styles.wrap} ${styles.groveLife}`}>
            <div className={styles.groveLifePhotos}>
              <Photo {...images.children} />
              <Photo {...images.classroom} />
              <span>
                <Leaf size={32} strokeWidth={1.2} />
              </span>
            </div>
            <div>
              <span className={styles.kicker}>LIFE, IN ALL ITS COLOURS</span>
              <h2>
                More than a<br />
                timetable.
                <br />
                <em>A place to thrive.</em>
              </h2>
              <p>
                The rhythm of a school day makes space for more than lessons.
                For art and stories, questions and quiet thought, friendship and
                shared celebrations.
              </p>
              <Link href="/campus/" className={styles.inlineLink}>
                A glimpse of school life <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
        <SchoolFamilies variant="grove" />
        <AdmissionCta
          eyebrow="LET’S PLANT THE FIRST SEED"
          title={
            <>
              Their next chapter.
              <br />
              <em>Our shared journey.</em>
            </>
          }
        />
      </main>
      <DesignFooter variant="grove" />
    </div>
  );
}
