import { SchoolFamilies } from "@/components/school/school-about";
import { HeritageAbout } from "@/components/school/heritage-about";
import { SchoolWhyChooseUs } from "@/components/school/school-why-choose-us";
import { SchoolHighlightsTicker } from "@/components/school/school-highlights-ticker";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { DesignHeader } from "@/components/landing-pages/design-header";
import { TopHeader } from "@/components/layout/top-header";
import { AdmissionsPopup } from "@/components/landing-pages/admissions-popup";
import { HeritageLearning } from "@/components/landing-pages/heritage-learning";
import {
  AdmissionCta,
  DesignFooter,
  Photo,
} from "@/components/landing-pages/shared";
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
        <SchoolWhyChooseUs />
        <HeritageLearning />
        <section className={styles.section} id="life">
          <div className={`${styles.wrap} ${styles.heritageLife}`}>
            <Photo {...images.community} />
            <div>
              <span className={styles.kicker}>BEYOND THE TEXTBOOK</span>
              <h2>
                Learning to do well.
                <br />
                <em>Growing to do good.</em>
              </h2>
              <p>
                From an assembly that brings everyone together to a conversation
                that sparks a new idea, the school day is full of small lessons
                in respect, curiosity and community.
              </p>
              <ul>
                <li>Academic foundations & thoughtful preparation</li>
                <li>Art, reading & cultural expression</li>
                <li>Teamwork, participation & everyday responsibility</li>
              </ul>
              <Link href="/campus/" className={styles.inlineLink}>
                Discover school life <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
        <SchoolFamilies variant="heritage" />
        <AdmissionCta
          title={
            <>
              A meaningful education
              <br />
              starts with a conversation.
            </>
          }
        />
      </main>
      <DesignFooter variant="heritage" />
      <AdmissionsPopup />
    </div>
  );
}
