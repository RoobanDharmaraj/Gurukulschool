"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Check,
  GraduationCap,
  Palette,
  Sparkles,
  Trophy,
} from "lucide-react";
import { enrichmentActivities } from "@/config/enrichment";
import styles from "./enrichment-programmes.module.css";

const icons = {
  robotics: Bot,
  coaching: GraduationCap,
  creativity: Palette,
  sports: Trophy,
};

export function EnrichmentProgrammes() {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const activity = enrichmentActivities[active];
  const panelId = `${prefix}-enrichment-panel`;

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = enrichmentActivities.length - 1;
    else if (event.key === "ArrowRight")
      next = (index + 1) % enrichmentActivities.length;
    else if (event.key === "ArrowLeft")
      next =
        (index - 1 + enrichmentActivities.length) % enrichmentActivities.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      className={styles.section}
      id="enrichment"
      aria-labelledby={`${prefix}-title`}
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <div>
            <span className={styles.eyebrow}>
              <Sparkles size={20} strokeWidth={1.5} aria-hidden="true" />
              BEYOND THE CLASSROOM
            </span>
            <h2 id={`${prefix}-title`}>
              More ways to learn.
              <br />
              <em>More room to grow.</em>
            </h2>
          </div>
          <p>
            From building a first robot to preparing for the next exam. Explore
            the activities that help children discover their strengths.
          </p>
        </div>

        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Enrichment activities"
        >
          {enrichmentActivities.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <button
                type="button"
                className={styles.tab}
                key={item.id}
                id={`${prefix}-tab-${item.id}`}
                role="tab"
                aria-selected={index === active}
                aria-controls={panelId}
                tabIndex={index === active ? 0 : -1}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span>
                  <span className={styles.tabLabel}>{item.label}</span>
                  <span className={styles.tabDescription}>
                    {item.shortDescription}
                  </span>
                </span>
                <Icon
                  className={styles.tabIcon}
                  size={24}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div
          className={styles.panel}
          id={panelId}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${activity.id}`}
          tabIndex={0}
        >
          <div className={styles.image}>
            <Image
              key={activity.image}
              src={activity.image}
              alt={activity.alt}
              fill
              sizes="(max-width: 800px) 100vw, 580px"
            />
            <span className={styles.imageCaption}>{activity.caption}</span>
          </div>
          <div className={styles.copy} key={activity.id}>
            <span className={styles.category}>{activity.category}</span>
            <h3>
              {activity.title.split("\n").map((line, index) => (
                <span key={line}>
                  {index > 0 && <br />}
                  {line}
                </span>
              ))}
            </h3>
            <p>{activity.description}</p>
            <ul>
              {activity.skills.map((skill) => (
                <li key={skill}>
                  <Check size={18} strokeWidth={1.6} aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
            <Link
              href={activity.id === "robotics" ? "/robotics-ai/" : "/contact/#enquiry"}
            >
              {activity.id === "robotics" ? "Explore Robotics & AI" : activity.linkLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
