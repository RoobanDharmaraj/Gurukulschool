import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, HeartHandshake } from "lucide-react";
import { school } from "@/config/school";
import {
  familyConversations,
  schoolIntroduction,
  schoolPurpose,
} from "@/config/school-content";
import type { DesignSlug } from "@/config/designs";
import styles from "./school-information.module.css";

type SchoolVariant = DesignSlug | "original";

export function SchoolAbout({
  variant = "original",
  id = "school",
}: {
  variant?: SchoolVariant;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`${styles.information} ${styles.about}`}
      data-variant={variant}
      aria-labelledby={`${id}-title`}
    >
      <div
        className={styles.aboutBackdrop}
        data-animate
        data-enter="building"
        aria-hidden="true"
      >
        <Image src="/images/school-building.png" alt="" fill sizes="100vw" />
        <span className={styles.backdropFade} />
      </div>
      <div className={styles.aboutInner}>
        <div className={styles.introduction} data-animate data-enter="left">
          <span className={styles.eyebrow}>
            {schoolIntroduction.eyebrow}
            <span />
          </span>
          <h2 id={`${id}-title`} className={styles.title}>
            Welcome to <em>{school.name}.</em>
            <br />
            {schoolIntroduction.title}
          </h2>
          <div className={styles.bodyCopy}>
            {schoolIntroduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className={styles.aboutSignature}>
            A thoughtful education.<strong>A world of possibility.</strong>
          </p>
          <Link className={styles.action} href="/about/">
            Discover our school <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className={styles.highlights} aria-label="School at a glance">
          {schoolIntroduction.highlights.map((fact) => (
            <article
              className={styles.highlight}
              key={fact.label}
              data-animate
              data-enter="right"
            >
              <div>
                <strong
                  className={`${styles.factValue} ${styles.textValue}`}
                >
                  {fact.value}
                </strong>
                <h3>{fact.label}</h3>
              </div>
              <p>{fact.description}</p>
            </article>
          ))}
        </div>
      </div>
      <span className={styles.buildingCaption}>
        ILLUSTRATIVE SCHOOL ARCHITECTURE · BENGALURU
      </span>
    </section>
  );
}

export function SchoolPurpose({
  variant = "original",
}: {
  variant?: SchoolVariant;
}) {
  return (
    <section
      className={`${styles.information} ${styles.purpose}`}
      data-variant={variant}
      aria-labelledby="school-purpose-title"
    >
      <div className={styles.contentInner}>
        <div className={styles.purposeHeading} data-animate>
          <span className={styles.eyebrow}>
            OUR VISION & MISSION
            <span />
          </span>
          <h2 id="school-purpose-title" className={styles.title}>
            A clear purpose.
            <br />
            <em>A meaningful education.</em>
          </h2>
          <p>
            Good marks matter. So do good questions, sound judgement and the
            confidence to do what is right.
          </p>
        </div>
        <div className={styles.purposeGrid}>
          {schoolPurpose.map((item) => {
            const Icon = item.icon === "vision" ? Compass : BookOpen;
            return (
              <article
                className={styles.purposeCard}
                key={item.title}
                data-animate
              >
                <div className={styles.purposeCardTop}>
                  <span>
                    <Icon size={29} strokeWidth={1.3} />
                  </span>
                  <small>{item.number}</small>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className={styles.purposeDetail}>{item.detail}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SchoolFamilies({
  variant = "original",
}: {
  variant?: SchoolVariant;
}) {
  return (
    <section
      id="families"
      className={`${styles.information} ${styles.families}`}
      data-variant={variant}
      aria-labelledby="school-families-title"
    >
      <div className={styles.familyInner}>
        <div
          className={styles.familyIntroduction}
          data-animate
          data-enter="left"
        >
          <span className={styles.familyMark}>
            <HeartHandshake size={34} strokeWidth={1.2} />
          </span>
          <span className={styles.eyebrow}>
            HOME & SCHOOL. ONE TEAM.
            <span />
          </span>
          <h2 id="school-families-title" className={styles.title}>
            The best journeys
            <br />
            are <em>shared.</em>
          </h2>
          <p>
            Choosing a school is a family decision. We believe parents should
            feel informed, heard and part of the conversation, from the first
            enquiry onwards.
          </p>
          <p>
            Come with your questions. Share what matters to your family.
            Together, we can explore the right next step for your child.
          </p>
          <Link className={styles.textAction} href="/contact/#enquiry">
            Let’s start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className={styles.familySteps}>
          {familyConversations.map((step) => (
            <article
              className={styles.familyStep}
              key={step.number}
              data-animate
              data-enter="right"
            >
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
