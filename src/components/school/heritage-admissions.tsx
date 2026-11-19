import Image from "next/image";
import Link from "next/link";
import { BookOpen, GraduationCap, MapPin, MessageCircle } from "lucide-react";
import { school } from "@/config/school";
import { indianSchoolImages } from "@/config/designs";
import styles from "./heritage-admissions.module.css";

export function HeritageAdmissions() {
  return (
    <section
      className={styles.section}
      id="admissions"
      aria-labelledby="admissions-title"
    >
      <div className={styles.wrap}>
        <div className={styles.card} data-animate>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>
              <GraduationCap size={24} strokeWidth={1.4} aria-hidden="true" />
              YOUR CHILD’S NEXT CHAPTER
            </span>
            <h2 id="admissions-title">
              A meaningful education
              <em>starts with a conversation.</em>
            </h2>
            <p className={styles.description}>
              Tell us which class you’re exploring. Our admissions team can
              guide you on availability, the admission process and a school
              visit.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primaryAction} href="/contact/#enquiry">
                <MessageCircle size={18} aria-hidden="true" />
                Admission enquiry
              </Link>
              <Link className={styles.secondaryAction} href="/admissions/">
                Understand the process
              </Link>
            </div>
            <ul className={styles.details} aria-label="Classes and location">
              <li>
                <BookOpen size={18} aria-hidden="true" />
                {school.grades}
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                {school.location}
              </li>
            </ul>
          </div>

          <figure className={styles.photo}>
            <Image
              {...indianSchoolImages.community}
              fill
              sizes="(max-width: 900px) 100vw, 460px"
            />
            <figcaption className={styles.photoCaption}>
              <strong>{school.name}</strong>
              <span>Illustrative school community</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
