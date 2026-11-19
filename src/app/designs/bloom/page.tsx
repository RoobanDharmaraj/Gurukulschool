import {
  SchoolAbout,
  SchoolPurpose,
  SchoolFamilies,
} from "@/components/school/school-about";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Flower2,
  Heart,
  Music2,
  Pencil,
  Smile,
  Sparkles,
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
  title: "Home 4",
  description:
    "A warm and playful Indian school landing page for Oakfield School, Bengaluru, from LKG to Class 12.",
  alternates: { canonical: "/designs/bloom/" },
};
export default function BloomPage() {
  return (
    <div className={styles.bloom}>
      <DesignHeader variant="bloom" />
      <main id="main">
        <section className={`${styles.wrap} ${styles.bloomHero}`}>
          <div>
            <span className={styles.bloomHello}>
              <Sun size={20} />
              NAMASKARA, BENGALURU!
            </span>
            <h1>
              Little steps.
              <br />
              <span>Wonderful</span>
              <br />
              journeys.
              <Sparkles className={styles.bloomSparkle} />
            </h1>
            <p>
              A happy hello. A new best friend. A question that becomes an
              adventure. Growing up is full of wonderful firsts. Let’s make room
              for all of them.
            </p>
            <a href="#admissions" className={styles.primaryButton}>
              Come say hello <ArrowUpRight size={19} />
            </a>
            <span className={styles.bloomAge}>
              Little learners to big dreamers · LKG–Class 12
            </span>
          </div>
          <div className={styles.bloomVisual}>
            <Photo {...images.children} priority />
            <span className={styles.bloomSun}>
              <Sun size={85} strokeWidth={1.4} />
            </span>
            <span className={styles.bloomNote}>
              <Heart size={19} />
              <span>
                Every child.
                <br />
                <strong>Their own kind of wonderful.</strong>
              </span>
            </span>
            <span className={styles.bloomFlower}>
              <Flower2 size={66} strokeWidth={1.4} />
            </span>
          </div>
        </section>
        <div className={styles.bloomRibbon}>
          <Smile size={25} />
          <span>A little joy goes a long way.</span>
          <Flower2 size={29} />
          <span>Room to be yourself.</span>
          <Sun size={27} />
        </div>
        <SchoolAbout variant="bloom" />
        <SchoolPurpose variant="bloom" />
        <section id="learning" className={styles.bloomLearning}>
          <div className={styles.wrap}>
            <div className={styles.sectionHeading}>
              <span className={styles.kicker}>GROWING AT EVERY STAGE</span>
              <h2>
                Small beginnings.
                <br />
                <span>So much ahead.</span>
              </h2>
              <p>
                From the first day of LKG to the next step after Class 12.
                <br />A little more confidence, every single day.
              </p>
            </div>
            <StageCards />
          </div>
        </section>
        <section id="life" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHeading}>
              <span className={styles.kicker}>
                THE GOOD STUFF BETWEEN LESSONS
              </span>
              <h2>
                Let’s make room
                <br />
                for <span>happy discoveries.</span>
              </h2>
            </div>
            <div className={styles.bloomActivities}>
              {[
                {
                  icon: Pencil,
                  title: "Make a little mess.",
                  text: "Draw, build, imagine. There is more than one way to bring an idea to life.",
                },
                {
                  icon: Music2,
                  title: "Find your own rhythm.",
                  text: "Stories, songs and shared celebrations make school life richer.",
                },
                {
                  icon: Heart,
                  title: "Grow a little kinder.",
                  text: "The everyday magic of sharing, helping and being a good friend.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title}>
                  <span>
                    <Icon size={30} strokeWidth={1.4} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <SchoolFamilies variant="bloom" />
        <AdmissionCta
          eyebrow="A LITTLE HELLO. A LOVELY BEGINNING."
          title={
            <>
              Let’s grow something
              <br />
              <span>wonderful, together.</span>
            </>
          }
        />
      </main>
      <DesignFooter variant="bloom" />
    </div>
  );
}
