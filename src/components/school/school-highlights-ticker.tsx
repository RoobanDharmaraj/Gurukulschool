"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { schoolAnnouncements } from "@/config/school-content";
import styles from "./school-highlights-ticker.module.css";

export function SchoolHighlightsTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className={styles.bar}
      aria-label="School highlights"
      data-paused={paused}
    >
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul
              className={styles.group}
              aria-hidden={copy === 1 ? true : undefined}
              key={copy}
            >
              {schoolAnnouncements.map((announcement) => (
                <li className={styles.item} key={announcement}>
                  <span>{announcement}</span>
                  <span className={styles.separator} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.control}
        onClick={() => setPaused((value) => !value)}
        aria-label={
          paused ? "Resume school highlights" : "Pause school highlights"
        }
        aria-pressed={paused}
      >
        {paused ? (
          <Play size={16} aria-hidden="true" />
        ) : (
          <Pause size={16} aria-hidden="true" />
        )}
      </button>
    </section>
  );
}
