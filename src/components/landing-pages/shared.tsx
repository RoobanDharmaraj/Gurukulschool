import { SchoolFooter } from "@/components/layout/school-footer";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Sparkles,
  Sprout,
} from "lucide-react";
import { schoolStages, type DesignSlug } from "@/config/designs";
import styles from "./landing-pages.module.css";

export function StageIcon({ name }: { name: string }) {
  const Icon =
    name === "sprout"
      ? Sprout
      : name === "book"
        ? BookOpen
        : name === "sparkles"
          ? Sparkles
          : Compass;
  return <Icon size={26} strokeWidth={1.4} />;
}
export function StageCards() {
  return (
    <div className={styles.stageGrid}>
      {schoolStages.map((stage, index) => (
        <article key={stage.name} className={styles.stageCard} data-animate>
          <span className={styles.stageTop}>
            <StageIcon name={stage.icon} />
            <small>0{index + 1}</small>
          </span>
          <span className={styles.stageClasses}>{stage.classes}</span>
          <h3>{stage.name}</h3>
          <p>{stage.description}</p>
          <Link
            href={`/academics/#${["early-years", "primary", "middle", "senior"][index]}`}
            aria-label={`Explore ${stage.name}`}
            className={styles.stageLink}
          >
            <ArrowUpRight size={20} />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function AdmissionCta({
  title,
  text = "Tell us which class you’re exploring. Our admissions team can guide you on availability, the admission process and a school visit.",
  eyebrow = "YOUR CHILD’S NEXT CHAPTER",
}: {
  title: React.ReactNode;
  text?: string;
  eyebrow?: string;
}) {
  return (
    <section id="admissions" className={styles.admissionCta}>
      <div className={styles.wrap}>
        <div>
          <span className={styles.kicker}>{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className={styles.ctaActions}>
          <Link href="/contact/#enquiry" className={styles.primaryButton}>
            Admission enquiry <ArrowUpRight size={18} />
          </Link>
          <Link href="/admissions/" className={styles.inlineLink}>
            Understand the process <ArrowRight size={16} />
          </Link>
          <span>LKG & UKG · Classes 1–12 · Bengaluru</span>
        </div>
      </div>
    </section>
  );
}
export function DesignFooter({ variant }: { variant: DesignSlug }) {
  return <SchoolFooter variant={variant} />;
}

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`${styles.photo} ${className}`}
      data-animate={priority ? undefined : ""}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} />
    </div>
  );
}
