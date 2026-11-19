import {
  SchoolAbout,
  SchoolPurpose,
  SchoolFamilies,
} from "@/components/school/school-about";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  FlaskConical,
  Globe2,
  Palette,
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
  title: "Horizon",
  description:
    "A bold, contemporary Indian school landing page for curious minds at Oakfield School, Bengaluru.",
  alternates: { canonical: "/designs/horizon/" },
};
export default function HorizonPage() {
  return (
    <div className={styles.horizon}>
      <DesignHeader variant="horizon" />
      <main id="main">
        <section className={`${styles.wrap} ${styles.horizonHero}`}>
          <div className={styles.horizonCopy}>
            <span className={styles.horizonTag}>
              <span />
              MADE FOR CURIOUS MINDS. ROOTED IN BENGALURU.
            </span>
            <h1>
              Big ideas.
              <br />
              Bright
              <br />
              <span>futures.</span>
              <Asterisk className={styles.horizonAsterisk} strokeWidth={1.2} />
            </h1>
            <p>
              A world is changing. Let’s help them shape it.
              <br />
              An Indian school journey from LKG to Class 12,
              <br />
              with curiosity at its heart.
            </p>
            <a href="#admissions" className={styles.primaryButton}>
              Let’s explore Oakfield <ArrowUpRight size={19} />
            </a>
            <div className={styles.horizonFoot}>
              <ArrowDownRight size={23} />
              <span>A LITTLE QUESTION CAN CHANGE EVERYTHING.</span>
            </div>
          </div>
          <div className={styles.horizonMosaic}>
            <Photo {...images.classroom} priority />
            <div className={styles.horizonSticker}>
              QUESTION.
              <br />
              EXPLORE.
              <br />
              <strong>BECOME.</strong>
              <ArrowUpRight size={33} />
            </div>
            <Photo {...images.community} />
            <div className={styles.horizonLocation}>
              <Globe2 size={22} strokeWidth={1.3} />
              <span>
                Bengaluru minds.
                <br />
                Global possibilities.
              </span>
            </div>
          </div>
        </section>
        <div className={styles.horizonTicker}>
          <span>THINK BIG</span>
          <Asterisk />
          <span>STAY CURIOUS</span>
          <Asterisk />
          <span>BE KIND</span>
          <Asterisk />
          <span>MAKE YOUR MARK</span>
          <Asterisk />
        </div>
        <SchoolAbout variant="horizon" />
        <SchoolPurpose variant="horizon" />
        <section id="learning" className={styles.horizonLearning}>
          <div className={styles.wrap}>
            <div className={styles.horizonSectionTop}>
              <div>
                <span className={styles.kicker}>
                  ONE JOURNEY. SO MANY POSSIBILITIES.
                </span>
                <h2>
                  Find your next
                  <br />
                  <span>“what if?”</span>
                </h2>
              </div>
              <p>
                Little discoveries grow into big understanding.
                <br />
                Explore every stage, from LKG to Class 12.
              </p>
            </div>
            <StageCards />
          </div>
        </section>
        <section className={styles.section} id="life">
          <div className={styles.wrap}>
            <div className={styles.horizonSectionTop}>
              <h2>
                A school day.
                <br />
                <span>Anything but ordinary.</span>
              </h2>
              <Link href="/campus/" className={styles.inlineLink}>
                Explore school life
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className={styles.horizonExperiences}>
              <article>
                <FlaskConical size={34} strokeWidth={1.3} />
                <span>01 / DISCOVER</span>
                <h3>
                  Make an idea
                  <br />
                  an experiment.
                </h3>
                <p>
                  Ask questions. Look closer. Connect learning with the world
                  around you.
                </p>
                <ArrowUpRight />
              </article>
              <article>
                <Palette size={34} strokeWidth={1.3} />
                <span>02 / EXPRESS</span>
                <h3>
                  Let your
                  <br />
                  imagination speak.
                </h3>
                <p>
                  Find a different perspective through art, stories, music and
                  making.
                </p>
                <ArrowUpRight />
              </article>
              <article>
                <Globe2 size={34} strokeWidth={1.3} />
                <span>03 / BELONG</span>
                <h3>
                  Find your people.
                  <br />
                  Grow together.
                </h3>
                <p>
                  Build friendships, practise kindness and learn to make a
                  contribution.
                </p>
                <ArrowRight />
              </article>
            </div>
          </div>
        </section>
        <SchoolFamilies variant="horizon" />
        <AdmissionCta
          eyebrow="BIG THINGS START SMALL."
          title={
            <>
              Your child’s next
              <br />
              big idea starts here.
            </>
          }
        />
      </main>
      <DesignFooter variant="horizon" />
    </div>
  );
}
