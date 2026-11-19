import { schoolStatistics } from "@/config/statistics";
import styles from "./school-statistics.module.css";

const formatNumber = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 1,
});

export function SchoolStatistics() {
  return (
    <section
      className={styles.section}
      id="school-statistics"
      aria-label="Gurukul School in numbers"
    >
      <dl className={styles.statistics}>
        {schoolStatistics.map((statistic) => {
          const pending = statistic.value === null;
          return (
            <div className={styles.metric} key={statistic.id}>
              <dt className={styles.label}>{statistic.label}</dt>
              <dd className={styles.reading}>
                <span
                  className={`${styles.value} ${pending ? styles.pending : ""}`}
                  aria-hidden={pending ? true : undefined}
                >
                  {statistic.value === null
                    ? "—"
                    : formatNumber.format(statistic.value)}
                  {!pending && (
                    <span className={styles.suffix}>{statistic.suffix}</span>
                  )}
                </span>
                {pending && (
                  <span className={styles.pendingLabel}>To be updated</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
