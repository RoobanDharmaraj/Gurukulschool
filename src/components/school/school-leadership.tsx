import { school } from "@/config/school";
import { schoolLeadership } from "@/config/leadership";
import styles from "./school-leadership.module.css";

export function SchoolLeadership() {
  return (
    <section
      className={styles.section}
      id="leadership"
      aria-labelledby="leadership-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <span className={styles.eyebrow}>OUR LEADERSHIP</span>
          <h2 id="leadership-title">
            The people behind
            <br />
            <em>{school.name}.</em>
          </h2>
          <p>
            A shared commitment to thoughtful teaching, strong values and every
            child’s potential.
          </p>
        </div>

        <ul
          className={styles.leaders}
          role="list"
          aria-label="School leadership"
        >
          {schoolLeadership.map((leader) => (
            <li className={styles.leader} key={leader.id} data-animate>
              <div
                className={styles.portrait}
                data-palette={leader.portrait}
                aria-hidden="true"
              />
              <h3>{leader.name}</h3>
              <p className={styles.qualification}>{leader.qualification}</p>
              <p className={styles.designation}>{leader.designation}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
