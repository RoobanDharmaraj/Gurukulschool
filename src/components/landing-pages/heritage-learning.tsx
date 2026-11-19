import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { indianSchoolImages, schoolStages } from "@/config/designs";
import { StageIcon } from "./shared";
import styles from "./heritage-learning.module.css";

const stages = [
  { id: "early-years", tone: "kindergarten", link: "Explore kindergarten" },
  { id: "primary", tone: "primary", link: "Explore primary" },
  { id: "middle", tone: "middle", link: "Explore middle school" },
  { id: "senior", tone: "senior", link: "Explore senior school" },
] as const;

export function HeritageLearning() {
  return (
    <section
      className={styles.section}
      id="learning"
      aria-labelledby="learning-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <div>
            <span className={styles.eyebrow}>THE SCHOOL YEARS</span>
            <h2 id="learning-title">
              A complete journey.
              <br />
              <em>A considered beginning.</em>
            </h2>
          </div>
          <div className={styles.headingNote}>
            <Sparkles size={28} strokeWidth={1.3} aria-hidden="true" />
            <p>
              Each stage brings new understanding.
              <br /> Each child grows at their own pace.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {schoolStages.map((stage, index) => {
            const details = stages[index];
            const photo =
              index === 0
                ? indianSchoolImages.children
                : index === 1
                  ? indianSchoolImages.classroom
                  : null;

            return (
              <article
                className={styles.tile}
                data-tone={details.tone}
                data-animate
                key={details.id}
              >
                <Link
                  className={styles.card}
                  href={`/academics/#${details.id}`}
                  aria-label={details.link}
                >
                  {photo && (
                    <div className={styles.cardImage}>
                      <Image
                        {...photo}
                        fill
                        sizes={
                          index === 0
                            ? "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 600px"
                            : "(max-width: 600px) 40vw, 280px"
                        }
                      />
                    </div>
                  )}
                  <div className={styles.cardInner}>
                    <div className={styles.cardHeader}>
                      <span className={styles.icon} aria-hidden="true">
                        <StageIcon name={stage.icon} />
                      </span>
                      <span className={styles.classes}>{stage.classes}</span>
                    </div>
                    <div className={styles.cardContent}>
                      {index === 0 && (
                        <span className={styles.featureLabel}>
                          BIG WONDER. LITTLE BEGINNINGS.
                        </span>
                      )}
                      <h3>{stage.name}</h3>
                      <p>{stage.description}</p>
                    </div>
                    <span className={styles.cardLink}>{details.link}</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
        <p className={styles.footnote}>
          Different stages. The same care, curiosity and sense of belonging.
        </p>
      </div>
    </section>
  );
}
