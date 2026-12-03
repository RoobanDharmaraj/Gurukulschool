import Image from "next/image";
import type { ReactNode } from "react";
import { school } from "@/config/school";
import { schoolLeadership } from "@/config/leadership";
import styles from "./school-leadership.module.css";

export function SchoolLeadership({ story }: { story?: ReactNode }) {
  return (
    <section
      className={styles.section}
      id="leadership"
      aria-labelledby="leadership-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <span className={styles.eyebrow}>OUR FOUNDERS</span>
          <h2 id="leadership-title">
            {story ? (
              "Our Story"
            ) : (
              <>
                The people behind
                <br />
                <em>{school.name}.</em>
              </>
            )}
          </h2>
          {!story && (
            <p>
              A shared commitment to thoughtful teaching, strong values and
              every child’s potential.
            </p>
          )}
        </div>

        <ul
          className={styles.leaders}
          role="list"
          aria-label="School founders"
        >
          {schoolLeadership.map((leader) => (
            <li className={styles.leader} key={leader.id} data-animate>
              <div
                className={styles.portrait}
                data-palette={leader.portrait}
                aria-hidden="true"
              >
                {leader.photo ? (
                  <Image
                    src={leader.photo}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 208px, 228px"
                  />
                ) : (
                  leader.initials
                )}
              </div>
              <h3>{leader.name}</h3>
              <p className={styles.qualification}>{leader.qualification}</p>
              <p className={styles.designation}>{leader.designation}</p>
            </li>
          ))}
        </ul>
        {story && <div className={styles.story}>{story}</div>}
      </div>
    </section>
  );
}
