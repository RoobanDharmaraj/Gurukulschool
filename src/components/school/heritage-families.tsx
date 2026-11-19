import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  HeartHandshake,
  MessageCircle,
} from "lucide-react";
import { familyConversations } from "@/config/school-content";
import styles from "./heritage-family-journey.module.css";

const icons = [MessageCircle, ClipboardList, CalendarDays];

export function HeritageFamilies() {
  return (
    <section
      className={styles.section}
      id="families"
      aria-labelledby="school-families-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <span className={styles.eyebrow}>
            <HeartHandshake size={24} strokeWidth={1.4} aria-hidden="true" />
            HOME & SCHOOL. ONE TEAM.
          </span>
          <h2 id="school-families-title">
            The best journeys are <em>shared.</em>
          </h2>
          <p>
            Choosing a school is a family decision. We believe parents should
            feel informed, heard and part of the conversation, from the first
            enquiry onwards.
          </p>
        </div>

        <ol
          className={styles.steps}
          role="list"
          aria-label="Starting your school conversation"
        >
          {familyConversations.map((step, index) => {
            const Icon = icons[index];
            return (
              <li className={styles.step} key={step.number} data-animate>
                <span className={styles.stepIcon} aria-hidden="true">
                  <Icon size={27} strokeWidth={1.4} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>

        <div className={styles.invitation}>
          <Link href="/contact/#enquiry">Let’s start a conversation</Link>
          <p>
            Come with your questions. Share what matters to your family.
            Together, we can explore the right next step for your child.
          </p>
        </div>
      </div>
    </section>
  );
}
