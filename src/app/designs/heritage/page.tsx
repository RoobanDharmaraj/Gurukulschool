import { LandingGallery } from "@/components/sections/landing-gallery";
import { HeritageAdmissions } from "@/components/school/heritage-admissions";
import { EnrichmentProgrammes } from "@/components/school/enrichment-programmes";
import { UpdatesBoard } from "@/components/sections/updates-board";
import { SchoolLeadership } from "@/components/school/school-leadership";
import { SchoolStatistics } from "@/components/school/school-statistics";
import { HeritageAbout } from "@/components/school/heritage-about";
import { SchoolWhyChooseUs } from "@/components/school/school-why-choose-us";
import { SchoolHighlightsTicker } from "@/components/school/school-highlights-ticker";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Leaf,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { DesignHeader } from "@/components/landing-pages/design-header";
import { TopHeader } from "@/components/layout/top-header";
import { AdmissionsPopup } from "@/components/landing-pages/admissions-popup";
import { HeritageLearning } from "@/components/landing-pages/heritage-learning";
import { Photo } from "@/components/landing-pages/shared";
import { indianSchoolImages as images } from "@/config/designs";
import styles from "@/components/landing-pages/landing-pages.module.css";

export const metadata: Metadata = {
  title: "Home 2",
  description:
    "A classic Indian school landing page in navy and gold, for Gurukul School, Bengaluru. LKG to Class 12.",
  alternates: { canonical: "/designs/heritage/" },
};

export default function HeritagePage() {
  return (
    <div className={styles.heritage}>
      <TopHeader className={styles.heritageUtility} />
      <DesignHeader variant="heritage" />
      <main id="main">
        <section className={styles.heritageHero}>
          <Photo {...images.classroom} priority sizes="100vw" />
          <div className={styles.heritageOverlay} />
          <div className={styles.wrap}>
            <span className={styles.kicker}>
              AN INDIAN EDUCATION. A WORLD OF POSSIBILITY.
            </span>
            <h1>
              Strong roots.
              <br />
              <em>Limitless futures.</em>
            </h1>
            <p>
              Knowledge gives them direction.
              <br />
              Values give them strength.
              <br />A thoughtful school journey, here in Bengaluru.
            </p>
            <p className={styles.admissionsNotice}>
              <strong>Admissions Open 2026–2027</strong>
            </p>
            <div className={styles.heroButtons}>
              <a href="#admissions" className={styles.primaryButton}>
                Book an admission <ArrowUpRight size={17} />
              </a>
              <a
                href="tel:+919059056013"
                className={`${styles.primaryButton} ${styles.heroCall}`}
              >
                Call us <Phone size={15} />
              </a>
            </div>
            <span className={styles.heritageHeroCaption}>
              THE GURUKUL WAY / LEARN WITH PURPOSE. LIVE WITH CHARACTER.
            </span>
          </div>
        </section>
        <SchoolHighlightsTicker />
        <SchoolStatistics />
        <div className={styles.heritagePillars}>
          <div className={styles.wrap}>
            {[
              {
                icon: ShieldCheck,
                title: "Character before everything",
                text: "Respect, integrity and a sense of responsibility.",
              },
              {
                icon: BookOpen,
                title: "A foundation for the future",
                text: "Knowledge, understanding and independent thought.",
              },
              {
                icon: HeartHandshake,
                title: "A school that feels like family",
                text: "An education shaped together with parents.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon size={28} strokeWidth={1.3} />
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
        <HeritageAbout />
        <section
          className={`${styles.section} ${styles.grove} ${styles.landingLife}`}
          id="life"
          aria-labelledby="school-life-title"
        >
          <div className={`${styles.wrap} ${styles.groveLife}`}>
            <div className={styles.groveLifePhotos}>
              <Photo {...images.children} />
              <Photo {...images.classroom} />
              <span aria-hidden="true">
                <Leaf size={32} strokeWidth={1.2} />
              </span>
            </div>
            <div>
              <span className={styles.kicker}>LIFE, IN ALL ITS COLOURS</span>
              <h2 id="school-life-title">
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
                A glimpse of school life
              </Link>
            </div>
          </div>
        </section>
        <SchoolWhyChooseUs />
        <SchoolLeadership />
        <HeritageLearning />
        <EnrichmentProgrammes />
        <UpdatesBoard preview />
        <LandingGallery />
        <HeritageAdmissions />
      </main>
      <AdmissionsPopup />
    </div>
  );
}
